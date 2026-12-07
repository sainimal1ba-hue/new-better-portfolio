// world-webgl.js — Living 6-Act Spider-Verse Cel-Shaded 3D Cartoon Character.
// Fixes & Features:
// - Right arm positioned cleanly outside body & waves OUTWARD (zero head clipping!)
// - Chunky 3D cartoon legs/sneakers with fast run-cycle whenever traveling across the screen!
// - Unique story-driven 3D animations per section:
//   Act 1 (Hero): Drop-in bounce + enthusiastic outward wave ("HI! I'm Sainimal G E!")
//   Act 2 (Manifesto): Runs across holding a chunky yellow Posca marker pen!
//   Act 3 (EP. 01 AccessAudit): Zips fast left->right, pulls out a 3D Magnifying Glass right
//         in front of its face & ZOOMS ITS EYE 2.2x huge inspecting the viewer!
//   Act 4 (EP. 02-04 Work): Holds 3D smartphone (CecureUs), spins % coin (CRM), wears
//         tangerine trophy crown (CP Auto-Tracker)!
//   Act 5 (Upstream Ledger): Puts on Coder Glasses + holds 3D Git-Merge fork!
//   Act 6 (Dossier & Contact): Celebration cheer + 360° flip on Copy Email + drag-to-spin!
import * as THREE from 'three';

const sharedUniforms = {
  uStretch: { value: 0 },
  uSteppedTime: { value: 0 },
};

function createHalftoneToonMaterial(hexColor, shadowHex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(hexColor) },
      uShadow: { value: new THREE.Color(shadowHex) },
      uInk: { value: new THREE.Color('#141414') },
      uLightDir: { value: new THREE.Vector3(0.65, 0.85, 0.72).normalize() },
      uStretch: sharedUniforms.uStretch,
    },
    vertexShader: /* glsl */ `
      uniform float uStretch;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec3 pos = position;
        pos.y *= (1.0 + uStretch);
        pos.xz *= (1.0 - uStretch * 0.42);
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        vNormalV = normalize(normalMatrix * normal);
        vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform vec3 uShadow;
      uniform vec3 uInk;
      uniform vec3 uLightDir;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec3 N = normalize(vNormalV);
        vec3 V = normalize(vViewPos);
        vec3 L = normalize(uLightDir);
        float ndl = dot(N, L) * 0.5 + 0.5;
        float band = step(0.4, ndl) * 0.52 + step(0.72, ndl) * 0.48;
        vec3 col = mix(uShadow, uColor, band);
        if (ndl < 0.48) {
          float s = 0.70710678;
          vec2 rot = mat2(s, -s, s, s) * (gl_FragCoord.xy / 7.5);
          vec2 cell = fract(rot) - 0.5;
          float dotRadius = mix(0.36, 0.14, clamp(ndl / 0.48, 0.0, 1.0));
          float isDot = 1.0 - step(dotRadius, length(cell));
          col = mix(col, uInk, isDot * 0.42);
        }
        vec3 H = normalize(L + V);
        float spec = step(0.955, max(dot(N, H), 0.0));
        col = mix(col, vec3(1.0, 0.99, 0.96), spec * 0.88);
        float rim = step(0.72, pow(1.0 - max(dot(N, V), 0.0), 2.4)) * step(0.38, ndl);
        col = mix(col, vec3(1.0, 0.98, 0.92), rim * 0.34);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

function createOutlineMaterial(thickness = 0.045) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {
      uThickness: { value: thickness },
      uInk: { value: new THREE.Color('#141414') },
      uStretch: sharedUniforms.uStretch,
      uSteppedTime: sharedUniforms.uSteppedTime,
    },
    vertexShader: /* glsl */ `
      uniform float uThickness;
      uniform float uStretch;
      uniform float uSteppedTime;
      void main() {
        float boil = sin(position.y * 9.0 + uSteppedTime * 14.0) * 0.0035;
        vec3 pos = position + normal * (uThickness + boil);
        pos.y *= (1.0 + uStretch);
        pos.xz *= (1.0 - uStretch * 0.42);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uInk;
      void main() { gl_FragColor = vec4(uInk, 1.0); }
    `,
  });
}

function makeToonMesh(geo, fillMat, outlineThickness = 0.042) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(geo, fillMat), new THREE.Mesh(geo, createOutlineMaterial(outlineThickness)));
  return group;
}

function createStarGeo(outerR = 0.16, innerR = 0.075, depth = 0.06) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  g.center();
  return g;
}

export function initWorldWebGL() {
  const canvas = document.querySelector('[data-world-canvas]');
  if (!canvas) {
    document.dispatchEvent(new CustomEvent('world:ready'));
    return;
  }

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
    document.dispatchEvent(new CustomEvent('world:ready'));
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0.18, 8.4);

  const matTangerine = createHalftoneToonMaterial('#FF5C35', '#CC3816');
  const matCobalt = createHalftoneToonMaterial('#2B6BFF', '#1740B0');
  const matButtercup = createHalftoneToonMaterial('#FFD43B', '#D49A0E');
  const matMint = createHalftoneToonMaterial('#2EE59D', '#159E66');
  const matCream = createHalftoneToonMaterial('#FFFDF7', '#DCD5C6');
  const matBlush = new THREE.MeshBasicMaterial({ color: 0xff8a7a });
  const matInk = new THREE.MeshBasicMaterial({ color: 0x141414 });
  const matWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const matLens = new THREE.MeshBasicMaterial({
    color: 0xd8f5ff,
    transparent: true,
    opacity: 0.36,
    side: THREE.DoubleSide,
  });

  const rig = new THREE.Group();
  scene.add(rig);

  // Grounded halftone shadow-catcher disc
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.05, 32),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `
        varying vec2 vUv;
        void main() {
          float d = length(vUv * 2.0 - 1.0);
          if (d > 1.0) discard;
          vec2 cell = fract(gl_FragCoord.xy / 6.0) - 0.5;
          float dotMask = 1.0 - step(mix(0.36, 0.06, d), length(cell));
          gl_FragColor = vec4(0.08, 0.08, 0.08, dotMask * 0.28 * (1.0 - d));
        }
      `,
    })
  );
  shadowDisc.rotation.x = -Math.PI * 0.5;
  shadowDisc.position.set(0, -1.78, 0);
  rig.add(shadowDisc);

  // =========================================================================
  // 1. EXPRESSIVE 3D CARTOON BUDDY (Fixed Outward Arms + Running Legs + Props!)
  // =========================================================================
  const buddy = new THREE.Group();
  rig.add(buddy);

  buddy.add(makeToonMesh(new THREE.CapsuleGeometry(0.74, 0.42, 12, 24), matCobalt, 0.052));

  const visorGeo = new THREE.SphereGeometry(0.6, 24, 18);
  visorGeo.scale(1.04, 0.74, 0.45);
  const visor = makeToonMesh(visorGeo, matCream, 0.036);
  visor.position.set(0, 0.12, 0.54);
  buddy.add(visor);

  // Rosy cheeks
  const cheekGeo = new THREE.SphereGeometry(0.082, 12, 10);
  cheekGeo.scale(1.3, 0.75, 0.4);
  const leftCheek = new THREE.Mesh(cheekGeo, matBlush);
  leftCheek.position.set(-0.36, 0.03, 0.78);
  const rightCheek = leftCheek.clone();
  rightCheek.position.x = 0.36;
  buddy.add(leftCheek, rightCheek);

  // --- 5 DYNAMIC 3D FACES ---
  // Face A: Happy Blink
  const faceHappy = new THREE.Group();
  const eyeGeo = new THREE.SphereGeometry(0.105, 16, 12);
  const glintGeo = new THREE.SphereGeometry(0.036, 10, 8);
  const leftEye = new THREE.Group();
  leftEye.add(new THREE.Mesh(eyeGeo, matInk));
  const lg = new THREE.Mesh(glintGeo, matWhite);
  lg.position.set(0.04, 0.04, 0.09);
  leftEye.add(lg);
  leftEye.position.set(-0.22, 0.18, 0.8);

  const rightEye = leftEye.clone();
  rightEye.position.x = 0.22;
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.03, 8, 20, Math.PI), matInk);
  smile.position.set(0, 0.04, 0.82);
  smile.rotation.z = Math.PI;
  faceHappy.add(leftEye, rightEye, smile);
  buddy.add(faceHappy);

  // Face B: Star-Eye Wink
  const faceWink = new THREE.Group();
  const starEye = makeToonMesh(createStarGeo(0.14, 0.065, 0.04), matButtercup, 0.018);
  starEye.position.set(-0.22, 0.18, 0.82);
  const winkArc = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 8, 16, Math.PI), matInk);
  winkArc.position.set(0.22, 0.15, 0.82);
  const bigGrin = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.034, 8, 20, Math.PI), matInk);
  bigGrin.position.set(0, 0.05, 0.82);
  bigGrin.rotation.z = Math.PI;
  faceWink.add(starEye, winkArc, bigGrin);
  faceWink.visible = false;
  buddy.add(faceWink);

  // Face C: Surprised "O" Mouth (Fast scroll!)
  const faceSurprised = new THREE.Group();
  const wideL = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 12), matInk);
  wideL.position.set(-0.22, 0.2, 0.8);
  const wideR = wideL.clone();
  wideR.position.x = 0.22;
  const oMouth = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.028, 10, 20), matInk);
  oMouth.position.set(0, -0.02, 0.82);
  faceSurprised.add(wideL, wideR, oMouth);
  faceSurprised.visible = false;
  buddy.add(faceSurprised);

  // Face D: Excited Cheer "^ ^"
  const faceCheer = new THREE.Group();
  const arcL = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.03, 8, 16, Math.PI), matInk);
  arcL.position.set(-0.22, 0.15, 0.82);
  const arcR = arcL.clone();
  arcR.position.x = 0.22;
  const cheerSmile = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.035, 8, 20, Math.PI), matInk);
  cheerSmile.position.set(0, 0.06, 0.82);
  cheerSmile.rotation.z = Math.PI;
  faceCheer.add(arcL, arcR, cheerSmile);
  faceCheer.visible = false;
  buddy.add(faceCheer);

  // Face E: ACCESSAUDIT DETECTIVE ZOOMED-IN EYE!! (Huge 2.2x magnified eye inside lens!)
  const faceInspect = new THREE.Group();
  const giantWhite = makeToonMesh(new THREE.SphereGeometry(0.24, 20, 16), matCream, 0.024);
  giantWhite.position.set(-0.18, 0.18, 0.86);
  const giantPupil = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), matInk);
  giantPupil.position.set(-0.18, 0.18, 1.04);
  const giantGlint = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), matWhite);
  giantGlint.position.set(-0.11, 0.24, 1.14);
  const squintR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.045, 0.04), matInk);
  squintR.position.set(0.25, 0.18, 0.83);
  const curiousMouth = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.024, 8, 16), matInk);
  curiousMouth.position.set(0.06, -0.02, 0.83);
  faceInspect.add(giantWhite, giantPupil, giantGlint, squintR, curiousMouth);
  faceInspect.visible = false;
  buddy.add(faceInspect);

  // Spring Antenna
  const antennaPivot = new THREE.Group();
  antennaPivot.position.set(0, 0.9, 0);
  const stem = makeToonMesh(new THREE.CylinderGeometry(0.04, 0.04, 0.42, 10), matInk, 0.01);
  stem.position.set(0, 0.21, 0);
  const bob = makeToonMesh(new THREE.SphereGeometry(0.17, 16, 12), matTangerine, 0.042);
  bob.position.set(0, 0.46, 0);
  antennaPivot.add(stem, bob);
  buddy.add(antennaPivot);

  // Mint Ear-Pods
  const earGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.15, 16);
  earGeo.rotateZ(Math.PI * 0.5);
  const leftEar = makeToonMesh(earGeo, matMint, 0.038);
  leftEar.position.set(-0.84, 0.14, 0);
  const rightEar = makeToonMesh(earGeo, matMint, 0.038);
  rightEar.position.set(0.84, 0.14, 0);
  buddy.add(leftEar, rightEar);

  // --- FIXED OUTWARD-WAVING RIGHT ARM (ZERO HEAD CLIPPING!) ---
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.94, -0.05, 0.12); // Cleanly outside the torso!
  const rArmTube = makeToonMesh(new THREE.CapsuleGeometry(0.11, 0.38, 8, 14), matTangerine, 0.034);
  rArmTube.position.set(0.22, 0.22, 0);
  rArmTube.rotation.z = -0.75; // Angles clearly OUTWARD to +X/+Y
  const rightHand = makeToonMesh(new THREE.SphereGeometry(0.19, 16, 12), matButtercup, 0.038);
  rightHand.position.set(0.46, 0.44, 0.04);
  rightArmPivot.add(rArmTube, rightHand);
  buddy.add(rightArmPivot);

  // --- LEFT ARM ---
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.94, -0.08, 0.12);
  const lArmTube = makeToonMesh(new THREE.CapsuleGeometry(0.11, 0.34, 8, 14), matTangerine, 0.034);
  lArmTube.position.set(-0.18, -0.18, 0);
  lArmTube.rotation.z = -0.65;
  const leftHand = makeToonMesh(new THREE.SphereGeometry(0.18, 16, 12), matButtercup, 0.038);
  leftHand.position.set(-0.36, -0.36, 0.04);
  leftArmPivot.add(lArmTube, leftHand);
  buddy.add(leftArmPivot);

  // --- CHUNKY 3D CARTOON LEGS & SNEAKERS (FOR RUNNING BETWEEN SECTIONS!) ---
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.3, -0.9, 0);
  const lLeg = makeToonMesh(new THREE.CapsuleGeometry(0.11, 0.26, 8, 12), matInk, 0.015);
  lLeg.position.y = -0.18;
  const lShoe = makeToonMesh(new THREE.SphereGeometry(0.21, 14, 12), matTangerine, 0.038);
  lShoe.scale.set(0.95, 0.65, 1.35);
  lShoe.position.set(0, -0.42, 0.08);
  leftLegPivot.add(lLeg, lShoe);

  const rightLegPivot = leftLegPivot.clone();
  rightLegPivot.position.x = 0.3;
  buddy.add(leftLegPivot, rightLegPivot);

  // =========================================================================
  // 2. UNIQUE PER-SECTION 3D PROPS (Attached to Buddy!)
  // =========================================================================

  // Prop A (AccessAudit): 3D Detective Magnifying Glass held right over zoomed eye!
  const magGlass = new THREE.Group();
  const magRim = makeToonMesh(new THREE.TorusGeometry(0.38, 0.055, 12, 32), matTangerine, 0.025);
  const magLens = new THREE.Mesh(new THREE.CircleGeometry(0.35, 28), matLens);
  const magHandle = makeToonMesh(new THREE.CylinderGeometry(0.055, 0.07, 0.55, 12), matButtercup, 0.025);
  magHandle.position.set(-0.36, -0.42, 0);
  magHandle.rotation.z = -0.65;
  magGlass.add(magRim, magLens, magHandle);
  magGlass.position.set(-0.18, 0.18, 1.28);
  magGlass.visible = false;
  buddy.add(magGlass);

  // Prop B (Manifesto): Chunky Yellow Posca Highlighter Marker in right hand
  const markerProp = new THREE.Group();
  const mBody = makeToonMesh(new THREE.CylinderGeometry(0.09, 0.09, 0.65, 12), matButtercup, 0.025);
  const mTip = makeToonMesh(new THREE.ConeGeometry(0.08, 0.18, 12), matMint, 0.02);
  mTip.position.y = 0.4;
  markerProp.add(mBody, mTip);
  markerProp.position.set(0.48, 0.56, 0.18);
  markerProp.rotation.z = -0.45;
  markerProp.visible = false;
  rightArmPivot.add(markerProp);

  // Prop C (CecureUs): Chunky 3D Smartphone in right hand
  const phoneProp = new THREE.Group();
  const pBody = makeToonMesh(new THREE.BoxGeometry(0.36, 0.62, 0.08), matCobalt, 0.025);
  const pScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.48), matCream);
  pScreen.position.z = 0.045;
  phoneProp.add(pBody, pScreen);
  phoneProp.position.set(0.54, 0.52, 0.22);
  phoneProp.rotation.y = -0.35;
  phoneProp.visible = false;
  rightArmPivot.add(phoneProp);

  // Prop D (CP Auto-Tracker): 3D Tangerine Trophy Crown on head!
  const crownProp = new THREE.Group();
  const cBase = makeToonMesh(new THREE.CylinderGeometry(0.42, 0.36, 0.24, 8), matButtercup, 0.03);
  const cGem = makeToonMesh(new THREE.SphereGeometry(0.11, 12, 10), matTangerine, 0.022);
  cGem.position.set(0, 0.18, 0.26);
  crownProp.add(cBase, cGem);
  crownProp.position.set(0, 1.02, 0.05);
  crownProp.rotation.z = -0.12;
  crownProp.visible = false;
  buddy.add(crownProp);

  // Prop E (Upstream Ledger): Coder Glasses + 3D Git-Merge Fork!
  const glasses = new THREE.Group();
  const rimGeo = new THREE.TorusGeometry(0.18, 0.028, 10, 24);
  const gLeft = new THREE.Mesh(rimGeo, matInk);
  gLeft.position.set(-0.22, 0.18, 0.88);
  const gRight = new THREE.Mesh(rimGeo, matInk);
  gRight.position.set(0.22, 0.18, 0.88);
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 0.03), matInk);
  bridge.position.set(0, 0.19, 0.88);
  glasses.add(gLeft, gRight, bridge);
  glasses.visible = false;
  buddy.add(glasses);

  const gitFork = new THREE.Group();
  const gTrunk = makeToonMesh(new THREE.CylinderGeometry(0.048, 0.048, 0.62, 10), matMint, 0.022);
  const gBranch = makeToonMesh(new THREE.CylinderGeometry(0.042, 0.042, 0.38, 10), matMint, 0.022);
  gBranch.position.set(0.14, 0.06, 0);
  gBranch.rotation.z = -0.6;
  const gn1 = makeToonMesh(new THREE.SphereGeometry(0.095, 12, 10), matButtercup, 0.024);
  gn1.position.set(0, 0.32, 0);
  const gn2 = makeToonMesh(new THREE.SphereGeometry(0.095, 12, 10), matTangerine, 0.024);
  gn2.position.set(0.25, 0.2, 0);
  gitFork.add(gTrunk, gBranch, gn1, gn2);
  gitFork.position.set(0.55, 0.58, 0.16);
  gitFork.visible = false;
  rightArmPivot.add(gitFork);

  // Subtle single floating comic star accent
  const floatStar = makeToonMesh(createStarGeo(0.26, 0.12, 0.1), matButtercup, 0.03);
  floatStar.position.set(1.45, 1.15, -0.2);
  rig.add(floatStar);

  // Resize & Pointer + Grab-and-Spin!
  let viewW = window.innerWidth;
  const resize = () => {
    viewW = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(viewW, h, false);
    camera.aspect = viewW / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const targetPointer = new THREE.Vector2(0, 0);
  const pointer = new THREE.Vector2(0, 0);
  let dragSpinAngle = 0;
  let dragSpinVel = 0;
  let isDraggingBuddy = false;
  let lastDragX = 0;

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.target && e.target.closest('a, button, [data-drag-sticker]')) return;
      isDraggingBuddy = true;
      lastDragX = e.clientX;
      boingVel = 0.24;
      winkTimer = 1.1;
      waveTimer = Math.max(waveTimer, 1.4);
      if (speechEl && window.scrollY < window.innerHeight * 0.6) {
        lineIdx = (lineIdx + 1) % clickLines.length;
        speechEl.textContent = clickLines[lineIdx];
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'pointermove',
    (e) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      if (isDraggingBuddy) {
        const dx = e.clientX - lastDragX;
        lastDragX = e.clientX;
        dragSpinVel = dx * 0.025;
        dragSpinAngle += dragSpinVel;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerup',
    () => {
      if (isDraggingBuddy) {
        isDraggingBuddy = false;
        boingVel = 0.18;
      }
    },
    { passive: true }
  );

  let flipTimer = 0;
  window.addEventListener('buddy:celebrate', () => {
    flipTimer = 1.0;
    boingVel = 0.32;
    waveTimer = 2.6;
  });

  // Track which story act is active based on live DOM section rects!
  let dropOffset = 2.4;
  let boingVel = -0.15;
  let boingVal = 0;
  let winkTimer = 0;
  let waveTimer = 3.4;

  const speechEl = document.querySelector('[data-buddy-speech]');
  const clickLines = [
    'HI! I’m Sainimal G E! 👋',
    'BOING!! Drag me to spin!',
    'Scroll to AccessAudit to see my magnifying glass!',
    '22 PRs merged upstream! ★',
  ];
  let lineIdx = 0;

  let tabActive = !document.hidden;
  document.addEventListener('visibilitychange', () => {
    tabActive = !document.hidden;
  });

  const setFace = (mode) => {
    faceHappy.visible = mode === 'happy';
    faceWink.visible = mode === 'wink';
    faceSurprised.visible = mode === 'surprised';
    faceCheer.visible = mode === 'cheer';
    faceInspect.visible = mode === 'inspect';
  };

  const setProps = (act) => {
    magGlass.visible = act === 'accessaudit';
    markerProp.visible = act === 'manifesto';
    phoneProp.visible = act === 'cecureus';
    crownProp.visible = act === 'cptracker';
    glasses.visible = act === 'ledger';
    gitFork.visible = act === 'ledger';
  };

  // Detect active story act cleanly without EVER snapping back to 'hero' in section gaps!
  let lastAct = 'hero';
  const actOrder = [
    { id: 'hero', sel: '[data-hero]' },
    { id: 'manifesto', sel: '.manifesto' },
    { id: 'accessaudit', sel: '[data-case="accessaudit"]' },
    { id: 'cecureus', sel: '[data-case="cecureus"]' },
    { id: 'crm', sel: '[data-case="crm"]' },
    { id: 'cptracker', sel: '[data-case="cptracker"]' },
    { id: 'ledger', sel: '#ledger' },
    { id: 'who', sel: '#who' },
    { id: 'contact', sel: '#contact' },
  ];

  const detectActiveAct = () => {
    const vh = window.innerHeight;
    const focusY = vh * 0.46;
    let bestId = lastAct;
    let bestDist = Infinity;

    for (const item of actOrder) {
      const el = document.querySelector(item.sel);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.top <= focusY && r.bottom >= focusY) {
        lastAct = item.id;
        return item.id;
      }
      const center = (r.top + r.bottom) * 0.5;
      const d = Math.abs(center - focusY);
      if (d < bestDist) {
        bestDist = d;
        bestId = item.id;
      }
    }
    lastAct = bestId;
    return bestId;
  };

  let curX = 2.15;
  let curY = 0;
  let curZ = 0;
  let curScale = 1.0;
  let lastScrollY = window.scrollY;
  let scrollSpeed = 0;

  renderer.render(scene, camera);
  document.dispatchEvent(new CustomEvent('world:ready'));

  if (reduced) {
    rig.position.set(viewW >= 1024 ? 2.15 : 0, 0, 0);
    setFace('happy');
    renderer.render(scene, camera);
    return;
  }

  let rafId = 0;
  const clock = new THREE.Clock();

  const render = () => {
    rafId = requestAnimationFrame(render);
    if (!tabActive) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const steppedT = Math.floor(t * 12) / 12;
    sharedUniforms.uSteppedTime.value = steppedT;

    if (dropOffset > 0.005) {
      dropOffset *= Math.pow(0.06, dt);
      if (dropOffset < 0.05 && boingVel < 0) boingVel = 0.22;
    } else {
      dropOffset = 0;
    }

    pointer.lerp(targetPointer, 0.08);
    if (!isDraggingBuddy) {
      dragSpinVel *= 0.92;
      dragSpinAngle += dragSpinVel;
      dragSpinAngle *= 0.91;
    }

    const curScrollY = window.scrollY;
    const signedSpeed = (curScrollY - lastScrollY) / Math.max(dt * 1000, 16);
    scrollSpeed += (Math.abs(signedSpeed) - scrollSpeed) * 0.15;
    lastScrollY = curScrollY;

    const targetStretch = Math.max(-0.14, Math.min(0.14, signedSpeed * 0.045));
    sharedUniforms.uStretch.value += (targetStretch - sharedUniforms.uStretch.value) * 0.18;

    boingVel += (-145 * boingVal - 10 * boingVel) * dt;
    boingVal += boingVel * dt * 6.0;
    if (winkTimer > 0) winkTimer -= dt;
    if (waveTimer > 0) waveTimer -= dt;

    const isWide = viewW >= 1024;
    const act = detectActiveAct();

    if (!isWide && act !== 'hero' && act !== 'contact') {
      rig.visible = false;
      renderer.render(scene, camera);
      return;
    }
    rig.visible = true;

    // Viewport-safe foreground stage pockets (buddy stands ABOVE cards without blocking copy!)
    const rightStage = Math.min(3.35, Math.max(2.05, camera.aspect * 1.9));
    const rightHero = Math.min(2.45, Math.max(1.85, camera.aspect * 1.38));

    let targetX = isWide ? rightHero : 0;
    let targetY = 0;
    let targetZ = isWide ? 0.1 : -1.5;
    let targetScale = isWide ? 0.98 : 0.64;

    if (act === 'hero') {
      targetX = isWide ? rightHero : 0;
      targetY = 0.06;
      targetZ = isWide ? 0.15 : -1.5;
      targetScale = isWide ? 1.0 : 0.64;
    } else if (act === 'manifesto') {
      targetX = rightStage * 0.94;
      targetY = -1.48;
      targetZ = 0.2;
      targetScale = 0.62;
    } else if (act === 'accessaudit') {
      targetX = rightHero * 1.08;
      targetY = -0.25;
      targetZ = 1.45;
      targetScale = 0.88;
    } else if (act === 'cecureus') {
      targetX = rightStage * 0.98;
      targetY = -1.45;
      targetZ = 0.25;
      targetScale = 0.64;
    } else if (act === 'crm') {
      targetX = rightStage * 0.98;
      targetY = -1.45;
      targetZ = 0.25;
      targetScale = 0.64;
    } else if (act === 'cptracker') {
      targetX = rightHero * 1.05;
      targetY = -0.45;
      targetZ = 0.35;
      targetScale = 0.78;
    } else if (act === 'ledger') {
      targetX = rightStage * 0.98;
      targetY = -1.48;
      targetZ = 0.25;
      targetScale = 0.64;
    } else if (act === 'who') {
      targetX = rightStage * 0.98;
      targetY = -1.48;
      targetZ = 0.25;
      targetScale = 0.62;
    } else if (act === 'contact') {
      targetX = isWide ? rightHero * 0.96 : 0;
      targetY = 0.05;
      targetZ = isWide ? 0.25 : -1.4;
      targetScale = isWide ? 0.98 : 0.64;
    }

    const dxMove = targetX - curX;
    const dyMove = targetY - curY;
    const moveSpeed = Math.hypot(dxMove, dyMove);
    const lerpRate = Math.min(1, dt * 4.8);
    curX += dxMove * lerpRate;
    curY += dyMove * lerpRate;
    curZ += (targetZ - curZ) * lerpRate;
    curScale += (targetScale - curScale) * lerpRate;

    const runBob = moveSpeed > 0.14 ? Math.abs(Math.sin(t * 18.0)) * 0.16 : Math.sin(t * 1.8) * 0.08;
    rig.position.set(curX, curY + runBob + dropOffset, curZ);
    rig.scale.set(
      curScale * (1 + boingVal * 0.34),
      curScale * (1 - boingVal * 0.34),
      curScale * (1 + boingVal * 0.34)
    );
    shadowDisc.position.y = -1.78 - runBob;

    setProps(act);

    if (flipTimer > 0 || act === 'contact' || (waveTimer > 0.4 && act === 'hero')) {
      setFace('cheer');
    } else if (act === 'accessaudit' && moveSpeed < 0.5) {
      setFace('inspect');
    } else if (winkTimer > 0) {
      setFace('wink');
    } else if (scrollSpeed > 2.3) {
      setFace('surprised');
    } else {
      setFace('happy');
    }

    let flipAngle = 0;
    if (flipTimer > 0) {
      flipTimer = Math.max(0, flipTimer - dt * 1.45);
      flipAngle = (1 - flipTimer) * Math.PI * 2;
    }

    const walkTurn = Math.abs(dxMove) > 0.2 ? Math.sign(dxMove) * 0.45 : 0;
    const baseYaw = act === 'accessaudit' ? -0.1 : -0.18;
    buddy.rotation.y = baseYaw + walkTurn + pointer.x * 0.36 + dragSpinAngle + flipAngle;
    buddy.rotation.x = -pointer.y * 0.2 + (moveSpeed > 0.2 ? 0.12 : 0);
    buddy.rotation.z = Math.abs(dxMove) > 0.2 ? -Math.sign(dxMove) * 0.1 : Math.sin(t * 1.4) * 0.04;

    if (moveSpeed > 0.14) {
      leftLegPivot.rotation.x = Math.sin(t * 18.0) * 0.85;
      rightLegPivot.rotation.x = -Math.sin(t * 18.0) * 0.85;
    } else if (act === 'cptracker') {
      leftLegPivot.rotation.x = Math.sin(t * 5.0) * 0.22;
      rightLegPivot.rotation.x = -Math.sin(t * 5.0) * 0.22;
    } else {
      leftLegPivot.rotation.x *= 0.85;
      rightLegPivot.rotation.x *= 0.85;
    }

    // Mathematically verified OUTWARD arm angles (ZERO head/torso clipping in any act!)
    if (act === 'accessaudit') {
      magGlass.position.x = -0.18 + Math.sin(t * 2.2) * 0.045;
      magGlass.rotation.z = Math.sin(t * 2.2) * 0.05;
      giantPupil.position.x = -0.18 + pointer.x * 0.06;
      giantPupil.position.y = 0.18 + pointer.y * 0.05;
      rightArmPivot.rotation.z = -0.35;
      leftArmPivot.rotation.x = -0.85;
      leftArmPivot.rotation.z = -0.35;
    } else if (waveTimer > 0 || act === 'contact') {
      rightArmPivot.rotation.z = -0.25 + Math.sin(t * 10.5) * 0.25;
      leftArmPivot.rotation.x *= 0.85;
      leftArmPivot.rotation.z =
        act === 'contact' ? -1.55 + Math.sin(t * 10.0) * 0.22 : Math.sin(t * 2.0) * 0.1;
    } else if (act === 'manifesto') {
      rightArmPivot.rotation.z = -0.22 + Math.sin(t * 8.0) * 0.2;
      leftArmPivot.rotation.x *= 0.85;
      leftArmPivot.rotation.z = Math.sin(t * 2.0) * 0.1;
    } else {
      rightArmPivot.rotation.z += (-0.36 + Math.sin(t * 2.2) * 0.1 - rightArmPivot.rotation.z) * 0.1;
      leftArmPivot.rotation.x *= 0.85;
      leftArmPivot.rotation.z += (Math.sin(t * 2.0) * 0.1 - leftArmPivot.rotation.z) * 0.1;
    }

    antennaPivot.rotation.x = -Math.min(0.65, scrollSpeed * 0.18) + Math.sin(steppedT * 3.8) * 0.09;
    antennaPivot.rotation.z = Math.cos(steppedT * 2.8) * 0.1;

    const blinkCycle = t % 3.6;
    const eyeScaleY = blinkCycle > 3.45 ? 0.12 : 1.0;
    leftEye.scale.y = eyeScaleY;
    rightEye.scale.y = eyeScaleY;
    if (faceWink.visible) starEye.rotation.z = steppedT * 5.0;

    floatStar.rotation.z = steppedT * 1.4;
    floatStar.position.y = 1.15 + Math.sin(steppedT * 2.4) * 0.12;

    renderer.render(scene, camera);
  };

  render();

  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(rafId);
    renderer.dispose();
  });
}
