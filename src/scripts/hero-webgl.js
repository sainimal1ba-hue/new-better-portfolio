// hero-webgl.js — "Obsidian Gyro-Bloom v2": Procedural Parametric Carbon-Titanium Sculpture
// Pure Three.js + custom GGX/Clearcoat/Iridescent GLSL shaders. Zero external GLBs, 1 WebGL context,
// 1 instanced draw call for 42 sculpted Fibonacci blades, auto-pauses off-screen for locked 60fps.
import * as THREE from 'three';

/**
 * Generates a double-curved parametric aerospace-botanical blade geometry
 * with analytical normals and UVs (u: 0..1 across width, v: 0..1 base to razor tip).
 */
function createParametricBladeGeometry(segU = 12, segV = 26) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    // Graceful teardrop-aero silhouette: swells cleanly at mid-span, tapers to razor tip
    const width = Math.sin(Math.pow(v, 0.68) * Math.PI) * 0.46 + (1.0 - v) * 0.035;
    // S-curve longitudinal sweep (like a sculpted carbon petal unfurling)
    const y = v * 2.22;
    const bendZ = Math.pow(v, 1.9) * 0.92 - Math.sin(v * Math.PI) * 0.16;

    for (let iu = 0; iu <= segU; iu++) {
      const uNorm = iu / segU;
      const u = uNorm * 2.0 - 1.0; // -1..1

      // Cupped parabolic cross-section + crisp machined central spine
      const x = u * width;
      const cup = (1.0 - u * u) * 0.16 * Math.sin(v * Math.PI);
      const spine = Math.exp(-Math.abs(u) * 9.0) * 0.036 * (1.0 - v * 0.55);
      // Slight upward recurve at the very tip
      const tipCurl = Math.pow(v, 4.0) * 0.08 * (1.0 - Math.abs(u));
      const z = bendZ + cup + spine + tipCurl;

      positions.push(x, y, z);
      uvs.push(uNorm, v);
    }
  }

  const stride = segU + 1;
  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * stride + iu;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function initHeroWebGL() {
  const canvas = document.querySelector('[data-hero-canvas]');
  if (!canvas) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 768;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0.25, 7.4);

  const rig = new THREE.Group();
  scene.add(rig);

  const uniforms = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uVolt: { value: new THREE.Color('#D2FF00') },
    uCyan: { value: new THREE.Color('#00F0FF') },
    uObsidian: { value: new THREE.Color('#090C12') },
    uTitanium: { value: new THREE.Color('#F4F6F0') },
  };

  // 0. Volumetric Studio Halo Backdrop (zero post-processing cost, soft GPU glow)
  const haloGeo = new THREE.PlaneGeometry(7.2, 7.2);
  const haloMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uVolt;
      uniform vec3 uCyan;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float d = length(p);
        float core = exp(-d * d * 3.8) * 0.18;
        float outer = exp(-d * d * 1.45) * 0.08;
        float pulse = 0.88 + 0.12 * sin(uTime * 1.1);
        vec3 col = mix(uCyan, uVolt, smoothstep(0.9, 0.15, d));
        gl_FragColor = vec4(col * pulse, (core + outer) * (1.0 - smoothstep(0.75, 1.0, d)));
      }
    `,
  });
  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.position.set(0, 0, -2.4);
  rig.add(halo);

  // 1. Procedural Double-Crown "Obsidian Gyro-Bloom" (42 Fibonacci Blades, 1 draw call)
  const bladeCount = isMobile ? 26 : 42;
  const bladeGeo = createParametricBladeGeometry(isMobile ? 9 : 12, isMobile ? 18 : 26);

  const layerAttr = new Float32Array(bladeCount);
  const phaseAttr = new Float32Array(bladeCount);

  const bladeMat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute float aLayer;
      attribute float aPhase;

      uniform float uTime;
      uniform float uScroll;
      uniform vec2 uPointer;

      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;
      varying float vLayer;
      varying float vTip;

      void main() {
        vUv = uv;
        vLayer = aLayer;
        vTip = uv.y;

        vec3 pos = position;

        // Organic harmonic breathing + scroll-driven 3D bloom unfold
        float breath = sin(uTime * 1.1 + aPhase) * 0.06;
        float unfold = (uScroll * 0.62 + breath) * pow(uv.y, 1.35);

        pos.z += unfold * (0.42 + aLayer * 0.92);
        pos.x *= 1.0 + sin(uTime * 0.75 + aPhase) * 0.028 * uv.y;

        // Interactive pointer twist
        float twist = (uPointer.x * 0.18 + sin(uTime * 0.65 + aPhase) * 0.05) * uv.y;
        float ct = cos(twist);
        float st = sin(twist);
        pos.xz = mat2(ct, -st, st, ct) * pos.xz;

        // Transform both position and normal consistently into VIEW SPACE
        // (Uniform instance scaling guarantees exact normal direction)
        vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(pos, 1.0);
        vNormalV = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        vViewPos = -mvPos.xyz;

        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uVolt;
      uniform vec3 uCyan;
      uniform vec3 uObsidian;
      uniform vec3 uTitanium;

      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec2 vUv;
      varying float vLayer;
      varying float vTip;

      // GGX / Trowbridge-Reitz normal distribution for automotive clearcoat realism
      float D_GGX(float ndh, float roughness) {
        float a = roughness * roughness;
        float a2 = a * a;
        float denom = (ndh * ndh * (a2 - 1.0) + 1.0);
        return a2 / (3.14159265 * denom * denom + 0.0001);
      }

      void main() {
        vec3 N = normalize(vNormalV) * (gl_FrontFacing ? 1.0 : -1.0);
        vec3 V = normalize(vViewPos);

        // Camera-locked 3-point luxury studio lighting in View Space
        vec3 Lkey  = normalize(vec3( 2.2,  3.0,  2.6)); // Crisp studio titanium key
        vec3 Lrim  = normalize(vec3(-2.8,  1.6, -1.2)); // Acid-volt razor rim
        vec3 Lfill = normalize(vec3( 0.6, -2.6,  1.4)); // Electric cyan under-bounce

        float ndv   = max(dot(N, V), 0.001);
        float ndlK  = max(dot(N, Lkey), 0.0);
        float ndlR  = max(dot(N, Lrim), 0.0);
        float ndlF  = max(dot(N, Lfill), 0.0);

        vec3 Hkey = normalize(Lkey + V);
        vec3 Hrim = normalize(Lrim + V);
        float ndhK = max(dot(N, Hkey), 0.0);
        float ndhR = max(dot(N, Hrim), 0.0);

        // Dual-lobe specular: anodized carbon satin + glossy clearcoat glint
        float specBase = D_GGX(ndhK, 0.28) * 0.22 * ndlK;
        float specCoat = D_GGX(ndhK, 0.09) * 0.14 * ndlK;
        float specRim  = D_GGX(ndhR, 0.22) * 0.26 * ndlR;

        // Fresnel grazing-angle reflection + thin-film iridescence
        float fresnel = pow(1.0 - ndv, 3.0);
        float iridPhase = (1.0 - ndv) * 3.8 + vLayer * 1.4;
        vec3 irid = mix(uCyan, uVolt, 0.5 + 0.5 * sin(iridPhase));

        // Micro carbon-fiber directional sheen
        float weave = 0.5 + 0.5 * sin(vUv.x * 52.0 + vUv.y * 18.0);
        float edgeMask = smoothstep(0.38, 0.5, abs(vUv.x - 0.5));
        float tipMask  = smoothstep(0.66, 1.0, vTip);
        float spine    = exp(-abs(vUv.x - 0.5) * 30.0);

        // Base deep obsidian carbon body
        vec3 baseCol = mix(uObsidian, vec3(0.085, 0.105, 0.155), 0.3 + vLayer * 0.5);
        baseCol += vec3(0.022, 0.026, 0.036) * weave * ndlK;

        vec3 col = baseCol * (0.42 + 0.92 * ndlK);

        // Titanium specular highlights
        col += uTitanium * (specBase + specCoat);

        // Acid-volt & thin-film iridescent edge rim
        float voltEnergy = fresnel * (0.65 + 0.65 * tipMask) + edgeMask * 0.36;
        col += mix(uVolt, irid, 0.35) * voltEnergy * (0.48 + 0.52 * vLayer);
        col += uVolt * specRim * 1.1;

        // Pulsing machined telemetry filament along blade spine
        float pulse = 0.65 + 0.35 * sin(uTime * 2.2 - vTip * 7.0 + vLayer * 4.0);
        col += uVolt * spine * (0.12 + 0.26 * tipMask) * pulse;

        // Subtle cyan bounce light from below
        col += uCyan * (ndlF * 0.24 + fresnel * 0.18 * (1.0 - vLayer));

        // Core ambient occlusion + warm volt subsurface glow at heart
        float ao = mix(0.24, 1.0, smoothstep(0.0, 0.48, vTip));
        col *= ao;

        float heartGlow = (1.0 - smoothstep(0.0, 0.36, vTip)) * (1.0 - vLayer * 0.72);
        col += uVolt * heartGlow * 0.45;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const blades = new THREE.InstancedMesh(bladeGeo, bladeMat, bladeCount);
  const dummy = new THREE.Object3D();
  const goldenAngle = 2.399963229728653; // 137.508° Fibonacci phyllotaxis

  for (let i = 0; i < bladeCount; i++) {
    const t = i / (bladeCount - 1); // 0 = inner crown -> 1 = outer aero-petals
    const angle = i * goldenAngle;

    const tilt = 0.24 + Math.pow(t, 0.86) * 1.16;
    const radius = 0.05 + t * 0.28;
    // Uniform scale keeps normals mathematically exact in View Space
    const scale = 0.52 + t * 0.68;

    dummy.position.set(
      Math.cos(angle) * radius,
      -0.68 + (1.0 - t) * 0.28,
      Math.sin(angle) * radius
    );
    dummy.rotation.set(0, 0, 0);
    dummy.rotateY(-angle + Math.PI * 0.5);
    dummy.rotateX(tilt);
    dummy.scale.setScalar(scale);
    dummy.updateMatrix();
    blades.setMatrixAt(i, dummy.matrix);

    layerAttr[i] = t;
    phaseAttr[i] = angle;
  }

  bladeGeo.setAttribute('aLayer', new THREE.InstancedBufferAttribute(layerAttr, 1));
  bladeGeo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phaseAttr, 1));
  blades.instanceMatrix.needsUpdate = true;
  rig.add(blades);

  // 2. Liquid-Chrome Ferrofluid Core Singularity
  const coreGeo = new THREE.IcosahedronGeometry(0.36, isMobile ? 2 : 3);
  const coreMat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying float vDisp;
      void main() {
        vec3 p = position;
        float d = sin(p.x * 7.0 + uTime * 2.1) * cos(p.y * 7.0 - uTime * 1.7) * sin(p.z * 7.0 + uTime * 1.4);
        p += normal * d * 0.042;
        vDisp = d;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vNormalV = normalize(normalMatrix * normal);
        vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uVolt;
      uniform vec3 uCyan;
      uniform vec3 uTitanium;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying float vDisp;
      void main() {
        vec3 N = normalize(vNormalV);
        vec3 V = normalize(vViewPos);
        vec3 L = normalize(vec3(2.0, 2.5, 2.2));
        float ndv = max(dot(N, V), 0.0);
        float f = pow(1.0 - ndv, 2.0);
        float spec = pow(max(dot(N, normalize(L + V)), 0.0), 36.0);
        vec3 col = mix(vec3(0.05, 0.07, 0.1), uVolt, 0.32 + f * 0.95);
        col += uCyan * f * 0.35 + uTitanium * spec * 0.9;
        col += uVolt * max(vDisp, 0.0) * 0.45;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.set(0, -0.14, 0);
  rig.add(coreMesh);

  // 3. Dual Machined Orbital Telemetry Rings
  const ring1Geo = new THREE.TorusGeometry(2.44, 0.0085, 8, 128);
  const ring1Mat = new THREE.MeshBasicMaterial({
    color: 0xd2ff00,
    transparent: true,
    opacity: 0.36,
  });
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1.rotation.set(Math.PI * 0.36, 0.22, 0.1);
  rig.add(ring1);

  const ring2Geo = new THREE.TorusGeometry(2.94, 0.006, 8, 128);
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.2,
  });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.set(-Math.PI * 0.28, -0.45, 0.3);
  rig.add(ring2);

  // 4. Orbital Data Motes
  const pCount = isMobile ? 70 : 150;
  const pPos = new Float32Array(pCount * 3);
  const pSeed = new Float32Array(pCount);
  for (let i = 0; i < pCount; i++) {
    const r = 1.9 + Math.random() * 3.4;
    const theta = Math.random() * Math.PI * 2;
    const phi = (Math.random() - 0.5) * Math.PI * 0.85;
    pPos[i * 3] = Math.cos(theta) * Math.cos(phi) * r;
    pPos[i * 3 + 1] = Math.sin(phi) * r * 0.78;
    pPos[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * r;
    pSeed[i] = Math.random() * Math.PI * 2;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeed, 1));

  const pMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: uniforms.uTime,
      uVolt: uniforms.uVolt,
      uCyan: uniforms.uCyan,
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute float aSeed;
      uniform float uTime;
      varying float vAlpha;
      varying float vTint;
      void main() {
        vec3 pos = position;
        float a = uTime * 0.15 + aSeed;
        pos.y += sin(uTime * 0.9 + aSeed) * 0.14;
        pos.x += cos(a) * 0.08;
        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = (18.0 / -mvPos.z) * (0.65 + 0.35 * sin(uTime * 2.2 + aSeed));
        vAlpha = 0.25 + 0.52 * (0.5 + 0.5 * sin(uTime * 1.5 + aSeed));
        vTint = step(0.72, fract(aSeed * 3.17));
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uVolt;
      uniform vec3 uCyan;
      varying float vAlpha;
      varying float vTint;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float glow = pow(1.0 - d * 2.0, 2.2);
        vec3 col = mix(uVolt, uCyan, vTint);
        gl_FragColor = vec4(col, glow * vAlpha);
      }
    `,
  });

  const particles = new THREE.Points(pGeo, pMat);
  rig.add(particles);

  const updateRigLayout = (w) => {
    if (w >= 1120) {
      rig.position.set(1.92, 0.04, 0);
      rig.scale.setScalar(1.06);
    } else if (w >= 820) {
      rig.position.set(1.42, 0.06, -0.35);
      rig.scale.setScalar(0.92);
    } else {
      rig.position.set(0.0, 0.28, -1.1);
      rig.scale.setScalar(0.76);
    }
  };

  const resize = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth || window.innerWidth;
    const h = parent.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    updateRigLayout(w);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const targetPointer = new THREE.Vector2(0, 0);
  window.addEventListener(
    'pointermove',
    (e) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    },
    { passive: true }
  );

  let visible = true;
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.01 }
  );
  io.observe(canvas);

  rig.rotation.set(0.42, -0.35, -0.14);

  if (reduced) {
    renderer.render(scene, camera);
    return;
  }

  let rafId = 0;
  const clock = new THREE.Clock();

  const render = () => {
    rafId = requestAnimationFrame(render);
    if (!visible) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    uniforms.uTime.value += dt;
    uniforms.uPointer.value.lerp(targetPointer, 0.06);

    const scrollRatio = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));
    uniforms.uScroll.value += (scrollRatio - uniforms.uScroll.value) * 0.08;

    const t = uniforms.uTime.value;
    const px = uniforms.uPointer.value.x;
    const py = uniforms.uPointer.value.y;

    rig.rotation.y = -0.35 + t * 0.18 + px * 0.44 + uniforms.uScroll.value * 0.72;
    rig.rotation.x = 0.42 - py * 0.24 + uniforms.uScroll.value * 0.4;
    rig.rotation.z = -0.14 + Math.sin(t * 0.45) * 0.06;

    ring1.rotation.z = t * 0.24 + uniforms.uScroll.value * 0.8;
    ring2.rotation.z = -t * 0.18 - uniforms.uScroll.value * 0.6;
    coreMesh.rotation.y = -t * 0.55;
    coreMesh.rotation.x = t * 0.34;

    renderer.render(scene, camera);
  };

  render();

  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(rafId);
    io.disconnect();
    haloGeo.dispose();
    haloMat.dispose();
    bladeGeo.dispose();
    bladeMat.dispose();
    coreGeo.dispose();
    coreMat.dispose();
    ring1Geo.dispose();
    ring1Mat.dispose();
    ring2Geo.dispose();
    ring2Mat.dispose();
    pGeo.dispose();
    pMat.dispose();
    renderer.dispose();
  });
}
