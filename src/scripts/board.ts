// board.ts — "TUNGSTEN & BASALT" canvas 2.5D keyboard engine.
// Painter's algorithm: every keycap = 3 shaded quads (top + visible walls),
// sorted back-to-front through a yaw/pitch projection. No WebGL, no libs.
// Materials: PBT charcoal caps, amber LED legends, anodized graphite case,
// brass nav keys, basalt desk under a tungsten key light.

import { SITE } from '../data/site';
import { MERGED, REVIEW } from '../data/ledger';

interface KeyDef { id: string; label: string; w?: number; sub?: string; href?: string; action?: string; brass?: boolean }
interface Key extends KeyDef {
  col: number; row: number; u: number; x: number; y: number; // board-local center
  sprite: HTMLCanvasElement | null; legend: HTMLCanvasElement | null;
  press: number; vel: number; target: number; pressUntil: number;
  lift: number; seat: number; seatVel: number; seatDelay: number; waveAt: number;
  q: { x: number; y: number }[]; // last projected top quad (for hit-test)
}

const canvas = document.getElementById('board') as HTMLCanvasElement | null;
if (canvas) {
  const ctx = canvas.getContext('2d')!;
  const wrap = canvas.parentElement!;
  const tape = document.querySelector('[data-tape]') as HTMLElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- palette ----------
  const C = {
    bg: '#131009', desk1: '#1a1510', desk2: '#0e0b07',
    cap: '#241e16', capHi: '#3a3226', capLo: '#16110c',
    wall: 0.30, brass: '#8a6420', brassHi: '#c99a3e',
    led: '#ffb648', ledDim: '#b97f2e',
    ink: '#ede4d3', steel: '#a39479', dim: '#6d6250',
  };

  // ---------- layout (15u, 65%) ----------
  const R: KeyDef[][] = [
    [{id:'`',label:'`'},{id:'1',label:'1'},{id:'2',label:'2'},{id:'3',label:'3'},{id:'4',label:'4'},{id:'5',label:'5'},{id:'6',label:'6'},{id:'7',label:'7'},{id:'8',label:'8'},{id:'9',label:'9'},{id:'0',label:'0'},{id:'-',label:'-'},{id:'=',label:'='},{id:'bs',label:'delete',w:2}],
    [{id:'tab',label:'tab',w:1.5},{id:'q',label:'Q'},{id:'w',label:'W'},{id:'e',label:'E'},{id:'r',label:'R'},{id:'t',label:'T'},{id:'y',label:'Y'},{id:'u',label:'U'},{id:'i',label:'I'},{id:'o',label:'O'},{id:'p',label:'P'},{id:'[',label:'['},{id:']',label:']'},{id:'\\',label:'\\',w:1.5}],
    [{id:'caps',label:'caps',w:1.75},{id:'a',label:'A'},{id:'s',label:'S'},{id:'d',label:'D'},{id:'f',label:'F'},{id:'g',label:'G'},{id:'h',label:'H'},{id:'j',label:'J'},{id:'k',label:'K'},{id:'l',label:'L'},{id:';',label:';'},{id:"'",label:"'"},{id:'enter',label:'return',w:2.25}],
    [{id:'shift',label:'shift',w:2.25},{id:'z',label:'Z'},{id:'x',label:'X'},{id:'c',label:'C'},{id:'v',label:'V'},{id:'b',label:'B'},{id:'n',label:'N'},{id:'m',label:'M'},{id:',',label:','},{id:'.',label:'.'},{id:'/',label:'/'},{id:'rs',label:'shift',w:2.75}],
    [{id:'ctrl',label:'ctrl',w:1.25},{id:'alt',label:'alt',w:1.25},{id:'space',label:'— hold the line —',w:6.25,action:'wave'},{id:'work',label:'work',w:1.25,href:'#work',brass:true},{id:'ledger',label:'ledger',w:1.25,href:'#ledger',brass:true},{id:'who',label:'who',w:1.25,href:'#who',brass:true},{id:'mail',label:'mail',w:1.25,href:`mailto:${SITE.email}`,brass:true},{id:'contact',label:'say hi',w:1.25,href:'#contact',brass:true}],
  ];

  // focused mobile layout: nav keys + home-row letters + spacebar, big caps
  const RM: KeyDef[][] = [
    [{id:'q',label:'Q'},{id:'w',label:'W'},{id:'e',label:'E'},{id:'r',label:'R'},{id:'t',label:'T'},{id:'y',label:'Y'},{id:'u',label:'U'}],
    [{id:'a',label:'A'},{id:'s',label:'S'},{id:'d',label:'D'},{id:'f',label:'F'},{id:'g',label:'G'},{id:'h',label:'H'},{id:'j',label:'J'}],
    [{id:'space',label:'— hold the line —',w:7,action:'wave'}],
    [{id:'work',label:'work',w:1.75,href:'#work',brass:true},{id:'ledger',label:'ledger',w:1.75,href:'#ledger',brass:true},{id:'who',label:'who',w:1.75,href:'#who',brass:true},{id:'mail',label:'mail',w:1.75,href:`mailto:${SITE.email}`,brass:true}],
  ];

  // ---------- geometry ----------
  let W = 0, H = 0, DPR = 1, u = 40, gap = 6, capH = 22, travel = 14, casePad = 18;
  let cx = 0, cy0 = 0, scale = 1, boardW = 0, boardD = 0;
  let keys: Key[] = [];
  let ROWS: KeyDef[][] = R;
  let UNITS = 15;
  let byChar = new Map<string, Key>();
  let desk: HTMLCanvasElement | null = null;
  let vign: HTMLCanvasElement | null = null;
  const grain = document.createElement('canvas');
  const lampCv = document.createElement('canvas');
  const glowCv = document.createElement('canvas');
  const grainLayer = document.createElement('canvas');

  // ---------- camera / physics state ----------
  let yaw = -0.62, pitch = 0.24, tYaw = -0.22, tPitch = 0.46;
  let mx = 0.5, my = 0.5, pmx = -1, pmy = -1, hoverKey: Key | null = null;
  let scrollPitch = 0, running = true, t0 = performance.now(), last = t0, fps = 60, fCount = 0, fSum = 0;
  let started = false, seatAll = reduced;
  const sortBuf: Key[] = [];
  let lampX = 0, lampY = 0, lastGrain = 0, grainOx = 0, grainOy = 0;

  function makeGrain() {
    grain.width = grain.height = 160;
    const g = grain.getContext('2d')!, d = g.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = 118 + Math.random() * 74 | 0;
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255;
    }
    g.putImageData(d, 0, 0);
  }
  makeGrain();

  // ---------- build keys ----------
  function build() {
    keys = []; byChar = new Map();
    let col = 0;
    for (let r = 0; r < ROWS.length; r++) {
      col = 0;
      for (const def of ROWS[r]) {
        const wu = def.w ?? 1;
        const k: Key = {
          ...def, col, row: r, u: wu,
          x: 0, y: 0, sprite: null, legend: null,
          press: 0, vel: 0, target: 0, pressUntil: 0,
          lift: 0, seat: seatAll ? 1 : 0, seatVel: 0,
          seatDelay: (ROWS[0].length - col) * 13 + r * 46 + Math.random() * 40,
          waveAt: -1, q: [{x:0,y:0},{x:0,y:0},{x:0,y:0},{x:0,y:0}],
        };
        col += wu;
        keys.push(k);
        if (def.label.length === 1) byChar.set(def.label.toLowerCase(), k);
      }
    }
  }

  function layout() {
    const rect = wrap.getBoundingClientRect();
    W = Math.max(320, rect.width); H = Math.max(360, rect.height);
    DPR = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const rowsSel = W < 620 ? RM : R;
    if (rowsSel !== ROWS) { ROWS = rowsSel; build(); }
    const units = ROWS[0].reduce((sum: number, d: KeyDef) => sum + (d.w ?? 1), 0);
    UNITS = units;
    const m = W < 620 ? 10 : W < 900 ? 40 : 90;
    u = Math.min((W - m * 2) / (units + 0.6), 64);
    gap = Math.max(3, u * 0.14); capH = u * 0.56; travel = u * 0.36; casePad = u * 0.42;
    boardW = units * u + casePad * 2; boardD = ROWS.length * u + casePad * 2;
    scale = 1; cx = W / 2; cy0 = H * (H < 520 ? 0.56 : 0.55);
    lampX = W * 0.34; lampY = -H * 0.1;
    // key centers
    const nrows = ROWS.length;
    for (const k of keys) {
      k.x = (k.col + k.u / 2) * u - (units * u) / 2;
      k.y = (k.row + 0.5) * u - (nrows * u) / 2;
    }
    sprites(); deskLayer(); vignette();
  }

  // ---------- pre-rendered cap sprites ----------
  function sprites() {
    for (const k of keys) {
      const w = Math.max(8, k.u * u - gap), h = u - gap, s = 4; // supersample
      const cv = document.createElement('canvas');
      cv.width = w * s; cv.height = h * s;
      const g = cv.getContext('2d')!; g.scale(s, s);
      const r = Math.min(5, u * 0.12);
      const brass = k.brass;
      // PBT top: soft diagonal sheen, baked key light upper-left
      const grad = g.createLinearGradient(0, 0, w * 0.7, h);
      if (brass) { grad.addColorStop(0, '#6e5222'); grad.addColorStop(0.45, '#54401c'); grad.addColorStop(1, '#3a2d14'); }
      else { grad.addColorStop(0, C.capHi); grad.addColorStop(0.5, C.cap); grad.addColorStop(1, C.capLo); }
      g.fillStyle = grad; roundRect(g, 0.5, 0.5, w - 1, h - 1, r); g.fill();
      // bevel: light top-left edge, dark bottom-right
      g.strokeStyle = brass ? 'rgba(240,200,120,0.35)' : 'rgba(255,240,210,0.14)';
      g.lineWidth = 1; roundRect(g, 1.5, 1.5, w - 3, h - 3, r * 0.8); g.stroke();
      g.strokeStyle = 'rgba(0,0,0,0.5)'; roundRect(g, 0.5, 0.5, w - 1, h - 1, r); g.stroke();
      g.strokeStyle = 'rgba(255,235,190,0.10)'; g.beginPath(); g.moveTo(3, h - 3); g.lineTo(w - 3, h - 3); g.stroke();
      k.sprite = cv;
      // legend glyph sprite (amber LED)
      const lg = document.createElement('canvas');
      lg.width = cv.width; lg.height = cv.height;
      const l = lg.getContext('2d')!; l.scale(s, s);
      const fs = k.u > 1.15 ? Math.max(10.5, u * 0.22) : Math.max(12, u * 0.30);
      l.font = `${k.u > 1.15 ? 500 : 700} ${fs}px "JetBrains Mono", monospace`;
      l.textAlign = 'center'; l.textBaseline = 'middle';
      l.shadowColor = brass ? '#ffcf7a' : C.led; l.shadowBlur = fs * 0.5;
      l.fillStyle = brass ? '#ffd98d' : C.led;
      if (k.u > 1.15) { l.shadowBlur = fs * 0.35; l.fillStyle = brass ? '#ffdf9d' : '#e8c078'; }
      l.fillText(k.label, w / 2, h / 2 + 0.5);
      k.legend = lg;
    }
  }
  function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }

  // ---------- static desk + vignette layers ----------
  function deskLayer() {
    desk = document.createElement('canvas'); desk.width = Math.round(W * DPR); desk.height = Math.round(H * DPR);
    const g = desk.getContext('2d')!; g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    // tungsten key light pooling from upper-left
    let rg = g.createRadialGradient(W * 0.28, -H * 0.15, 40, W * 0.35, H * 0.25, Math.max(W, H) * 0.95);
    rg.addColorStop(0, 'rgba(66,50,30,0.95)'); rg.addColorStop(0.4, 'rgba(38,29,18,0.55)'); rg.addColorStop(1, 'rgba(14,11,7,0)');
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
    // basalt desk plane hint
    rg = g.createLinearGradient(0, H * 0.55, 0, H);
    rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, 'rgba(4,3,2,0.55)');
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
    bakeStaticLights();
  }
  // pre-baked light sprites: the per-frame cost is two small blits
  function bakeStaticLights() {
    const L = 760;
    lampCv.width = lampCv.height = L;
    let g = lampCv.getContext('2d')!;
    let rg = g.createRadialGradient(L / 2, L / 2, 12, L / 2, L / 2, L / 2);
    rg.addColorStop(0, 'rgba(88,64,30,0.62)'); rg.addColorStop(0.42, 'rgba(54,40,19,0.3)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg; g.fillRect(0, 0, L, L);
    const G = 760;
    glowCv.width = glowCv.height = G;
    g = glowCv.getContext('2d')!;
    rg = g.createRadialGradient(G / 2, G / 2, 8, G / 2, G / 2, G / 2);
    rg.addColorStop(0, 'rgba(255,170,60,0.30)'); rg.addColorStop(0.55, 'rgba(255,160,50,0.1)'); rg.addColorStop(1, 'rgba(255,150,40,0)');
    g.fillStyle = rg; g.fillRect(0, 0, G, G);
    // grain pre-tiled once to a full-screen layer — one blit per frame
    grainLayer.width = Math.round(W) + 160; grainLayer.height = Math.round(H) + 160;
    const gg = grainLayer.getContext('2d')!;
    for (let x = 0; x < grainLayer.width; x += 160) for (let y = 0; y < grainLayer.height; y += 160) gg.drawImage(grain, x, y);
  }

  function vignette() {
    vign = document.createElement('canvas'); vign.width = Math.round(W * DPR); vign.height = Math.round(H * DPR);
    const g = vign.getContext('2d')!; g.setTransform(DPR, 0, 0, DPR, 0, 0);
    const rg = g.createRadialGradient(W / 2, H * 0.52, Math.min(W, H) * 0.28, W / 2, H * 0.52, Math.max(W, H) * 0.78);
    rg.addColorStop(0, 'rgba(10,8,5,0)'); rg.addColorStop(0.72, 'rgba(10,8,5,0.34)'); rg.addColorStop(1, 'rgba(8,6,4,0.92)');
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
  }

  // ---------- projection ----------
  const FOCAL = 1400;
  function proj(x: number, y: number, z: number) {
    const cyw = Math.cos(yaw), syw = Math.sin(yaw);
    const x1 = x * cyw - y * syw, y1 = x * syw + y * cyw;
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y2 = y1 * cp + z * sp, z2 = -y1 * sp + z * cp;
    const p = FOCAL / (FOCAL + y2 * scale);
    return { x: cx + x1 * p * scale, y: cy0 + y2 * p * scale - z2 * p * scale * 0.92, d: y2, p };
  }
  function area(a: P, b: P, c: P) { return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x); }
  interface P { x: number; y: number }

  // ---------- per-frame key paint ----------
  function paintKey(k: Key, breath: number, now: number) {
    const hw = (k.u * u - gap) / 2, hd = (u - gap) / 2;
    // seat intro: scattered above the plate
    const s = k.seat;
    const jx = (1 - s) * (k.x * 0.4 + 60), jy = (1 - s) * -160, jz = (1 - s) * (240 + k.col * 14);
    // pointer magnet field (board-local)
    let lift = 0, pull = { x: 0, y: 0 }, dirx = 0, diry = 1;
    if (pmx >= 0) {
      const px = (pmx - cx), py = (pmy - cy0);
      const lx = k.x * scale, ly = k.y * scale;
      const dx = px - lx, dy = py - ly, d2 = (dx * dx + dy * dy) / (u * u * 49);
      const f = Math.exp(-d2 * 1.1);
      lift = f * u * 0.34;
      const dl = Math.hypot(dx, dy) || 1;
      pull.x = (dx / dl) * f * u * 0.10; pull.y = (dy / dl) * f * u * 0.10;
      dirx = dx / dl; diry = dy / dl;
    }
    // wave cascade
    let wv = 0;
    if (k.waveAt > 0) {
      const wph = (now - k.waveAt) / 620;
      if (wph >= 0 && wph < 1) wv = Math.sin(wph * Math.PI) * u * 0.95 * (1 - Math.abs(k.col / 15 - 0.5) * 0.6);
    }
    const press = k.press * travel;
    const baseZ = jz;
    const topZ = capH - press + lift + wv + jz;
    const kx = k.x + jx + pull.x, ky = k.y + jy + pull.y;

    // 8 corners
    const c: P[][] = [];
    for (const z of [topZ, baseZ]) {
      const row: P[] = [];
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        // magnet tilt: near edge dips toward the pointer
        const tilt = lift * 0.22 * (sx * dirx + sy * diry);
        row.push(proj(kx + sx * hw, ky + sy * hd, z + (z === topZ ? tilt : 0)));
      }
      c.push(row);
    }
    const top = c[0], bot = c[1];

    // side walls (draw only camera-facing, winding test)
    const wallBase = k.brass ? [96, 72, 32] : [24, 20, 15];
    const faceLight = 0.55 + 0.45 * Math.sin(pitch);
    const sideLight = 0.5 + 0.5 * Math.sin(yaw);
    const walls: [P, P, P, P, number][] = [
      [bot[3], bot[0], top[0], top[3], faceLight], // front
      [bot[0], bot[1], top[1], top[0], sideLight], // left
      [bot[1], bot[2], top[2], top[1], 1 - sideLight], // right
    ];
    for (const [a, b, c2, d, li] of walls) {
      if (area(a, b, c2) <= 0.5) continue;
      const sh = 0.24 + 0.4 * li;
      ctx.fillStyle = `rgb(${wallBase[0] * sh | 0},${wallBase[1] * sh | 0},${wallBase[2] * sh | 0})`;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c2.x, c2.y); ctx.lineTo(d.x, d.y); ctx.closePath(); ctx.fill();
    }
    // top face: affine-mapped pre-rendered sprite (baked gradient + bevel)
    if (k.sprite && k.legend) {
      const w = k.sprite.width, h = k.sprite.height; // supersampled px
      const sw = k.u * u - gap, sh = u - gap; // logical units
      ctx.save();
      ctx.transform(
        (top[1].x - top[0].x) / sw, (top[1].y - top[0].y) / sw,
        (top[3].x - top[0].x) / sh, (top[3].y - top[0].y) / sh,
        top[0].x, top[0].y
      );
      if (s < 1) ctx.globalAlpha = s;
      ctx.drawImage(k.sprite, 0, 0, sw, sh);
      // LED legend: additive amber, breathing; pressed/hovered keys run hot
      const hot = k.press > 0.25 || hoverKey === k ? 1 : 0;
      const la = (0.38 + breath * 0.4 + hot * 0.5) * s;
      if (la > 0.02) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.min(1, la);
        ctx.drawImage(k.legend, 0, 0, sw, sh);
      }
      ctx.restore();
    }
    return { top, bot, lift };
  }

  // The real frame:
  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    fCount++; fSum += dt; if (fSum > 0.5) { fps = fCount / fSum; fCount = 0; fSum = 0; fpsEl(); }
    if (!running) return;

    // camera lerp + idle micro-motion
    const tt = now * 0.001;
    yaw += ((tYaw + Math.sin(tt * 0.7) * 0.012) - yaw) * 0.055;
    pitch += ((tPitch + Math.sin(tt * 0.5 + 1.3) * 0.008 + scrollPitch) - pitch) * 0.055;
    const breath = 0.5 + 0.5 * Math.sin(tt * 1.9);

    ctx.drawImage(desk!, 0, 0, W, H);

    // ELEVATION (b): the desk lamp — pre-baked pool sprite, lerped to the
    // pointer. Per-frame cost: one blit.
    lampX += ((pmx >= 0 ? pmx : W * 0.34) - lampX) * 0.045;
    lampY += ((pmy >= 0 ? pmy : -H * 0.1) - lampY) * 0.045;
    ctx.drawImage(lampCv, lampX - 380, lampY - 380, 760, 760);

    // brass underglow pooling on the desk: one sprite blit, breathing alpha
    ctx.globalAlpha = 0.34 + breath * 0.2;
    ctx.drawImage(glowCv, cx - boardW * 0.42, cy0 - boardW * 0.24, boardW * 0.84, boardW * 0.84);
    ctx.globalAlpha = 1;

    // case plate cuboid
    drawCase();

    // keys sorted back-to-front (rotated depth: larger = farther = drawn first)
    const syw = Math.sin(yaw), cyw = Math.cos(yaw);
    const order = sortBuf;
    order.length = 0;
    for (const k of keys) order.push(k);
    order.sort((a, b) => (b.x * syw + b.y * cyw) - (a.x * syw + a.y * cyw));
    for (const k of order) {
      // seat spring
      if (k.seat < 1) {
        k.seatVel += (1 - k.seat) * 460 * dt; k.seatVel *= 0.84; k.seat += k.seatVel * dt;
        if (k.seat > 0.995 && k.seatVel < 0.4) { k.seat = 1; if (!started && keys.every(q => q.seat >= 1)) { started = true; setTimeout(() => typer.start(), 180); } }
      }
      // press spring (underdamped: overshoot + settle)
      const tg = k.target;
      k.vel += (tg - k.press) * 900 * dt; k.vel *= Math.exp(-14 * dt); k.press += k.vel * dt;
      if (k.target === 1 && now > k.pressUntil) k.target = 0;

      const res = paintKey(k, breath, now);
      k.q = res.top;
    }

    ctx.drawImage(vign!, 0, 0, W, H);
    // film grain: one blit; jitter stepped at ~10fps
    if (now - lastGrain > 100) { lastGrain = now; grainOx = -Math.random() * 160; grainOy = -Math.random() * 160; }
    ctx.globalAlpha = 0.05;
    ctx.drawImage(grainLayer, grainOx, grainOy);
    ctx.globalAlpha = 1;

    requestAnimationFrame(frame);
  }

  function drawCase() {
    const hw = UNITS * u / 2 + casePad, hd = ROWS.length * u / 2 + casePad, ch = u * 0.5;
    const topZ = capH * 0.4;
    const top = [proj(-hw, -hd, topZ), proj(hw, -hd, topZ), proj(hw, hd, topZ), proj(-hw, hd, topZ)];
    const bot = [proj(-hw, -hd, -ch), proj(hw, -hd, -ch), proj(hw, hd, -ch), proj(-hw, hd, -ch)];
    const walls: [P, P, P, P, number][] = [
      [bot[3], bot[0], top[0], top[3], 0.55 + 0.45 * Math.sin(pitch)],
      [bot[0], bot[1], top[1], top[0], 0.5 + 0.5 * Math.sin(yaw)],
      [bot[1], bot[2], top[2], top[1], 0.5 - 0.5 * Math.sin(yaw)],
    ];
    for (const [a, b, c, d, li] of walls) {
      if (area(a, b, c) <= 0.5) continue;
      const sh = 0.22 + 0.3 * li;
      ctx.fillStyle = `rgb(${30 * sh * 2.2 | 0},${25 * sh * 2.2 | 0},${19 * sh * 2.2 | 0})`;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.closePath(); ctx.fill();
    }
    // anodized top plate
    const g = ctx.createLinearGradient(top[3].x, top[3].y, top[2].x, top[2].y);
    g.addColorStop(0, '#2b241b'); g.addColorStop(0.5, '#211b13'); g.addColorStop(1, '#171208');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(top[0].x, top[0].y); ctx.lineTo(top[1].x, top[1].y); ctx.lineTo(top[2].x, top[2].y); ctx.lineTo(top[3].x, top[3].y); ctx.closePath(); ctx.fill();
    // brass weight badge, front edge
    const bmid = proj(0, hd, -ch * 0.4);
    ctx.fillStyle = '#7d5c22';
    ctx.fillRect(bmid.x - u * 1.1, bmid.y - u * 0.1, u * 2.2, Math.max(2, u * 0.16));
  }

  build(); layout();

  // ---------- interactive: hit-test on projected quads ----------
  function hitTest(x: number, y: number): Key | null {
    for (const k of keys) {
      if (!k.href && !k.action) continue;
      const q = k.q;
      if (q[0].x === 0 && q[0].y === 0) continue;
      let inside = true;
      for (let i = 0; i < 4; i++) {
        const a = q[i], b = q[(i + 1) % 4];
        if ((b.x - a.x) * (y - a.y) - (b.y - a.y) * (x - a.x) < 0) { inside = false; break; }
      }
      if (inside) return k;
    }
    return null;
  }
  wrap.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pmx = e.clientX - r.left; pmy = e.clientY - r.top;
    mx = pmx / W; my = pmy / H;
    tYaw = -0.16 + (mx - 0.5) * 0.75;
    tPitch = 0.44 + (my - 0.5) * 0.3;
    hoverKey = hitTest(pmx, pmy);
    canvas.style.cursor = hoverKey ? 'pointer' : 'default';
  });
  wrap.addEventListener('pointerleave', () => { pmx = -1; pmy = -1; hoverKey = null; });
  wrap.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    const k = hitTest(e.clientX - r.left, e.clientY - r.top);
    if (!k) return;
    press(k, 200);
    if (k.action === 'wave') { wave(); return; }
    if (k.href) {
      if (k.href.startsWith('#')) document.querySelector(k.href)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      else location.href = k.href;
    }
  });

  function press(k: Key, ms = 110) { k.target = 1; k.pressUntil = performance.now() + ms; }

  // ---------- signature: keys change direction ----------
  let lastWave = 0;
  function wave() {
    const now = performance.now();
    if (now - lastWave < 1200) return; lastWave = now;
    for (const k of keys) k.waveAt = now + k.col * 26 + k.row * 34;
    tYaw = (Math.random() * 2 - 1) * 0.42 - 0.08;
    tPitch = 0.36 + Math.random() * 0.2;
    setTimeout(() => { for (const k of keys) k.waveAt = -1; }, 1800);
  }

  // ---------- the board types his real record ----------
  const phrases: string[] = [
    SITE.claimParts[0],
    ...MERGED.map(m => `merged · ${m.repo}#${m.pr} — ${m.title}`),
    ...REVIEW.slice(0, 3).map(rv => `in review · ${rv.repo}#${rv.pr} — ${rv.title}`),
    SITE.claimParts[1],
    SITE.availability,
  ];
  const typer = {
    pi: 0, ci: 0, nextAt: 0, line: '',
    start() { this.nextAt = performance.now() + 120; this.tick(); },
    tick() {
      if (reduced) return;
      const now = performance.now();
      if (now >= this.nextAt) {
        const ph = phrases[this.pi];
        if (this.ci < ph.length) {
          const ch = ph[this.ci];
          const key = byChar.get(ch.toLowerCase());
          if (key) press(key, 70 + Math.random() * 60);
          this.line += ch;
          if (tape) tape.textContent = this.line + '▌';
          let d = 42 + Math.random() * 88;
          if (ch === ' ') d += 26;
          if (Math.random() < 0.05) d += 220 + Math.random() * 380; // human stutter
          this.ci++; this.nextAt = now + d;
        } else {
          this.pi = (this.pi + 1) % phrases.length; this.ci = 0; this.line = '';
          wave(); // the board reorients between takes
          this.nextAt = now + 2600;
        }
      }
      setTimeout(() => this.tick(), 30);
    },
  };

  // ---------- boot ----------
  if (reduced) {
    // static, fully readable board: seated keys, neutral angle, no loop
    tYaw = -0.12; tPitch = 0.5; yaw = tYaw; pitch = tPitch; scrollPitch = 0;
    ctx.drawImage(desk!, 0, 0, W, H); drawCase();
    const order = keys.slice().sort((a, b) => b.y - a.y);
    for (const k of order) { k.press = 0; paintKey(k, 0.7, 0); }
    ctx.drawImage(vign!, 0, 0, W, H);
    if (tape) tape.textContent = SITE.claim;
  } else {
    requestAnimationFrame((n) => { t0 = n; last = n; frame(n); });
    typer.start();
  }

  addEventListener('resize', debounce(layout, 200));
  new IntersectionObserver((en) => {
    const vis = en[0].isIntersecting;
    if (reduced) return;
    if (!vis && running) { running = false; }
    else if (vis && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
  }, { threshold: 0.05 }).observe(canvas);
  addEventListener('scroll', () => { scrollPitch = Math.min(0.22, scrollY * 0.00035); }, { passive: true });

  // entering the ledger: the board cascades — the wave travels with you
  const ledgerEl = document.getElementById('ledger');
  if (ledgerEl && !reduced) {
    let wasIn = false;
    new IntersectionObserver((en) => {
      const v = en[0].isIntersecting;
      if (v && !wasIn) wave();
      wasIn = v;
    }, { threshold: 0.25 }).observe(ledgerEl);
  }

  function fpsEl() {
    const el = document.querySelector('[data-fps]');
    if (el) el.textContent = `${Math.round(fps)} fps, measured here`;
  }
  function debounce<F extends (...a: any[]) => void>(f: F, ms: number) {
    let id: any; return (...a: any[]) => { clearTimeout(id); id = setTimeout(() => f(...a), ms); };
  }
}
