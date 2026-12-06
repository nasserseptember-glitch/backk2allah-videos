'use strict';
// Week 2026-12-07 scenes: cinema, barbershop, elevator, scooter, waterfall, harbor, wedding
let T8 = null;
const T8C = {};
function ensureT8() {
  ensureT7(); if (T8) return; T8 = {};
  // calm film panorama (dawn over sea + mountains), panned slowly on the cinema screen
  T8.movie = texFromCanvas(mkCanvas(1024, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a2a5a'); gr.addColorStop(0.45, '#6a5a9a'); gr.addColorStop(0.62, '#f0a070'); gr.addColorStop(0.66, '#ffd8a0'); gr.addColorStop(0.67, '#3a4a6a'); gr.addColorStop(1, '#1a2238'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,240,200,0.9)'; g.beginPath(); g.arc(620, 168, 26, 0, PI * 2); g.fill();
    const ridge = (y0, amp, col, seed, f) => { const r = rnd(seed); g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, y0 - Math.abs(Math.sin(x * f + seed)) * amp - r() * 6); g.lineTo(w, h); g.fill(); };
    ridge(170, 70, '#3a3060', 3, 0.006); ridge(172, 40, '#262448', 7, 0.011);
    g.fillStyle = 'rgba(255,220,160,0.5)'; for (let i = 0; i < 30; i++) g.fillRect(560 + Math.sin(i * 7) * 50, 176 + i * 2.6, 120 - i * 3, 1.5);
    const r = rnd(5); g.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 60; i++) g.fillRect(r() * w, r() * 70, 1.5, 1.5);
    g.fillStyle = 'rgba(30,20,40,0.85)'; for (let i = 0; i < 7; i++) { const x = 200 + i * 23, y = 60 + Math.sin(i) * 8; g.fillRect(x, y, 7, 1.5); g.fillRect(x + 3, y - 2, 1.5, 3); }
  }), true);
  T8.credits = texFromCanvas(mkCanvas(256, 512, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const r = rnd(3); g.fillStyle = '#e8e8e8';
    for (let y = 10; y < h; y += 22) { const a = 30 + r() * 50, b = 30 + r() * 60; g.fillRect(w / 2 - 8 - a, y, a, 5); g.fillRect(w / 2 + 8, y, b, 5); }
  }), true);
  T8.exit = texFromCanvas(mkCanvas(128, 64, (g, w, h) => {
    g.fillStyle = '#10a050'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4fff4'; g.fillRect(14, 12, 30, 40); g.fillStyle = '#10a050'; g.fillRect(18, 16, 22, 36);
    g.fillStyle = '#f4fff4'; g.beginPath(); g.arc(64, 16, 6, 0, 7); g.fill(); g.fillRect(60, 22, 7, 16); g.fillRect(52, 26, 22, 4); g.fillRect(56, 36, 5, 16); g.fillRect(66, 36, 5, 14);
    g.beginPath(); g.moveTo(84, 32); g.lineTo(106, 32); g.lineTo(106, 24); g.lineTo(118, 34); g.lineTo(106, 44); g.lineTo(106, 36); g.lineTo(84, 36); g.fill();
  }));
  T8.pop = texFromCanvas(mkCanvas(128, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f4f0e8' : '#d8262a'; g.fillRect(i * 16, 0, 16, h); } g.fillStyle = '#f4f0e8'; g.fillRect(0, 0, w, 6); }), true);
  T8.pole = texFromCanvas(mkCanvas(64, 128, (g, w, h) => {
    g.fillStyle = '#f6f6f6'; g.fillRect(0, 0, w, h);
    for (let i = -4; i < 8; i++) { g.fillStyle = i % 2 ? '#d02a2a' : '#2a4ad0'; g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32 + 64); g.lineTo(w, i * 32 + 80); g.lineTo(0, i * 32 + 16); g.fill(); }
  }), true);
  T8.checker = texFromCanvas(mkCanvas(128, 128, (g, w, h) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = (i + j) % 2 ? '#1c1c20' : '#ecebe6'; g.fillRect(i * 32, j * 32, 32, 32); } noiseFillOver(g, w, h, 0.05, 4); }), true);
  T8.mirror = texFromCanvas(mkCanvas(128, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#c8d4dc'); gr.addColorStop(0.5, '#8a9aa8'); gr.addColorStop(1, '#b0bcc6'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.moveTo(20, 0); g.lineTo(46, 0); g.lineTo(6, h); g.lineTo(-20, h); g.fill(); g.beginPath(); g.moveTo(70, 0); g.lineTo(80, 0); g.lineTo(40, h); g.lineTo(30, h); g.fill();
    g.fillStyle = 'rgba(60,70,80,0.35)'; g.fillRect(0, h * 0.62, w, h * 0.38);
  }));
  T8.poster = texFromCanvas(mkCanvas(128, 176, (g, w, h) => {
    g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a1e'; g.fillRect(8, 8, w - 16, 22);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const x = 34 + i * 60, y = 72 + j * 62; g.fillStyle = '#c8b8a0'; g.beginPath(); g.arc(x, y + 6, 20, 0, 7); g.fill(); g.fillStyle = ['#2a1e18', '#1a1410', '#3a2a20', '#0e0c0a'][i + j * 2]; g.beginPath(); g.ellipse(x, y - 6 + j * 2, 22 - i * 4, 12 + j * 4, 0, PI, 0); g.fill(); g.fillStyle = '#5a5a60'; g.fillRect(x - 18, y + 26, 36, 6); }
  }));
  // phone map for the delivery rider
  T8.map = texFromCanvas(mkCanvas(128, 256, (g, w, h) => {
    g.fillStyle = '#1a1e26'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a404c'; g.lineWidth = 6;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-10, 40 + i * 44); g.lineTo(w + 10, 20 + i * 44); g.stroke(); g.beginPath(); g.moveTo(10 + i * 26, 30); g.lineTo(20 + i * 26, h); g.stroke(); }
    g.fillStyle = '#26402e'; g.fillRect(70, 120, 40, 34);
    g.strokeStyle = '#3a9aff'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(64, 220); g.lineTo(62, 150); g.lineTo(98, 144); g.lineTo(96, 76); g.stroke();
    g.fillStyle = '#ff4a3a'; g.beginPath(); g.arc(96, 70, 9, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(64, 220, 7, 0, 7); g.fill();
    g.fillStyle = 'rgba(10,12,16,0.9)'; g.fillRect(0, 0, w, 34); txt(g, '14 / 20', 10, 18, 18, '#ffffff', 'left', 600); txt(g, '21:47', w - 8, 18, 15, '#9aa0ac', 'right', 600);
    g.fillStyle = 'rgba(10,12,16,0.9)'; g.fillRect(0, h - 30, w, 30); txt(g, '4 min', w / 2, h - 15, 18, '#5aff9a', 'center', 600);
  }));
  T8.neon = texFromCanvas(mkCanvas(256, 320, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    const s = [['PIZZA', '#ff4a3a'], ['TACOS', '#ffb02a'], ['24/7', '#3ad0ff'], ['KEBAB', '#ff3ad0'], ['PHONE', '#5aff7a']];
    s.forEach(([tx, c], i) => { g.shadowColor = c; g.shadowBlur = 14; txt(g, tx, w / 2, i * 64 + 32, 46, c, 'center', 700); g.shadowBlur = 0; });
  }));
  T8.rock = texFromCanvas(mkCanvas(128, 128, (g, w, h) => { noiseFill(g, w, h, '#7a7a74', 0.35, 31, 3); g.fillStyle = 'rgba(70,110,50,0.35)'; const r = rnd(2); for (let i = 0; i < 40; i++) g.fillRect(r() * w, r() * h * 0.5, 10 + r() * 20, 4 + r() * 6); }), true);
  T8.fall = texFromCanvas(mkCanvas(64, 256, (g, w, h) => {
    g.fillStyle = '#b8dde8'; g.fillRect(0, 0, w, h); const r = rnd(9);
    for (let i = 0; i < 140; i++) { const x = r() * w, y = r() * h; g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.8)' : 'rgba(120,170,190,0.5)'; g.fillRect(x, y, 1 + r() * 3, 20 + r() * 60); }
  }), true);
  T8.panel = texFromCanvas(mkCanvas(96, 192, (g, w, h) => {
    g.fillStyle = '#9aa0a8'; g.fillRect(0, 0, w, h); g.fillStyle = '#0a0a0c'; g.fillRect(10, 10, w - 20, 44);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 3; i++) { const x = 20 + i * 28, y = 76 + j * 18; g.fillStyle = '#3a3c42'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.fillStyle = j === 0 && i === 2 ? '#ffc04a' : '#d8dce0'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
  }));
  T8.rec = texFromCanvas(mkCanvas(128, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a2a28'); gr.addColorStop(0.5, '#8a5a48'); gr.addColorStop(1, '#4a3430'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const r = rnd(4); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(255,${200 + r() * 55 | 0},${140 + r() * 80 | 0},0.5)`; g.beginPath(); g.arc(r() * w, r() * h * 0.5, 3 + r() * 6, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(255,240,240,0.9)'; g.lineWidth = 10; g.beginPath(); g.arc(64, 170, 46, PI, 0); g.stroke();
    g.fillStyle = '#f4f0ec'; g.fillRect(42, 160, 18, 40); g.fillStyle = '#2a2a34'; g.fillRect(68, 160, 18, 40);
    g.fillStyle = '#ff2a2a'; g.beginPath(); g.arc(18, 18, 6, 0, 7); g.fill(); txt(g, '00:47', 30, 19, 15, '#ffffff', 'left', 600);
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 2; g.strokeRect(36, 96, 56, 56); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(64, 236, 10, 0, 7); g.fill(); g.fillStyle = '#ff2a2a'; g.beginPath(); g.arc(64, 236, 6, 0, 7); g.fill();
  }));
  T8.drape = texFromCanvas(mkCanvas(128, 128, (g, w, h) => { for (let x = 0; x < w; x++) { const v = 222 + Math.sin(x * 0.35) * 22 | 0; g.fillStyle = `rgb(${v},${v - 6},${v - 10})`; g.fillRect(x, 0, 1, h); } }), true);
}
function t8Floor(n) { return String(Math.max(0, Math.round(n))).padStart(2, '0'); }

// ---------- CINEMA (dark hall, big screen, projector beam, popcorn) ----------
function sceneCinema(t, dur, o) {
  ensureT8(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1);
  const lu = (o.lights != null && o.lights !== false) ? sstep(o.lights, o.lights + 0.08, k) : 0;
  const SZ = -13.4, SY = 3.7;
  // hall
  objs.push(B([0, -0.05, -5], [14, 0.1, 22], C('#3a1a20'), { tex: T2.carpet, uvr: [0, 0, 6, 10] }));
  objs.push(B([0, 7.05, -5], [14, 0.1, 22], C('#18141a')));
  for (const sx of [-1, 1]) {
    objs.push(B([sx * 7, 3.5, -5], [0.1, 7, 22], C('#2a1c22'), { tex: T.fabric, uvr: [0, 0, 6, 3] }));
    for (let z = -11; z < 5; z += 2.2) objs.push(B([sx * 6.92, 3.2, z], [0.06, 4.6, 1.8], C('#3a2228'), { tex: T.fabric }));
    for (let z = -10; z < 5; z += 4.4) { objs.push(B([sx * 6.9, 4.9, z], [0.08, 0.4, 0.3], C('#ffc890', 1.2 + 3 * lu), { mode: 1 })); objs.push(O('plane', [sx * 6.85, 5.0, z], [0, sx * -PI / 2, 0], [1.4, 1.6, 1], C('#ffb070', 0.18 + 0.4 * lu), { additive: true, mode: 3, tex: T.glow, noShadow: true })); }
  }
  objs.push(B([0, 3.5, SZ - 0.3], [14, 7, 0.1], C('#100c10')));
  // screen + curtains
  const ch = Math.floor(t / 5.5); const tints = [[1, 1, 1], [1.05, 0.92, 0.85], [0.85, 0.95, 1.1], [1.1, 0.9, 1], [0.95, 1.05, 0.95]];
  const tint = tints[(rnd(ch + 3)() * 5) | 0]; const flick = 0.92 + 0.08 * Math.sin(t * 9.1) * Math.sin(t * 3.3);
  const scrB = lerp(1.25, 0.6, lu) * flick;
  objs.push(B([0, SY, SZ - 0.12], [11.6, 5.2, 0.1], C('#050505')));
  objs.push(O('plane', [0, SY, SZ], [0, 0, 0], [11, 4.7, 1], scl(tint, scrB), lu > 0.5 ? { mode: 1, tex: T8.credits, uvr: [0, -t * 0.05, 1, 0.6], noShadow: true } : { mode: 1, tex: T8.movie, uvr: [mod(t * 0.006, 1) * 0.5, 0, 0.5, 1], noShadow: true }));
  for (const sx of [-1, 1]) objs.push(B([sx * 6.3, 3.5, SZ + 0.1], [1.2, 6.8, 0.3], C('#6a1a22'), { tex: T.fabric, uvr: [0, 0, 3, 1] }));
  objs.push(B([0, 6.6, SZ + 0.1], [13.6, 0.9, 0.3], C('#6a1a22'), { tex: T.fabric, uvr: [0, 0, 6, 1] }));
  objs.push(B([0, 0.6, SZ + 0.6], [12, 1.2, 1.0], C('#1a1214')));
  objs.push(O('plane', [-6.94, 2.9, -11.5], [0, PI / 2, 0], [0.5, 0.25, 1], [1.6, 1.6, 1.6], { mode: 1, tex: T8.exit, noShadow: true }));
  objs.push(O('plane', [-6.85, 2.9, -11.5], [0, PI / 2, 0], [1.2, 0.8, 1], C('#20ff70', 0.15), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // stepped rows of seats, silhouettes
  const r = rnd(41); const rowZ = (i) => -6.2 + i * 1.15, rowY = (i) => i * 0.28;
  for (let i = 0; i < 8; i++) {
    const z = rowZ(i), fy = rowY(i);
    if (i > 0) objs.push(B([0, fy / 2, z], [13.8, fy, 1.15], C('#2a1418'), { tex: T2.carpet }));
    objs.push(B([5.95, fy + 0.02, z], [0.9, 0.04, 1.1], C('#3a2a2a')), B([5.6, fy + 0.04, z + 0.5], [0.05, 0.03, 0.05], C('#ff9a4a', 3), { mode: 1 }), B([-5.6, fy + 0.04, z + 0.5], [0.05, 0.03, 0.05], C('#ff9a4a', 3), { mode: 1 }));
    for (let s = 0; s < 17; s++) {
      const x = -4.96 + s * 0.62;
      objs.push(B([x, fy + 0.45, z], [0.54, 0.12, 0.5], C('#8a1a24'), { tex: T.fabric }), B([x, fy + 0.78, z + 0.3], [0.54, 0.72, 0.12], C('#7a1620'), { tex: T.fabric }), B([x + 0.31, fy + 0.62, z + 0.05], [0.06, 0.1, 0.5], C('#141010')));
      if (i < 7 && !(i === 6 && s === 8) && r() < 0.55) {
        const hx = x + (r() - 0.5) * 0.06, lean = Math.sin(t * 0.3 + s + i) * 0.02;
        objs.push(B([hx, fy + 0.86, z + 0.18], [0.44, 0.42, 0.24], C('#141014')), O('sph', [hx + lean, fy + 1.22, z + 0.16], [0, 0, 0], [0.21, 0.25, 0.23], C(r() < 0.35 ? '#2a2a3a' : '#0c0a0a')));
      }
    }
  }
  // projector window + beam with dust
  const PJ = [0.3, 6.0, 5.4], SC = [0, SY, SZ];
  objs.push(B([0.3, 6.0, 5.95], [0.6, 0.4, 0.1], C('#fff4e0', 6), { mode: 1 }));
  for (let j = 0; j < 9; j++) {
    const u = (j + 0.5) / 9, p = lerp3(PJ, SC, u), wd = lerp(0.4, 5.2, u), ht = lerp(0.3, 2.6, u);
    objs.push(O('plane', p, [0, 0, 0], [wd * 1.3, ht * 1.3, 1], scl(tint, 0.05 * (1 - lu)), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  }
  for (let i = 0; i < 70; i++) { const u = mod(r() + t * 0.004 * (1 + r()), 1); const p = lerp3(PJ, SC, u); const spread = lerp(0.15, 2.2, u); objs.push(O('box', [p[0] + (r() - 0.5) * spread + Math.sin(t * 0.5 + i) * 0.05, p[1] + (r() - 0.5) * spread * 0.5, p[2]], [0, 0, 0], [0.018, 0.018, 0.018], scl(tint, 3.5 * (1 - lu)), { mode: 1, noShadow: true })); }
  // camera in row 6, popcorn on the left, optional phone on the right
  const CR = 7, cy = rowY(CR) + 1.18;
  const cam = { pos: [0, cy + Math.sin(t * 0.35) * 0.004, rowZ(CR) + 0.12], target: [0, SY - 0.9, SZ], up: [0, 1, 0], fov: 60, far: 80 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (o.popcorn !== false) {
    const PB = M4.mul(CW, M4.trs([-0.17, -0.27, -0.5], [0.35, 0, 0]));
    objs.push(G(PB, M4.trs([0, 0, 0], [0, 0, 0], [0.17, 0.2, 0.17], ), 'cyl', [0.9, 0.9, 0.9], { tex: T8.pop, uvr: [0, 0, 2, 1] }));
    const rp = rnd(5); for (let i = 0; i < 22; i++) { const a = rp() * PI * 2, rr = rp() * 0.07; objs.push(G(PB, M4.trs([Math.cos(a) * rr, 0.1 + rp() * 0.04, Math.sin(a) * rr], [rp(), rp(), 0], [0.035, 0.03, 0.035]), 'sph', C('#ffe8a0'))); }
    objs.push(...povArm(CW, [-0.34, -0.7, 0.05], [-0.1, -0.3, -0.45], POV_SLEEVE(), POV_SKIN(), [0.3, 0.6, 0]));
  }
  const ph = o.phone === true;
  if (ph) { objs.push(...phone(CW, [0.1, -0.24, -0.42], [-0.35, -0.12, 0.05], scrNotifK(o.clock || '21:47'), null, 1.2)); objs.push(...povArm(CW, [0.3, -0.7, 0.05], [0.1, -0.31, -0.42], POV_SLEEVE(), POV_SKIN(), [0.4, -0.3, 0])); }
  const scrC = scl(tint, scrB);
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C('#3a2a40', 0.22 + 0.5 * lu), gnd: C('#1a1014', 0.1 + 0.2 * lu) },
    pls: [{ p: [0, SY, SZ + 2], c: scl(scrC, 1.6), r: 17 }, { p: [0, 3.6, -3], c: scl(scrC, 0.6), r: 12 }, { p: [0, 6.5, -3], c: C('#ffc890', 2.2 * lu), r: 16 }, { p: [-6.5, 2.9, -11.5], c: C('#20ff70', 0.25), r: 2.5 }, { p: [0, cy + 0.2, rowZ(CR) - 0.6], c: ph ? C('#bcd0ff', 0.5) : scl(scrC, 0.35), r: 2.2 }],
    fog: { col: [0, 0, 0], d: 0 }, clear: [0, 0, 0],
    post: { exposure: 1.2, bloom: 0.85, th: 0.85, vig: 0.6, warm: 0.05, sat: 1.05, fade: fadeIO(t, dur) },
  };
}

// ---------- BARBERSHOP (mirrors, barber pole, waiting bench) ----------
function sceneBarber(t, dur, o) {
  ensureT8(); o = o || {}; const objs = []; const eve = o.time === 'evening';
  const wallC = C('#2e4a44');
  objs.push(B([0, -0.05, -2.75], [6, 0.1, 7.5], [1, 1, 1], { tex: T8.checker, uvr: [0, 0, 6, 7.5] }));
  objs.push(B([0, 3.05, -2.75], [6, 0.1, 7.5], C('#e8e4dc')));
  objs.push(B([-3, 1.5, -2.75], [0.1, 3, 7.5], wallC, { tex: T.plaster }), B([3, 1.5, -2.75], [0.1, 3, 7.5], C('#e8e2d6'), { tex: T.plaster }), B([0, 1.5, 1], [6, 3, 0.1], wallC));
  objs.push(B([-3 + 0.06, 0.6, -2.75], [0.02, 1.2, 7.5], C('#4a2a1e'), { tex: T.wood }));
  // front: shop window + door with the street outside
  const FZ = -6.5;
  objs.push(B([-2.4, 1.5, FZ], [1.2, 3, 0.12], wallC), B([2.4, 1.5, FZ], [1.2, 3, 0.12], wallC), B([0, 2.8, FZ], [3.6, 0.4, 0.12], wallC), B([0, 0.2, FZ], [3.6, 0.4, 0.12], wallC));
  objs.push(O('plane', [0, 1.5, FZ - 0.4], [0, 0, 0], [4.4, 2.6, 1], eve ? [0.8, 0.8, 0.85] : [1.15, 1.15, 1.15], { mode: 1, tex: eve ? T6.winNight : T6.winDay, noShadow: true }));
  objs.push(B([0.6, 1.4, FZ + 0.02], [0.06, 2.4, 0.08], C('#1a1a1e')), B([-0.3, 1.4, FZ + 0.02], [0.06, 2.4, 0.08], C('#1a1a1e')));
  // passers-by outside
  for (let i = 0; i < 2; i++) { const x = -2.6 + mod(t * 0.9 + i * 3.2, 6.4) * (i ? 1 : -1) + (i ? 0 : 6.4); objs.push(...person(M4.trs([x - (i ? 0 : 3.2), 0, FZ - 1.6], [0, i ? PI / 2 : -PI / 2, 0]), { skin: '#b07a52', shirt: ['#3a4a6a', '#8a4a3a'][i], pants: '#2a2a30', walk: 1, phase: t * 4 + i * 2, face: 'flat', hijab: i ? null : '#5a3a4a' })); }
  // barber pole (rotating stripes) next to the window
  objs.push(O('cyl', [-1.62, 1.75, FZ + 0.25], [0, 0, 0], [0.16, 0.9, 0.16], [1.2, 1.2, 1.2], { mode: 1, tex: T8.pole, uvr: [0, -t * 0.35, 1, 1.5] }));
  for (const y of [1.28, 2.22]) objs.push(O('cyl', [-1.62, y, FZ + 0.25], [0, 0, 0], [0.2, 0.06, 0.2], C('#c8c8cc')));
  objs.push(O('plane', [-1.62, 1.75, FZ + 0.45], [0, 0, 0], [0.9, 1.6, 1], C('#ff8080', 0.12), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // mirrors, counter, bottles on the right wall; chairs with clients and barbers
  const chairs = [-1.6, -3.4, -5.1]; const busy = o.busy !== false;
  for (let i = 0; i < 3; i++) {
    const z = chairs[i];
    objs.push(O('plane', [2.9, 1.75, z], [0, -PI / 2, 0], [1.3, 1.2, 1], [1, 1, 1], { tex: T8.mirror, em: C('#6a7a88', 0.35) }), B([2.95, 1.75, z], [0.04, 1.32, 1.42], C('#c8a060')));
    objs.push(B([2.7, 0.9, z], [0.5, 0.06, 1.5], C('#f2f0ea')), B([2.75, 0.45, z], [0.4, 0.9, 1.45], C('#2a2a30')));
    for (let b = 0; b < 4; b++) objs.push(O('cyl', [2.75, 1.02, z - 0.5 + b * 0.18], [0, 0, 0], [0.06, 0.18 + (b % 2) * 0.06, 0.06], C(['#3a8ad0', '#e8e0c8', '#2aa060', '#d8a030'][b])));
    objs.push(B([2.68, 0.96, z + 0.5], [0.08, 0.05, 0.2], C('#1a1a1a')));
    // chair
    objs.push(O('cyl', [1.8, 0.2, z], [0, 0, 0], [0.5, 0.06, 0.5], C('#9a9aa0')), O('cyl', [1.8, 0.35, z], [0, 0, 0], [0.12, 0.3, 0.12], C('#9a9aa0')));
    objs.push(B([1.8, 0.58, z], [0.6, 0.14, 0.6], C('#7a1a1e')), B([1.5, 1.0, z], [0.12, 0.8, 0.58], C('#7a1a1e')), B([1.8, 0.75, z - 0.33], [0.5, 0.06, 0.08], C('#c8c8cc')), B([1.8, 0.75, z + 0.33], [0.5, 0.06, 0.08], C('#c8c8cc')), B([2.2, 0.2, z], [0.16, 0.06, 0.4], C('#9a9aa0')));
    if (busy && i < 2) {
      const base = M4.trs([1.75, 0.1, z], [0, PI / 2, 0]);
      objs.push(...person(base, { skin: ['#c68e62', '#8d5a3b'][i], shirt: '#f4f4f4', pants: '#3a3a44', sit: true, hair: '#1a1410', face: 'flat', headYaw: 0 }));
      objs.push(G(base, M4.trs([0, 0.95, 0.15], [0.15, 0, 0], [0.82, 0.75, 0.9]), 'box', C('#f2f2f4')));
      const snip = Math.sin(t * (6 + i)) * 0.15;
      objs.push(...person(M4.trs([1.75, 0, z + 0.75], [0, PI - 0.25, 0]), { skin: ['#a8714c', '#d8a07a'][i], shirt: ['#1a1a20', '#3a4a5a'][i], pants: '#1a1a20', armR: 1.5 + snip, armL: 1.2 - snip * 0.5, hair: '#151010', face: 'flat' }));
      const rr = rnd(9 + i); for (let p = 0; p < 10; p++) { const y = 1.55 - mod(t * 0.6 + rr(), 1) * 1.0; objs.push(B([1.82 + (rr() - 0.5) * 0.5, y, z + (rr() - 0.5) * 0.5], [0.02, 0.02, 0.02], C('#1a1410'))); }
    }
  }
  // left wall: bench (where we sit), posters, clock; TV in the corner
  objs.push(B([-2.65, 0.45, -1.2], [0.55, 0.08, 3.8], C('#5a3424'), { tex: T.wood }), B([-2.9, 0.75, -1.2], [0.08, 0.6, 3.8], C('#5a3424'), { tex: T.wood }));
  objs.push(...person(M4.trs([-2.55, 0, -2.4], [0, PI / 2, 0]), { skin: '#c68e62', shirt: '#6a7a5a', pants: '#2a2a30', sit: true, armL: 0.9, armR: 0.9, hair: '#2a1f1a', face: 'flat' }));
  objs.push(B([-2.0, 0.3, -2.0], [0.5, 0.04, 0.4], C('#3a3a40')));
  for (let i = 0; i < 2; i++) objs.push(O('plane', [-2.94, 1.95, -3.2 - i * 1.2], [0, PI / 2, 0], [0.7, 0.95, 1], [0.9, 0.9, 0.9], { tex: T8.poster }));
  objs.push(B([-2.5, 2.55, -5.9], [0.8, 0.5, 0.08], C('#111')), O('plane', [-2.5, 2.55, -5.85], [0, 0, 0], [0.74, 0.44, 1], [1.1, 1.1, 1.1], { mode: 1, tex: T5.tv, noShadow: true }));
  objs.push(O('cyl', [-2.94, 2.4, -0.4], [0, 0, PI / 2], [0.36, 0.03, 0.36], C('#f4f4f0')), O('box', [-2.92, 2.4, -0.4], [Math.PI * 2 * mod(t / 60, 1), 0, 0], [0.01, 0.13, 0.015], C('#111')));
  // ceiling panels
  for (const z of [-1.0, -3.2, -5.2]) for (const x of [-1.2, 1.4]) objs.push(B([x, 2.98, z], [1.0, 0.04, 0.5], C('#f8f8ff', 3), { mode: 1 }));
  const cam = { pos: [-2.35, 1.12 + Math.sin(t * 0.4) * 0.004, 0.25], target: [1.6, 1.4, -4.0], up: [0, 1, 0], fov: 62 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (o.hold === 'phone') { objs.push(...phone(CW, [0.03, -0.25, -0.42], [-0.45, 0, 0.05], scrNotifK(o.clock || '17:20'), null, 1.2), ...povArm(CW, [0.28, -0.7, 0.05], [0.04, -0.32, -0.42], POV_SLEEVE(), POV_SKIN(), [0.4, -0.3, 0])); }
  if (o.hold === 'tasbih') {
    const HP = [0.02, -0.3, -0.46]; objs.push(...povArm(CW, [0.26, -0.72, 0.05], HP, POV_SLEEVE(), POV_SKIN(), [0.5, -0.2, 0]));
    const step = Math.floor(t * 1.2);
    for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2 + step * 0.26; objs.push(G(CW, M4.trs([HP[0] + Math.cos(a) * 0.05, HP[1] - 0.05 + Math.sin(a) * 0.06, HP[2] + 0.01], [0, 0, 0], [0.012, 0.012, 0.012]), 'sph', C('#1a5a4a'))); }
  }
  return {
    objs, cam, sun: { dir: [0.2, -1, -0.5], col: C('#fff4e0', eve ? 0 : 0.6), on: !eve, center: [0, 0, -3], ext: 7 },
    hemi: { sky: C('#f0ece4', eve ? 0.55 : 0.7), gnd: C('#5a5048', 0.3) },
    pls: [{ p: [-1.2, 2.7, -1.0], c: C('#fff8f0', 0.9), r: 4.5 }, { p: [1.4, 2.7, -3.2], c: C('#fff8f0', 1.0), r: 4.5 }, { p: [0, 2.7, -5.2], c: C('#fff8f0', 0.8), r: 4.5 }, { p: [0, 1.5, -6], c: eve ? C('#ffb070', 0.3) : C('#e8f0ff', 0.9), r: 4 }, { p: [-1.62, 1.75, -6.1], c: C('#ff6060', 0.25), r: 1.5 }],
    fog: { col: [0, 0, 0], d: 0 }, clear: [0.6, 0.6, 0.6],
    post: { exposure: 1.0, bloom: 0.55, th: 1.0, vig: 0.45, warm: eve ? 0.2 : 0.08, sat: 1.05, fade: fadeIO(t, dur) },
  };
}

// ---------- GLASS ELEVATOR rising over the city ----------
let EL8 = null;
function sceneElevator(t, dur, o) {
  ensureT8(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1); const night = o.time === 'night';
  if (!EL8) {
    const r = rnd(83); EL8 = [];
    for (let x = -280; x <= 280; x += 26) for (let z = -40; z >= -620; z -= 26) {
      if (r() < 0.3) continue; const dx = x - 40, dz = z + 190; if (dx * dx + dz * dz < 40 * 40) continue;
      const cx = Math.abs(x) / 280, hgt = 10 + Math.pow(r(), 2.2) * 150 * (1 - cx * 0.6); EL8.push([x + (r() - 0.5) * 6, z + (r() - 0.5) * 6, 10 + r() * 6, 10 + r() * 6, hgt, (r() * 2) | 0, r()]);
    }
  }
  const fl = o.floors || [18, 52]; const f0 = o.down ? fl[1] : fl[0], f1 = o.down ? fl[0] : fl[1];
  const fNow = lerp(f0, f1, sstep(0.08, 0.92, k)); const yf = fNow * 3.6;
  // city ground + glowing street grid + moving car lights
  objs.push(B([0, -0.5, -400], [1400, 1, 1000], C(night ? '#0a0c14' : '#1a1a24')));
  for (let x = -273; x <= 280; x += 26) objs.push(B([x, 0.05, -330], [2.4, 0.1, 620], C('#ffb060', night ? 1.5 : 1.0), { mode: 1, noShadow: true }));
  for (let z = -27; z >= -620; z -= 26) objs.push(B([0, 0.05, z], [560, 0.1, 2.4], C('#ffb060', night ? 1.3 : 0.9), { mode: 1, noShadow: true }));
  for (let i = 0; i < 40; i++) { const rr = rnd(200 + i); const lane = Math.floor(rr() * 20) - 10; const along = mod(rr() * 600 + t * (8 + rr() * 6), 600); if (i % 2) objs.push(B([lane * 26 + 13, 0.3, -along - 20], [0.8, 0.4, 3], C(rr() < 0.5 ? '#ff3020' : '#fff4d8', 5), { mode: 1, noShadow: true })); else objs.push(B([along - 290, 0.3, -27 - (lane + 10) * 26], [3, 0.4, 0.8], C(rr() < 0.5 ? '#ff3020' : '#fff4d8', 5), { mode: 1, noShadow: true })); }
  // buildings (lit windows)
  for (const [x, z, w, d, h, kk, v] of EL8) {
    objs.push(B([x, h / 2, z], [w, h, d], C(kk ? '#d8d0d8' : '#c8d0e0', night ? 0.75 : 0.65), { mode: 1, tex: T2.nightFacade[kk], uvr: [0, 0, w / 9, h / 22] }));
    objs.push(B([x, h + 0.3, z], [w + 0.2, 0.6, d + 0.2], C('#14161c')));
    if (v < 0.12 && h > 70) objs.push(B([x, h + 3, z], [0.3, 6, 0.3], C('#333')), B([x, h + 6.2, z], [0.5, 0.5, 0.5], C('#ff2a2a', 4 * (0.5 + 0.5 * Math.sin(t * 3 + x))), { mode: 1 }));
  }
  // mosque in its square (green-lit minaret)
  const MX = 40, MZ = -190;
  objs.push(B([MX, 0.2, MZ], [60, 0.4, 60], C('#3a3a40')), B([MX, 8, MZ], [22, 16, 22], C('#e8e0d0', 0.5)), O('sph', [MX, 16, MZ], [0, 0, 0], [16, 13, 16], C('#3aa078', 0.6)), O('plane', [MX, 14, MZ + 12], [0, 0, 0], [40, 30, 1], C('#5aff9a', 0.12), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(O('cyl', [MX + 16, 22, MZ + 6], [0, 0, 0], [2.6, 44, 2.6], C('#e8e0d0', 0.55)), O('cyl', [MX + 16, 34, MZ + 6], [0, 0, 0], [3.6, 0.8, 3.6], C('#5aff9a', 5), { mode: 1 }), O('cone', [MX + 16, 46, MZ + 6], [0, 0, 0], [3, 5, 3], C('#3aa078', 0.6)), O('plane', [MX + 16, 34, MZ + 8], [0, 0, 0], [14, 10, 1], C('#5aff9a', 0.3), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // guide rails beside the cabin with floor markers sliding past
  for (const sx of [-1.25, 1.25]) objs.push(B([sx, yf + 1.5, -1.15], [0.18, 30, 0.18], C('#4a4e56')));
  const fb = Math.floor(yf / 3.6) * 3.6; for (let j = -3; j < 5; j++) for (const sx of [-1.25, 1.25]) objs.push(B([sx, fb + j * 3.6, -1.15], [0.34, 0.12, 0.3], C('#6a6e78')), B([sx * 1.04, fb + j * 3.6 + 0.2, -1.05], [0.06, 0.06, 0.06], C('#5ab0ff', 3), { mode: 1 }));
  // cabin
  const Cb = (p, s, c, e) => objs.push(B([p[0], yf + p[1], p[2]], s, c, e));
  Cb([0, -0.04, 0.2], [2.1, 0.08, 2.3], C('#2a2c30')); Cb([0, 2.55, 0.2], [2.1, 0.08, 2.3], C('#2a2c30')); Cb([0, 1.25, 1.3], [2.1, 2.6, 0.08], C('#6a6e76'));
  for (const [x, z] of [[-1.02, -0.92], [1.02, -0.92], [-1.02, 1.3], [1.02, 1.3]]) Cb([x, 1.25, z], [0.07, 2.6, 0.07], C('#8a8e96'));
  Cb([0, 0.06, -0.92], [2.1, 0.12, 0.07], C('#8a8e96')); Cb([0, 2.48, -0.92], [2.1, 0.07, 0.07], C('#8a8e96'));
  Cb([0, 0.95, -0.84], [1.9, 0.04, 0.04], C('#c8ccd2')); for (const x of [-0.9, 0.9]) Cb([x, 0.95, -0.88], [0.03, 0.03, 0.1], C('#c8ccd2'));
  objs.push(O('plane', [0.3, yf + 1.6, -0.93], [0, 0, 0], [1.6, 2.2, 1], C('#8ab0ff', 0.03), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // panel column (front right) with display + buttons
  Cb([0.86, 1.25, -0.72], [0.26, 2.6, 0.32], C('#7a7e86'));
  const PM = M4.trs([0.72, yf + 1.3, -0.62], [0, -0.94, 0]);
  objs.push(G(PM, M4.trs([0, 0, 0], [0, 0, 0], [0.16, 0.32, 1]), 'plane', [0.85, 0.85, 0.85], { tex: T8.panel, em: C('#303438', 0.3) }));
  t7Digits(objs, M4.mul(PM, M4.trs([0, 0, 0.004])), t8Floor(fNow), -0.03, 0.126, 0.05, C('#ff6a2a', 5));
  objs.push(G(PM, M4.trs([0.045, 0.165, 0.003], [0, 0, 0], [0.025, 0.02, 1]), 'plane', C('#ff6a2a', 4), { mode: 1, noShadow: true }));
  const lookOut = sstep(0.1, 0.24, k); const pTar = M4.xform(PM, [0, 0, 0]);
  const cam = { pos: [-0.05, yf + 1.62 + Math.sin(t * 2.1) * 0.003, 0.35], target: lerp3(add(pTar, scl(sub(pTar, [-0.05, yf + 1.62, 0.35]), 30)), [-0.05, yf + 1.62 - 14, -70], lookOut), up: [0, 1, 0], fov: 62, far: 1300 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  // hand presses the button, then rests on the rail
  const btn = t7Local(CW, M4.xform(PM, [0.03, -0.06, 0])), rail = [0.16, -0.48, -0.75];
  const pr = sstep(0.0, 0.05, k) * (1 - sstep(0.07, 0.12, k)); const rs = sstep(0.1, 0.16, k);
  const hp = rs > 0 ? lerp3([0.35, -0.75, -0.3], rail, rs) : lerp3([0.35, -0.75, -0.3], add(btn, [0.0, 0.0, 0.06]), pr);
  if (pr > 0.02 || rs > 0.02) objs.push(...povArm(CW, [0.32, -0.75, 0.1], hp, POV_SLEEVE(), POV_SKIN(), rs > 0.5 ? [0.2, -0.2, 0] : null));
  if (!night) objs.push(O('sph', add(cam.pos, scl(norm([-0.35, 0.03, -1]), 420)), [0, 0, 0], [13, 13, 13], C('#ffc890', 5), { mode: 1, noShadow: true }), O('plane', add(cam.pos, scl(norm([-0.35, 0.03, -1]), 440)), [0, 0.34, 0], [260, 90, 1], C('#ff8a50', 0.3), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  else { skyStars(objs, cam, t, 0.8); skyMoon(objs, cam, [0.4, 0.3, -1], C('#05081a')); }
  objs.push(skyDome(cam));
  const top = night ? C('#04060f') : C('#1a2450'), hor = night ? C('#1c2448') : C('#e88a60');
  return {
    objs, cam, sun: { dir: [0.35, -0.3, 1], col: night ? C('#8090c0', 0.2) : C('#ffa070', 0.6), on: false },
    hemi: { sky: C(night ? '#5060a0' : '#c0a0b0', 0.45), gnd: C('#302830', 0.2) },
    pls: [{ p: [0, yf + 2.4, 0.3], c: C('#fff0e0', 0.9), r: 3.2 }, { p: [0.7, yf + 1.3, -0.4], c: C('#ff8a40', 0.15), r: 0.8 }],
    sky: { top, hor, gnd: C(night ? '#0a0c14' : '#3a2a3a') }, fog: { col: lerp3(hor, C('#202030'), night ? 0.3 : 0.5), d: 0.0022, start: 60 }, clear: hor,
    post: { exposure: 1.1, bloom: 0.9, th: 0.85, vig: 0.45, warm: night ? -0.05 : 0.25, sat: 1.1, fade: fadeIO(t, dur) },
  };
}

// ---------- NIGHT DELIVERY ON A SCOOTER (wet city street, neon, map on the phone) ----------
function sceneScooter(t, dur, o) {
  ensureT8(); o = o || {}; const objs = []; const rain = o.rain !== false;
  const sp = 8.5, zc = -t * sp;
  const R = (p, s, c, e) => objs.push(B(p, s, c, e));
  R([0, -0.05, zc - 120], [8.4, 0.1, 320], C('#2a2c34'), { tex: T.asphalt, uvr: [0, 0, 3, 100] });
  for (const sx of [-1, 1]) { R([sx * 5.6, 0.08, zc - 120], [2.8, 0.16, 320], C('#4a4a50')); R([sx * 4.2, 0.12, zc - 120], [0.2, 0.24, 320], C('#8a8a90')); }
  const b6 = Math.floor(zc / 6) * 6; for (let j = -1; j < 40; j++) R([0, 0.005, b6 - j * 6], [0.14, 0.01, 2.8], C('#d8d8d8'));
  // buildings with shopfronts + neon signs
  const B14 = Math.floor(zc / 14) * 14; const rr = (j) => rnd(Math.abs(Math.round(j)) * 7 + 11);
  for (let j = -1; j < 16; j++) {
    const zz = B14 - j * 14; const r = rr(zz / 14);
    for (const sx of [-1, 1]) {
      const h = 12 + r() * 14, kk = (r() * 2) | 0;
      objs.push(B([sx * 10.5, h / 2, zz], [6, h, 13.6], C('#d0d0dc', 0.55), { mode: 1, tex: T2.nightFacade[kk], uvr: [0, 0, 2, h / 10] }));
      const shop = r() < 0.75, ns = (r() * 5) | 0, nc = [C('#ff4a3a'), C('#ffb02a'), C('#3ad0ff'), C('#ff3ad0'), C('#5aff7a')][ns];
      objs.push(B([sx * 7.48, 1.5, zz], [0.06, 3, 12], shop ? C('#ffd8a8', 0.75) : C('#1a1a20'), shop ? { mode: 1 } : {}));
      if (shop) for (let m = -2; m <= 2; m++) objs.push(B([sx * 7.43, 1.5, zz + m * 2.4], [0.05, 3, 0.12], C('#202024')));
      if (shop) {
        objs.push(B([sx * 7.44, 1.4, zz - 3], [0.04, 1.6, 2.4], C('#2a2a30')));
        objs.push(O('plane', [sx * 7.35, 3.6, zz], [0, -sx * PI / 2, 0], [4, 1.0, 1], [1.6, 1.6, 1.6], { mode: 1, tex: T8.neon, uvr: [0, 1 - (ns + 1) / 5, 1, 1 / 5], noShadow: true }));
        objs.push(O('plane', [sx * 7.2, 3.6, zz], [0, -sx * PI / 2, 0], [6, 3, 1], scl(nc, 0.12), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
        objs.push(O('plane', [sx * 5.5, 0.17, zz], [-PI / 2, 0, 0], [3, 8, 1], scl(nc, 0.14), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
        objs.push(O('plane', [sx * 3.2, 0.01, zz], [-PI / 2, 0, 0], [2.0, 9, 1], scl(nc, 0.07), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
      }
    }
  }
  // street lamps with wet reflections
  const B22 = Math.floor(zc / 22) * 22; const lamps = [];
  for (let j = -1; j < 11; j++) for (const sx of [-1, 1]) {
    const zz = B22 - j * 22 + (sx > 0 ? 11 : 0);
    R([sx * 4.6, 2.6, zz], [0.12, 5.2, 0.12], C('#3a3a40')); R([sx * 4.1, 5.15, zz], [1.1, 0.08, 0.1], C('#3a3a40')); R([sx * 3.6, 5.08, zz], [0.5, 0.08, 0.25], C('#ffd8a0', 6), { mode: 1 });
    objs.push(O('plane', [sx * 3.6, 5.0, zz], [0, 0, 0], [2.2, 2.2, 1], C('#ffb060', 0.2), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
    objs.push(O('plane', [sx * 3.4, 0.01, zz + 4], [-PI / 2, 0, 0], [1.4, 10, 1], C('#ffb060', rain ? 0.22 : 0.08), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
    if (zz < zc + 4 && zz > zc - 40) lamps.push({ p: [sx * 3.6, 4.6, zz], c: C('#ffc080', 1.6), r: 11 });
  }
  // traffic: car ahead (same direction), oncoming cars, parked cars
  t7Car(objs, 1.9, zc - 16 - Math.sin(t * 0.3) * 3, -1, '#3a4a6a', true);
  for (let i = 0; i < 3; i++) { const z = zc - 140 + mod(t * 20 + i * 50, 150); t7Car(objs, -1.9, z, 1, ['#d8d8dc', '#7a2a2a', '#2a2a30'][i], true); }
  for (let j = 0; j < 8; j++) { const zz = Math.floor(zc / 17) * 17 - j * 17 + 5; t7Car(objs, j % 2 ? 3.3 : -3.3, zz, j % 2 ? -1 : 1, ['#5a5a60', '#8a8a90', '#3a3a50', '#6a3a2a'][j % 4], false); }
  // distant mosque at the end of the avenue
  const MZ = zc - 230;
  objs.push(O('cyl', [9, 18, MZ], [0, 0, 0], [2.2, 36, 2.2], C('#c8c0b0', 0.4)), O('cyl', [9, 27, MZ], [0, 0, 0], [3.2, 0.7, 3.2], C('#5aff9a', 5), { mode: 1 }), O('cone', [9, 38, MZ], [0, 0, 0], [2.6, 4.5, 2.6], C('#3aa078', 0.5)), O('plane', [9, 27, MZ + 2], [0, 0, 0], [16, 10, 1], C('#5aff9a', 0.25), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(O('sph', [0, 12, MZ - 10], [0, 0, 0], [20, 14, 20], C('#3aa078', 0.35)));
  // camera + scooter POV
  const lean = Math.sin(t * 0.45) * 0.03;
  const cam = { pos: [1.6, 1.42 + Math.sin(t * 6) * 0.004, zc], target: [1.6 + lean * 6, 1.05, zc - 30], up: [Math.sin(lean), 1, 0], fov: 72, far: 500 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  const SB = M4.mul(CW, M4.trs([0, -0.33, -0.62], [0.25, 0, 0]));
  objs.push(G(SB, M4.trs([0, 0, 0], [0, 0, 0], [0.62, 0.035, 0.035]), 'box', C('#6a6a72')));
  for (const sx of [-1, 1]) { objs.push(G(SB, M4.trs([sx * 0.3, 0, 0], [0, 0, PI / 2], [0.045, 0.12, 0.045]), 'cyl', C('#222'))); objs.push(seg(SB, [sx * 0.28, 0.0, 0], [sx * 0.36, 0.2, -0.05], [0.015, 0.015], C('#222')), G(SB, M4.trs([sx * 0.37, 0.24, -0.05], [0, 0, 0], [0.12, 0.08, 0.02]), 'box', C('#15151a'))); }
  objs.push(G(SB, M4.trs([0, -0.05, -0.04], [0, 0, 0], [0.26, 0.07, 0.12]), 'box', C('#2a2a30')));
  // phone in the holder (map), slightly up from the bar
  objs.push(G(SB, M4.trs([0.07, 0.06, -0.02], [0, 0, 0], [0.09, 0.03, 0.04]), 'box', C('#111')));
  objs.push(...phone(CW, [0.07, -0.17, -0.6], [-0.3, 0, 0], T8.map, null, 1.2));
  objs.push(...povArm(CW, [-0.36, -0.75, 0.0], [-0.29, -0.33, -0.62], C('#2a7a5a'), POV_SKIN(), [0, 0, PI / 2]), ...povArm(CW, [0.36, -0.75, 0.0], [0.29, -0.33, -0.62], C('#2a7a5a'), POV_SKIN(), [0, 0, PI / 2]));
  if (rain) rainAround(objs, cam, t, 260, { v: 15, h: 6, r: 7, top: 5.5, k: 0.6 });
  objs.push(skyDome(cam));
  const hor = C('#1a1e34');
  const pls = [{ p: [1.6, 1.3, zc - 7], c: C('#fff4e0', 1.2), r: 12 }, { p: [1.6, 1.3, zc - 0.35], c: C('#c0d8ff', 0.8), r: 1.2 }].concat(lamps.slice(0, 8));
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C('#3a4070', 0.35), gnd: C('#1a1416', 0.15) },
    pls, sky: { top: C('#05070f'), hor, gnd: hor }, fog: { col: hor, d: 0.012, start: 25 }, clear: hor,
    post: { exposure: 1.15, bloom: 1.0, th: 0.8, vig: 0.5, warm: 0.05, sat: 1.15, fade: fadeIO(t, dur) },
  };
}

// ---------- FOREST WATERFALL (pool, mist, sun rays, hands in the water) ----------
function sceneWaterfall(t, dur, o) {
  ensureT8(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1); const gold = o.time === 'golden'; const walk = o.walk !== false;
  const hk = o.hands === false ? 2 : (o.hands != null ? o.hands : 0.6);
  const PZ = -7;
  objs.push(B([0, -0.05, -10], [80, 0.1, 50], C('#3e5a2e'), { tex: T5.grass, uvr: [0, 0, 30, 20] }));
  // pool
  objs.push(O('cyl', [0, -0.2, PZ], [0, 0, 0], [12, 0.44, 9], C('#3a3a34'), { tex: T8.rock }));
  objs.push(O('cyl', [0, 0.03, PZ], [0, 0, 0], [11.4, 0.02, 8.5], C(gold ? '#3a7064' : '#2a6a6a', 0.85), { tex: T5.water, uvr: [t * 0.02, t * 0.05, 3, 3] }));
  const r = rnd(17);
  for (let i = 0; i < 40; i++) { const a = r() * PI * 2, rx = 4 + r() * 3.5, x = Math.cos(a) * rx * 1.05, z = PZ + Math.sin(a) * rx * 0.68; const f = Math.max(0, Math.sin(t * (2 + r() * 3) + i)); objs.push(O('box', [x, 0.05, z], [0, 0, 0], [0.12, 0.01, 0.12], C('#fff8e0', 3 * f), { mode: 1, noShadow: true })); }
  // cliff + falls
  const CZ = -12.6;
  objs.push(B([0, 5.0, CZ - 1.2], [34, 11, 3], C('#8a8a80'), { tex: T8.rock, uvr: [0, 0, 6, 2] }));
  for (let i = 0; i < 12; i++) { const x = -16 + i * 2.9 + r(); if (Math.abs(x) < 2.6) continue; const h = 10 + r() * 3; objs.push(O('box', [x, h / 2 - 0.5, CZ - 0.9 - r() * 0.6], [0, (r() - 0.5) * 0.3, 0], [2.6 + r(), h, 1.6], C(['#8a8a80', '#7a7a70', '#9a968a'][i % 3]), { tex: T8.rock, uvr: [0, 0, 1, 3] })); }
  for (let i = 0; i < 9; i++) { const x = -7 + i * 1.8 + r(); objs.push(O('sph', [x, 10.5 + r() * 1.5, CZ - 1.5], [0, r() * 3, 0], [3, 2 + r() * 1.5, 3], C(['#3a5a2a', '#4a6a30', '#2e4e2a'][i % 3]))); }
  const FY = 10.2;
  objs.push(O('plane', [0.2, FY / 2, CZ + 0.62], [0, 0, 0], [3.0, FY, 1], C('#d8eef4', 1.15), { mode: 1, tex: T8.fall, uvr: [0, mod(t * 1.3, 1), 1, 2], noShadow: true }));
  objs.push(O('plane', [0.2, FY / 2, CZ + 0.7], [0, 0, 0], [4.6, FY + 1, 1], C('#e8f8ff', 0.18), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(O('plane', [-3.8, 3.2, CZ + 0.4], [0, 0, 0], [0.8, 6.4, 1], C('#d8eef4', 0.95), { mode: 1, tex: T8.fall, uvr: [0.3, mod(t * 1.1, 1), 0.4, 1.4], noShadow: true }));
  // foam + spray + mist at the base
  for (let i = 0; i < 26; i++) { const ph = mod(r() + t * (0.6 + r() * 0.4), 1), a = r() * PI * 2, rad = ph * 1.6; objs.push(O('sph', [0.2 + Math.cos(a) * rad, 0.08 + Math.sin(ph * PI) * 0.7, CZ + 1.2 + Math.abs(Math.sin(a)) * rad], [0, 0, 0], scl([0.22, 0.18, 0.22], 1 - ph * 0.6), C('#f4fbff', 1.3), { mode: 1, noShadow: true })); }
  for (let i = 0; i < 6; i++) { const p = [0.2 + Math.sin(t * 0.3 + i) * 1.4, 0.6 + i * 0.35, CZ + 1.6 + i * 0.3]; objs.push(O('plane', p, [0, 0, 0], [4 + i, 2.4 + i * 0.4, 1], C('#f0faff', 0.12), { additive: true, mode: 3, tex: T.glow, noShadow: true })); }
  for (let i = 0; i < 5; i++) objs.push(O('plane', [-6 + i * 3 + Math.sin(t * 0.15 + i) * 1.5, 0.4, PZ + 1 - i * 0.6], [0, 0, 0], [7, 1.2, 1], C('#e8f4f0', 0.08), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // rocks around the pool, stepping stones, ferns
  for (let i = 0; i < 22; i++) { const a = (i / 22) * PI * 2, x = Math.cos(a) * 6.0, z = PZ + Math.sin(a) * 4.6; if (z < CZ + 1.5 || (z > PZ + 2 && Math.abs(x) < 3.2)) continue; const s = 0.5 + r() * 0.8; objs.push(O('sph', [x, 0.1, z], [0, r() * 3, 0], [s * 1.6, s * 0.8, s * 1.3], C('#8a8a80'), { tex: T8.rock }), O('sph', [x, 0.32 * s + 0.1, z], [0, 0, 0], [s * 1.2, s * 0.25, s], C('#4a7a3a'))); }
  for (let i = 0; i < 5; i++) objs.push(O('sph', [0.2 + Math.sin(i) * 0.4, 0.02, 4.5 - i * 1.2], [0, i, 0], [0.8, 0.18, 0.6], C('#9a9a90'), { tex: T8.rock }));
  for (let i = 0; i < 30; i++) { const sd = i % 2 ? 1 : -1, x = sd * (2.2 + r() * 6), z = 5 - r() * 12; if (Math.abs(z - PZ) < 4.8 && Math.abs(x) < 6.5) continue; for (let f = 0; f < 6; f++) { const a = f / 6 * PI * 2 + r(); objs.push(O('box', [x + Math.cos(a) * 0.35, 0.28, z + Math.sin(a) * 0.35], [0.7, a, Math.sin(t * 1.2 + i) * 0.06], [0.12, 0.02, 0.8], C(['#4a8a3a', '#3a7a30', '#5a9a40'][f % 3]), { noShadow: true })); } }
  // trees
  for (let i = 0; i < 24; i++) { const sd = i % 2 ? 1 : -1, x = sd * (8.5 + r() * 10), z = 6 - r() * 18, s = 0.8 + r() * 0.7; objs.push(O('cyl', [x, 5 * s, z], [0, 0, 0], [0.45 * s, 10 * s, 0.45 * s], C('#4a3a2a'))); objs.push(O(i % 3 ? 'sph' : 'cone', [x, 10.5 * s, z], [0, 0, Math.sin(t * 0.4 + i) * 0.02], i % 3 ? [5 * s, 4.4 * s, 5 * s] : [4 * s, 7 * s, 4 * s], C(['#3a6a2a', '#4a7a34', '#2e5a2a'][i % 3]), { noShadow: i % 2 === 0 })); }
  // sun rays through the canopy + floating pollen
  const sc = gold ? C('#ffb060') : C('#fff4c8');
  for (let i = 0; i < 5; i++) objs.push(O('plane', [-4 + i * 2.2, 5.5, -3 - i * 1.5], [0, 0.3, 0.45], [1.2 + (i % 2), 16, 1], scl(sc, 0.09 + 0.03 * Math.sin(t * 0.5 + i)), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  for (let i = 0; i < 50; i++) { const p = [(r() - 0.5) * 12 + Math.sin(t * 0.3 + i) * 0.4, 0.5 + mod(r() * 5 + t * 0.1, 5), 2 - r() * 10]; objs.push(O('box', p, [0, 0, 0], [0.02, 0.02, 0.02], scl(sc, 2.5), { mode: 1, noShadow: true })); }
  // camera: walk on the stones to the edge, then kneel and scoop water
  const cz = walk ? lerp(5.5, -2.45, sstep(0, Math.min(hk, 1) - 0.05, k)) : 0.2;
  const kneel = sstep(hk - 0.04, hk + 0.08, k);
  const cam = { pos: [0.2, lerp(1.65, 0.85, kneel) + (walk ? Math.abs(Math.sin(t * 3.2)) * 0.02 * (1 - kneel) : 0), cz], target: [0.2, lerp(3.4, -0.2, kneel), lerp(CZ, cz - 1.8, kneel)], up: [0, 1, 0], fov: 64, far: 300 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (kneel > 0.01) {
    const lift = sstep(hk + 0.12, hk + 0.24, k); const dy = lerp(-0.42, -0.2, lift) - (1 - kneel) * 0.4;
    for (const sx of [-1, 1]) objs.push(...povArm(CW, [sx * 0.3, -0.75, 0.05], [sx * 0.045, dy, -0.5], POV_SLEEVE(), POV_SKIN(), [0.6, sx * -0.5, sx * 0.4]));
    if (lift > 0.1) { objs.push(G(CW, M4.trs([0, dy + 0.012, -0.5], [0, 0, 0], [0.07, 0.01, 0.05]), 'box', C('#a8e0f0', 1.4), { mode: 1 })); for (let i = 0; i < 6; i++) { const ph = mod(t * 1.8 + i / 6, 1); objs.push(G(CW, M4.trs([(i % 3 - 1) * 0.03, dy - 0.03 - ph * 0.35, -0.5], [0, 0, 0], [0.006, 0.012, 0.006]), 'box', C('#d8f4ff', 1.5), { mode: 1, noShadow: true })); } }
  }
  objs.push(skyDome(cam));
  const top = gold ? C('#6a8ab8') : C('#5a9ad8'), hor = gold ? C('#f0c890') : C('#d8ecf0');
  return {
    objs, cam, sun: { dir: norm([0.5, -0.8, 0.35]), col: gold ? C('#ffb070', 1.9) : C('#fff4e0', 2.0), center: [0, 0, -4], ext: 16 },
    hemi: { sky: C(gold ? '#d8c0a0' : '#c8e0d8', 0.8), gnd: C('#4a5a3a', 0.4) },
    pls: [{ p: [0.2, 1.5, CZ + 2.5], c: C('#d8f0ff', 0.6), r: 6 }],
    sky: { top, hor, gnd: C('#3a5a2a') }, fog: { col: lerp3(hor, C('#a8c8b0'), 0.4), d: 0.012, start: 14 }, clear: hor,
    post: { exposure: 1.05, bloom: 0.75, th: 0.95, vig: 0.42, warm: gold ? 0.3 : 0.05, sat: 1.1, fade: fadeIO(t, dur) },
  };
}

// ---------- FISHING HARBOR AT DAWN (boats, nets, gulls, lighthouse) ----------
function t8Gull(objs, p, yaw, t, i) {
  const M = M4.trs(p, [0, yaw, Math.sin(t * 1.3 + i) * 0.2]); const fl = Math.sin(t * 9 + i * 2) * 0.5;
  objs.push(G(M, M4.trs([0, 0, 0], [0, 0, 0], [0.12, 0.1, 0.42]), 'box', C('#f4f4f4')));
  for (const sx of [-1, 1]) objs.push(G(M, M4.trs([sx * 0.32, Math.sin(fl) * 0.12 * 1, 0], [0, 0, sx * fl], [0.6, 0.02, 0.18]), 'box', C('#d8d8dc')));
}
function sceneHarbor(t, dur, o) {
  ensureT8(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1); const day = o.time === 'day'; const walk = o.walk !== false;
  const cz = walk ? 6 - t * 0.9 : 2;
  // quay + water
  objs.push(B([-3, 0.6, -40], [10, 1.2, 110], C('#9a948a'), { tex: T.plaster, uvr: [0, 0, 4, 40] }));
  objs.push(B([2.05, 1.22, -40], [0.3, 0.06, 110], C('#c8c0b0')));
  objs.push(B([60, -0.3, -100], [116, 0.2, 240], C('#1a2a3a')));
  objs.push(B([60, 0.0, -100], [116, 0.02, 240], C(day ? '#3a7aa0' : '#5a6a8a', 0.9), { tex: T5.water, uvr: [t * 0.01, t * 0.03, 30, 60] }));
  const sunDir = day ? norm([0.6, 0.45, -1]) : norm([0.55, lerp(0.02, 0.09, k), -1]);
  objs.push(O('plane', [26, 0.03, cz - 70], [-PI / 2, 0, 0.42], [6, 150, 1], C('#ffb070', day ? 0.12 : 0.35), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  const r = rnd(61);
  for (let i = 0; i < 70; i++) { const x = 4 + r() * 50, z = cz - 6 - r() * 90; const f = Math.max(0, Math.sin(t * (2 + r() * 3) + i)); objs.push(O('box', [x, 0.03, z], [0, 0, 0], [0.18, 0.01, 0.18], C('#ffe0b0', 3 * f), { mode: 1, noShadow: true })); }
  // moored boats
  const hulls = ['#2a5aa0', '#c83a2a', '#2a8a5a', '#e8e4dc', '#e0a020', '#3a3a8a'];
  for (let i = 0; i < 9; i++) {
    const z = 6 - i * 9.5, bob = Math.sin(t * 0.9 + i * 1.7) * 0.06, roll = Math.sin(t * 0.7 + i) * 0.04;
    const BM = M4.trs([4.6, 0.25 + bob, z], [0, (i % 2 ? 0.05 : -0.04), roll]); const hc = C(hulls[i % 6]);
    objs.push(G(BM, M4.trs([0, 0, 0], [0, 0, 0], [2.4, 1.1, 7]), 'box', hc), G(BM, M4.trs([0, 0.5, 0], [0, 0, 0], [2.44, 0.14, 7.04]), 'box', C('#f4f0e8')));
    objs.push(G(BM, M4.trs([0, 0.1, -3.9], [0, PI / 4, 0], [1.7, 1.08, 1.7]), 'box', hc), G(BM, M4.trs([0, 0.58, 0], [0, 0, 0], [2.1, 0.06, 6.6]), 'box', C('#8a6a4a')));
    objs.push(G(BM, M4.trs([0, 1.2, 1.4], [0, 0, 0], [1.4, 1.2, 1.6]), 'box', C('#f2f0ea')), G(BM, M4.trs([0, 1.3, 0.59], [0, 0, 0], [1.1, 0.35, 0.02]), 'box', C('#2a3440')), G(BM, M4.trs([0, 1.85, 1.4], [0, 0, 0], [1.5, 0.08, 1.7]), 'box', hc));
    objs.push(G(BM, M4.trs([0, 3.2, -1.2], [0, 0, 0], [0.08, 5.2, 0.08]), 'cyl', C('#d8d4cc')), G(BM, M4.trs([0, 5.8, -1.2], [0, 0, 0], [0.12, 0.12, 0.12]), 'sph', C('#ffe0a0', day ? 1 : 5), { mode: 1 }));
    objs.push(G(BM, M4.trs([0.3, 0.9, -2.0], [0, 0.3, 0], [0.9, 0.5, 0.8]), 'sph', C(['#d86a2a', '#3a7a5a', '#2a5a8a'][i % 3]), { tex: T5.net }));
    objs.push(seg(M4.ident(), [2.1, 1.25, z + 2.5], M4.xform(BM, [-1.1, 0.55, 2.5]), [0.03, 0.03], C('#d8c8a0')), O('cyl', [1.8, 1.4, z + 2.5], [0, 0, 0], [0.26, 0.4, 0.26], C('#2a2a2e')));
  }
  // quay life: crates of fish, nets, lamp posts, fishermen
  for (let i = 0; i < 7; i++) { const z = 2 - i * 11 - r() * 3, x = -1.0 - r() * 1.5; for (let s = 0; s < 3; s++) objs.push(B([x + (s % 2) * 0.62, 1.38 + Math.floor(s / 2) * 0.32, z], [0.6, 0.3, 0.42], C(['#2a6ab0', '#e07a2a'][i % 2]))); for (let f = 0; f < 7; f++) objs.push(O('box', [x + (r() - 0.5) * 0.4, 1.56 + 0.32 * (i % 2), z + (r() - 0.5) * 0.25], [0, r() * 3, 0], [0.32, 0.05, 0.08], C('#c8d0d8', 1.1))); }
  for (let i = 0; i < 4; i++) objs.push(O('sph', [-4 - r() * 2, 1.4, -8 - i * 17], [0, r() * 3, 0], [2.0, 0.6, 1.6], C(['#d86a2a', '#3a6a8a'][i % 2]), { tex: T5.net }));
  const lampOn = day ? 0 : 1 - sstep(0.3, 0.7, k);
  for (let i = 0; i < 6; i++) { const z = 4 - i * 16; objs.push(B([-2.2, 3.2, z], [0.12, 4, 0.12], C('#2a2a30')), O('sph', [-2.2, 5.3, z], [0, 0, 0], [0.32, 0.4, 0.32], C('#ffd8a0', 0.5 + 5 * lampOn), { mode: 1 })); if (lampOn > 0.05) objs.push(O('plane', [-2.2, 5.3, z], [0, 0, 0], [2, 2, 1], C('#ffb060', 0.25 * lampOn), { additive: true, mode: 3, tex: T.glow, noShadow: true })); }
  const fz = cz - 26 + t * 1.1;
  objs.push(...person(M4.trs([-0.4, 1.2, fz], [0, PI, 0]), { skin: '#8d5a3b', shirt: '#e0a020', pants: '#2a3a4a', walk: 1, phase: t * 4.2, armL: 1.3, armR: 1.3, hair: '#3a3a3a', face: 'flat' }));
  objs.push(B([-0.4, 2.15, fz + 0.45], [0.6, 0.28, 0.42], C('#2a6ab0')));
  objs.push(...person(M4.trs([1.2, 1.2, cz - 14], [0, PI / 2, 0]), { skin: '#c68e62', shirt: '#2a4a6a', pants: '#2a2a30', armL: 1.0 + Math.sin(t * 1.5) * 0.5, armR: 1.0 - Math.sin(t * 1.5) * 0.5, hair: '#2a1f1a', face: 'flat' }));
  objs.push(...person(M4.trs([-3.4, 1.2, cz - 34], [0, PI / 2, 0]), { skin: '#a8714c', shirt: '#7a3a2a', pants: '#2a2a30', sit: true, armL: 1.2, armR: 1.2 + Math.sin(t * 2) * 0.2, hair: '#d8d8d8', face: 'flat' }));
  // breakwater + lighthouse with rotating beam
  objs.push(B([14, 0.8, -96], [26, 1.6, 4], C('#8a8478'), { tex: T8.rock, uvr: [0, 0, 8, 1] }));
  const LH = [26, 1.6, -96];
  for (let i = 0; i < 5; i++) objs.push(O('cyl', [LH[0], LH[1] + 1.2 + i * 2.4, LH[2]], [0, 0, 0], [2.2 - i * 0.18, 2.4, 2.2 - i * 0.18], C(i % 2 ? '#c82a2a' : '#f4f4f0')));
  objs.push(O('cyl', [LH[0], LH[1] + 13, LH[2]], [0, 0, 0], [1.3, 1.4, 1.3], C('#fff4d0', 4), { mode: 1 }), O('cone', [LH[0], LH[1] + 14.4, LH[2]], [0, 0, 0], [1.8, 1.4, 1.8], C('#2a2a30')));
  const ba = t * 1.2; objs.push(O('plane', [LH[0] + Math.sin(ba) * 18, LH[1] + 13, LH[2] + Math.cos(ba) * 18], [-PI / 2, ba, 0], [3, 36, 1], C('#fff4d0', 0.25 * (day ? 0.3 : 1)), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(O('plane', [LH[0], LH[1] + 13, LH[2] + 1], [0, 0, 0], [6, 6, 1], C('#fff0c0', 0.35), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // white town on the hill across the water, with a minaret
  objs.push(O('sph', [80, -18, -170], [0, 0, 0], [140, 52, 70], C(day ? '#9a9a6a' : '#7a6a6a')));
  const rt = rnd(5);
  for (let i = 0; i < 90; i++) { const x = 30 + rt() * 100, z = -150 - rt() * 30, y = 2 + Math.max(0, 26 - Math.abs(x - 80) * 0.45) * rt(); objs.push(B([x, y, z], [3 + rt() * 3, 3 + rt() * 2, 3], C(rt() < 0.85 ? '#f2eee4' : '#e8c8a0'))); if (!day && rt() < 0.3) objs.push(B([x, y + 0.2, z + 1.55], [0.6, 0.6, 0.05], C('#ffcf7a', 3 * lampOn), { mode: 1 })); }
  objs.push(O('cyl', [70, 22, -147], [0, 0, 0], [1.8, 24, 1.8], C('#f2eee4')), O('cyl', [70, 30, -147], [0, 0, 0], [2.6, 0.6, 2.6], C('#5aff9a', 1 + 3 * lampOn), { mode: 1 }), O('cone', [70, 36, -147], [0, 0, 0], [2.2, 4, 2.2], C('#3aa078')), O('sph', [76, 18, -148], [0, 0, 0], [8, 7, 8], C('#f2eee4')));
  // gulls
  for (let i = 0; i < 7; i++) { const a = t * (0.35 + i * 0.04) + i * 0.9, R0 = 6 + i * 1.5; t8Gull(objs, [5 + Math.cos(a) * R0, 6 + i * 0.6 + Math.sin(t + i) * 0.5, cz - 14 - i * 3 + Math.sin(a) * R0 * 0.6], a + PI / 2, t, i); }
  const cam = { pos: [0.4, 2.85 + (walk ? Math.abs(Math.sin(t * 2.6)) * 0.02 : 0), cz], target: [3.2, 2.0, cz - 20], up: [0, 1, 0], fov: 64, far: 700 };
  objs.push(O('sph', add(cam.pos, scl(sunDir, 420)), [0, 0, 0], [15, 15, 15], C('#fff0c0', 6), { mode: 1, noShadow: true }), O('plane', add(cam.pos, scl(sunDir, 440)), dirRot(scl(sunDir, -1)), [220, 100, 1], C('#ffa060', day ? 0.12 : 0.35), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(skyDome(cam));
  const top = day ? C('#4a88c8') : lerp3(C('#1e2a58'), C('#4a6aa0'), k), hor = day ? C('#dce8ee') : lerp3(C('#f09070'), C('#ffd0a0'), k);
  return {
    objs, cam, sun: { dir: scl(sunDir, -1), col: day ? C('#fff4e0', 2.3) : C('#ffb070', lerp(0.7, 1.8, k)), center: [2, 0, cz - 10], ext: 18 },
    hemi: { sky: C(day ? '#c8d8f0' : '#a0a0d0', 0.6), gnd: C('#5a5048', 0.3) },
    pls: [{ p: [-2.2, 5, cz - 6], c: C('#ffc080', 1.2 * lampOn), r: 9 }],
    sky: { top, hor, gnd: hor }, fog: { col: hor, d: 0.006, start: 30 }, clear: hor,
    post: { exposure: 1.05, bloom: 0.75, th: 0.95, vig: 0.42, warm: day ? 0.12 : 0.35, sat: 1.08, fade: fadeIO(t, dur) },
  };
}

// ---------- WEDDING HALL (chandeliers, round tables, flower arch, the couple) ----------
function sceneWedding(t, dur, o) {
  ensureT8(); o = o || {}; const objs = [];
  objs.push(B([0, -0.05, -9], [18, 0.1, 28], C('#e8e0d4'), { tex: T5.marble, uvr: [0, 0, 6, 9] }));
  objs.push(B([0, 6.55, -9], [18, 0.1, 28], C('#f2ece0')));
  for (const sx of [-1, 1]) { objs.push(B([sx * 9, 3.25, -9], [0.1, 6.5, 28], C('#efe6d6'), { tex: T.plaster })); for (let z = -20; z < 4; z += 4) objs.push(B([sx * 8.92, 3.2, z], [0.08, 6.2, 0.4], C('#d8c8a0')), B([sx * 8.9, 4.6, z + 2], [0.06, 0.5, 0.3], C('#ffd890', 3), { mode: 1 })); }
  objs.push(B([0, 3.25, -23], [18, 6.5, 0.1], C('#efe6d6')));
  objs.push(B([0, 0.01, -8.5], [2.2, 0.02, 25], C('#b82a3a'), { tex: T.fabric }));
  // stage: drape with light curtain, flower arch, the couple's chairs
  const SZ = -21;
  objs.push(B([0, 0.3, SZ], [9, 0.6, 3.6], C('#f4efe6')), B([0, 0.62, SZ], [8.6, 0.04, 3.2], C('#d8c0b0'), { tex: T.fabric }));
  objs.push(B([0, 3.4, -22.85], [10, 6, 0.1], C('#f6f0e8'), { tex: T8.drape, uvr: [0, 0, 10, 1] }));
  for (let i = 0; i < 26; i++) { const x = -4.8 + i * 0.385; for (let j = 0; j < 9; j++) { const tw = 0.6 + 0.4 * Math.sin(t * 2 + i * 1.3 + j * 0.7); objs.push(B([x, 6.1 - j * 0.6, -22.75], [0.05, 0.05, 0.03], C('#ffe0a0', 5 * tw), { mode: 1, noShadow: true })); } }
  objs.push(O('plane', [0, 3.4, -22.6], [0, 0, 0], [12, 7, 1], C('#ffd090', 0.12), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  const rf = rnd(13);
  for (let i = 0; i <= 40; i++) { const a = PI * i / 40, x = Math.cos(a) * 2.6, y = 0.62 + Math.sin(a) * 3.3; for (let f = 0; f < 3; f++) objs.push(O('sph', [x + (rf() - 0.5) * 0.3, y + (rf() - 0.5) * 0.3, SZ - 0.6 + (rf() - 0.5) * 0.3], [0, 0, 0], [0.24, 0.22, 0.22], C(['#f8f0f0', '#f0b8c4', '#e8e0d0', '#f8d0d8'][(rf() * 4) | 0]))); if (i % 4 === 0) objs.push(O('box', [x * 1.08, y, SZ - 0.5], [0, 0, a], [0.4, 0.06, 0.14], C('#5a8a4a'))); }
  for (const sx of [-1, 1]) { const x = sx * 0.75; objs.push(B([x, 0.95, SZ - 0.4], [0.9, 0.12, 0.8], C('#c8a050')), B([x, 1.7, SZ - 0.82], [0.95, 1.6, 0.12], C('#d8b060')), O('sph', [x, 2.55, SZ - 0.82], [0, 0, 0], [0.5, 0.3, 0.12], C('#d8b060')), B([x, 0.55, SZ - 0.4], [0.8, 0.5, 0.7], C('#b89040'))); }
  if (o.couple !== false) {
    objs.push(...person(M4.trs([-0.75, 0.55, SZ - 0.45], [0, 0, 0]), { skin: '#c68e62', shirt: '#1a1a24', pants: '#1a1a24', sit: true, hair: '#1a1410', face: 'smile', armL: 0.9, armR: 0.9 }));
    objs.push(...person(M4.trs([0.75, 0.55, SZ - 0.45], [0, 0, 0]), { skin: '#d8a07a', shirt: '#fbf8f4', pants: '#fbf8f4', sit: true, hijab: '#fbf6f0', face: 'smile', armL: 0.9, armR: 0.9 }));
    objs.push(O('cone', [0.75, 0.75, SZ - 0.2], [0, 0, 0], [1.0, 1.1, 0.9], C('#fbf8f4')), O('sph', [0.62, 1.15, SZ + 0.05], [0, 0, 0], [0.22, 0.18, 0.18], C('#f0b8c4')));
  }
  objs.push(O('plane', [0, 0.65, SZ + 0.5], [-PI / 2, 0, 0], [5, 3, 1], C('#fff0e0', 0.25), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // chandeliers
  const chs = [-3.5, -10.5, -17];
  for (const z of chs) {
    objs.push(B([0, 6.1, z], [0.04, 0.9, 0.04], C('#c8a050')), O('sph', [0, 5.6, z], [0, 0, 0], [0.5, 0.4, 0.5], C('#d8b060')));
    for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2 + t * 0.05; for (const [rr, yy] of [[1.0, 5.4], [0.6, 5.1]]) objs.push(O('sph', [Math.cos(a) * rr, yy, z + Math.sin(a) * rr], [0, 0, 0], [0.09, 0.12, 0.09], C('#fff0c8', 6), { mode: 1, noShadow: true })); objs.push(B([Math.cos(a) * 0.85, 4.95, z + Math.sin(a) * 0.85], [0.03, 0.3, 0.03], C('#e8f0ff', 2.5), { mode: 1, noShadow: true })); }
    objs.push(O('plane', [0, 5.3, z], [0, 0, 0], [4, 3, 1], C('#ffd890', 0.28), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  }
  for (const sx of [-1, 1]) for (const z of [-3, -10, -17]) t6Bulbs(objs, [0, 6.4, z + 3.5], [sx * 8.9, 5.4, z], 10, 0.6, t, 0.7);
  // round tables with guests
  const shirts = ['#2a3a5a', '#e8e2d4', '#5a2a3a', '#3a5a4a', '#1a1a24', '#8a6a4a'], hijabs = ['#d8a0b0', '#3a4a7a', '#e8dcc8', '#6a3a5a', '#2a6a6a'];
  const rg = rnd(29); let pi = 0;
  for (const z of [-4, -9.5, -15]) for (const x of [-6.2, -2.9, 2.9, 6.2]) {
    objs.push(O('cyl', [x, 0.38, z], [0, 0, 0], [1.9, 0.76, 1.9], C('#fbf8f2')), O('cyl', [x, 0.77, z], [0, 0, 0], [1.96, 0.03, 1.96], C('#fbf8f2')));
    objs.push(O('cyl', [x, 1.0, z], [0, 0, 0], [0.1, 0.45, 0.1], C('#e8f0f4', 1.2)), O('sph', [x, 1.32, z], [0, 0, 0], [0.45, 0.3, 0.45], C(['#f0b8c4', '#f8f0f0', '#e8a0b0'][pi % 3])), O('plane', [x, 1.0, z], [0, 0, 0], [0.8, 0.8, 1], C('#ffc070', 0.25), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
    for (let s = 0; s < 6; s++) {
      const a = s / 6 * PI * 2 + 0.5; const px = x + Math.cos(a) * 1.25, pz = z + Math.sin(a) * 1.25;
      objs.push(B([x + Math.cos(a) * 0.8, 0.8, z + Math.sin(a) * 0.8], [0.22, 0.01, 0.22], C('#ffffff')));
      if (rg() < 0.7 && !(z === -4 && Math.abs(x) < 3.5 && Math.sin(a) > 0.3)) { const yaw = Math.atan2(x - px, z - pz); const fem = rg() < 0.5; objs.push(...person(M4.trs([px, 0, pz], [0, yaw, 0]), { skin: ['#c68e62', '#8d5a3b', '#d8a07a', '#a8714c'][(rg() * 4) | 0], shirt: shirts[(rg() * 6) | 0], pants: '#2a2a34', sit: true, hijab: fem ? hijabs[(rg() * 5) | 0] : null, hair: '#1a1410', face: 'smile', armL: 0.8 + Math.sin(t * 1.3 + pi) * 0.15, armR: 0.8 })); }
      else objs.push(B([px, 0.45, pz], [0.42, 0.06, 0.42], C('#e8dcc8')), B([x + Math.cos(a) * 1.45, 0.85, z + Math.sin(a) * 1.45], [0.42, 0.8, 0.42 * 0.2], C('#e8dcc8')));
      pi++;
    }
  }
  // waiters crossing with trays
  for (let i = 0; i < 2; i++) { const x = -7 + mod(t * 1.1 + i * 7, 14), z = -6.8 - i * 5.5; objs.push(...person(M4.trs([x, 0, z], [0, PI / 2, 0]), { skin: '#a8714c', shirt: '#f4f4f4', pants: '#1a1a1e', walk: 1, phase: t * 4 + i * 2, armR: 1.5, face: 'flat', hair: '#151010' })); objs.push(O('cyl', [x + 0.1, 1.75, z + 0.35], [0, 0, 0], [0.5, 0.03, 0.5], C('#c8c8cc'))); }
  // camera seated at the near table, looking at the stage
  const cam = { pos: [-1.5 + Math.sin(t * 0.12) * 0.15, 1.22 + Math.sin(t * 0.4) * 0.004, 0.6], target: [0.2, 1.6, SZ], up: [0, 1, 0], fov: 60, far: 120 };
  objs.push(O('cyl', [-1.5, 0.38, 1.9], [0, 0, 0], [1.9, 0.76, 1.9], C('#fbf8f2')), O('cyl', [-1.5, 0.77, 1.9], [0, 0, 0], [1.96, 0.03, 1.96], C('#fbf8f2')));
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (o.phone === true) { objs.push(...phone(CW, [0.06, -0.08, -0.4], [0, 0, 0], T8.rec, null, 1.15), ...povArm(CW, [0.3, -0.7, 0.05], [0.06, -0.15, -0.4], POV_SLEEVE(), POV_SKIN(), [0.2, -0.2, 0])); }
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C('#fff0d8', 0.55), gnd: C('#8a6a50', 0.3) },
    pls: [{ p: [0, 4.6, -3.5], c: C('#ffd8a0', 1.6), r: 10 }, { p: [0, 4.6, -10.5], c: C('#ffd8a0', 1.6), r: 10 }, { p: [0, 4.6, -17], c: C('#ffd8a0', 1.5), r: 10 }, { p: [0, 3.5, -18.5], c: C('#fff0e8', 1.5), r: 7 }, { p: [-6, 3, -9], c: C('#ffc890', 0.5), r: 7 }, { p: [6, 3, -9], c: C('#ffc890', 0.5), r: 7 }, { p: [-1.5, 2.2, 0.5], c: C('#ffd8a0', 0.5), r: 4 }],
    fog: { col: C('#2a2018'), d: 0.008, start: 12 }, clear: C('#2a2018'),
    post: { exposure: 1.05, bloom: 0.8, th: 0.9, vig: 0.45, warm: 0.15, sat: 1.05, fade: fadeIO(t, dur) },
  };
}

Object.assign(SCENES, { cinema: sceneCinema, barbershop: sceneBarber, elevator: sceneElevator, scooter: sceneScooter, waterfall: sceneWaterfall, harbor: sceneHarbor, wedding: sceneWedding });
