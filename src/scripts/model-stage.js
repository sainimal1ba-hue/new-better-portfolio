// model-stage.js - the single 3D island for the whole site.
// A <model-stage> element reads data-models (JSON list of {src, p, r, s}),
// loads the Draco-compressed GLBs from /models/, composes them, auto-frames
// the camera and slow-rotates the group on hover. Sections instantiate it.
// three.js is imported dynamically: the main bundle stays under budget and
// the 3D island loads only when a stage actually approaches the viewport.
//
// Rules honored here (DESIGN-PLAN.md sections 4/11):
// - transform/opacity only, one rAF loop per stage, paused when offscreen
// - DPR capped at 1.5; models load lazily (only when the stage nears viewport)
// - reduced motion: no rotation, one static frame after load
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let libPromise = null;
let sharedLoader = null; // ONE GLTFLoader + ONE Draco decoder for all stages
function loadLib() {
  if (!libPromise) {
    // the full three.module chunk is tree-shaken to only what stages need:
    // it is a lazy island chunk, loaded once when the first stage nears view
    libPromise = import('three').then(async (THREE) => {
      const [{ GLTFLoader }, { DRACOLoader }, { RoomEnvironment }] = await Promise.all([
        import('three/examples/jsm/loaders/GLTFLoader.js'),
        import('three/examples/jsm/loaders/DRACOLoader.js'),
        import('three/examples/jsm/environments/RoomEnvironment.js'),
      ]);
      return { THREE, GLTFLoader, DRACOLoader, RoomEnvironment };
    });
  }
  return libPromise;
}

function getLoader(lib) {
  if (!sharedLoader) {
    sharedLoader = new lib.GLTFLoader();
    const draco = new lib.DRACOLoader();
    draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    sharedLoader.setDRACOLoader(draco);
  }
  return sharedLoader;
}

class ModelStage extends HTMLElement {
  connectedCallback() {
    if (this._init) return;
    this._init = true;

    const specs = JSON.parse(this.dataset.models || '[]');
    const spin = this.dataset.spin !== 'off' && !REDUCED;
    if (!specs.length) return;

    // lazy: only start when the stage is within 1.5 viewports — and never
    // before the load ritual completes (the gate owns the first 2 seconds;
    // three.js parse + draco decode must not compete with it)
    const arm = () => {
      const lazyIO = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        lazyIO.disconnect();
        loadLib().then((lib) => this._build(lib, specs, spin));
      }, { rootMargin: '150% 0px', threshold: 0.02 });
      lazyIO.observe(this);
    };

    if (document.documentElement.hasAttribute('data-preloading')) {
      document.addEventListener('preloader:done', arm, { once: true });
    } else {
      arm();
    }
  }

  _build(lib, specs, spin) {
    const { THREE, GLTFLoader, DRACOLoader, RoomEnvironment } = lib;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    this.appendChild(renderer.domElement);

    if (this.dataset.label) {
      const label = document.createElement('span');
      label.className = 'stage-label';
      label.textContent = this.dataset.label;
      this.appendChild(label);
    }

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    // dawn key light from the top left + steel fill (the threshold look)
    const key = new THREE.DirectionalLight(0xffe2c2, 2.4);
    key.position.set(-3, 4, 2);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x8a939b, 0.5);
    fill.position.set(3, 1, -2);
    scene.add(fill);

    const root = new THREE.Group();
    scene.add(root);

    const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 100);
    const loader = getLoader(lib);

    let pending = specs.length;
    const bounds = new THREE.Box3();
    let loaded = false;

    const emit = (state, detail) =>
      this.dispatchEvent(new CustomEvent(`stage:${state}`, { bubbles: true, detail }));

    const addModel = (spec, obj) => {
      if (spec.p) obj.position.set(...spec.p);
      if (spec.r) obj.rotation.set(...spec.r);
      obj.scale.setScalar(spec.s ?? 1);
      root.add(obj);
      bounds.union(new THREE.Box3().setFromObject(obj));
    };

    const maybeFinish = () => {
      if (--pending !== 0) return;
      loaded = true;
      this._frame(camera, bounds);
      emit('loaded', { models: specs.map((s) => s.src) });
      if (REDUCED) renderer.render(scene, camera); // single static frame
    };

    const loadSpec = (spec, attempt = 0) => {
      loader.load(
        spec.src,
        (gltf) => { addModel(spec, gltf.scene); maybeFinish(); },
        undefined,
        (err) => {
          // software-GL context churn can kill a parse mid-flight; retry once
          if (attempt < 2) {
            setTimeout(() => loadSpec(spec, attempt + 1), 350 * (attempt + 1));
            return;
          }
          const miss = document.createElement('span');
          miss.className = 'stage-missing';
          miss.textContent = `[MODEL MISSING: ${spec.src}]`;
          this.appendChild(miss);
          emit('missing', { src: spec.src });
          maybeFinish();
        }
      );
    };

    for (const spec of specs) loadSpec(spec);

    // --- sizing ---------------------------------------------------------------
    const resize = () => {
      const w = this.clientWidth || 1;
      const h = this.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (loaded && REDUCED) renderer.render(scene, camera);
    };
    new ResizeObserver(resize).observe(this);
    resize();

    // --- loop: paused offscreen, gentle hover rotation -------------------------
    this._render = false;
    this._visible = true;
    let raf = 0;
    let spinTarget = 0;
    let spinCur = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!loaded || !this._visible) return;
      spinCur += (spinTarget - spinCur) * 0.04;
      root.rotation.y = spinCur;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    new IntersectionObserver(([entry]) => {
      this._visible = entry.isIntersecting;
      if (!this._visible) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(tick);
    }, { threshold: 0.02 }).observe(this);

    // hover spin: pointer over the stage nudges the turntable (desktop)
    if (spin) {
      this.addEventListener('pointerenter', () => { spinTarget = 0.35; });
      this.addEventListener('pointerleave', () => { spinTarget = 0; });
    }
  }

  // frame the composed scene: 35mm-ish eye slightly above, padded
  _frame(camera, box) {
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    const fov = (32 * Math.PI) / 180;
    const dist = (maxDim / (2 * Math.tan(fov / 2))) * 1.45;
    camera.position.set(
      center.x + dist * 0.12,
      center.y + size.y * 0.45 + dist * 0.16,
      center.z + dist
    );
    camera.lookAt(center);
  }
}

customElements.define('model-stage', ModelStage);
