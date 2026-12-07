// model-stage.js - the single 3D island for the whole scaffold.
// A <model-stage> element reads data-models (JSON list of {src, p, r, s}),
// loads the real GLBs from /models/, composes them, auto-frames the camera
// and slow-rotates the group. Every section stage in the scaffold uses this.
//
// Rules honored here (DESIGN-PLAN.md sections 4/11):
// - transform/opacity only, one rAF loop per stage, paused when offscreen
// - DPR capped at 1.5
// - reduced motion: no rotation, one static frame after load
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

class ModelStage extends HTMLElement {
  connectedCallback() {
    if (this._init) return;
    this._init = true;

    const specs = JSON.parse(this.dataset.models || '[]');
    const spin = this.dataset.spin !== 'off' && !REDUCED;

    // --- renderer -----------------------------------------------------------
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    this.appendChild(renderer.domElement);

    // label the stage so the scaffold shows what is rendering
    const label = document.createElement('span');
    label.className = 'stage-label';
    label.textContent = this.dataset.label || '';
    this.appendChild(label);

    // --- scene --------------------------------------------------------------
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
    const loader = new GLTFLoader();

    let pending = specs.length;
    if (pending === 0) return;
    const bounds = new THREE.Box3();

    // report load state so the preloader can gate on the hero stage
    const emit = (state, detail) =>
      this.dispatchEvent(new CustomEvent(`stage:${state}`, { bubbles: true, detail }));

    for (const spec of specs) {
      loader.load(
        spec.src,
        (gltf) => {
          const obj = gltf.scene;
          if (spec.p) obj.position.set(...spec.p);
          if (spec.r) obj.rotation.set(...spec.r);
          obj.scale.setScalar(spec.s ?? 1);
          root.add(obj);
          bounds.union(new THREE.Box3().setFromObject(obj));
          if (--pending === 0) {
            this._frame(camera, bounds);
            emit('loaded', { models: specs.map((s) => s.src) });
            this._render = true;
            if (REDUCED) renderer.render(scene, camera); // single static frame
          }
        },
        undefined,
        () => {
          const miss = document.createElement('span');
          miss.className = 'stage-missing';
          miss.textContent = `[MODEL MISSING: ${spec.src}]`;
          this.appendChild(miss);
          emit('missing', { src: spec.src });
          if (--pending === 0) this._render = true;
        }
      );
    }

    // --- sizing ---------------------------------------------------------------
    const resize = () => {
      const w = this.clientWidth || 1;
      const h = this.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    new ResizeObserver(resize).observe(this);
    resize();

    // --- loop: paused offscreen ------------------------------------------------
    this._render = false;
    this._visible = true;
    let raf = 0;
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      if (!this._render || !this._visible) return;
      if (spin) root.rotation.y = t * 0.00015; // ~0.9 degrees/s, readable not dizzy
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    new IntersectionObserver(
      ([entry]) => {
        this._visible = entry.isIntersecting;
        if (!this._visible) cancelAnimationFrame(raf);
        else raf = requestAnimationFrame(tick);
      },
      { threshold: 0.02 }
    ).observe(this);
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
