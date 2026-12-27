'use strict';
// Week 2026-12-28 scenes: taxi, clock_shop, tent, metro_platform, window_rain, oasis, parking
let T11 = null;
const T11C = {};
function t11Cached(key, w, h, fn) { if (!T11C[key]) T11C[key] = texFromCanvas(mkCanvas(w, h, fn)); return T11C[key]; }
function ensureT11() {
  ensureT10(); if (T11) return; T11 = {};
  // clock faces without hands (hands are 3D so they move)
  const face = (bg, ink, roman) => texFromCanvas(mkCanvas(128, 128, (g, w, h) => {
    g.fillStyle = bg; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 3; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.stroke();
    const R = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; if (roman) txt(g, R[i], 64 + Math.sin(a) * 44, 64 - Math.cos(a) * 44, 11, ink, 'center', 600); else { g.fillStyle = ink; g.fillRect(64 + Math.sin(a) * 48 - 2.5, 64 - Math.cos(a) * 48 - 2.5, 5, 5); } }
  }));
  T11.faceW = face('#f4ecd8', '#2a2018', true); T11.faceC = face('#fffaf0', '#1a1a1a', false); T11.faceG = face('#e8d8a8', '#3a2a10', true);
  T11.tick = texFromCanvas(mkCanvas(128, 128, (g, w, h) => { g.fillStyle = '#c8a050'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#fbf6e8'; g.beginPath(); g.arc(64, 64, 54, 0, 7); g.fill(); for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2, l = i % 5 ? 4 : 9; g.strokeStyle = '#2a2018'; g.lineWidth = i % 5 ? 1 : 2.5; g.beginPath(); g.moveTo(64 + Math.sin(a) * 50, 64 - Math.cos(a) * 50); g.lineTo(64 + Math.sin(a) * (50 - l), 64 - Math.cos(a) * (50 - l)); g.stroke(); } }));
  T11.canvas = texFromCanvas(mkCanvas(128, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 1; for (let x = 0; x < w; x += 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 4) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 60, w, 4); }), true);
  T11.metroTiles = texFromCanvas(mkCanvas(128, 128, (g, w, h) => { g.fillStyle = '#e8ece8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8c0bc'; g.lineWidth = 2; for (let y = 0; y <= h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (y / 16) % 2 ? 0 : 16; x < w; x += 32) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 16); g.stroke(); } } noiseFillOver(g, w, h, 0.05, 3); }), true);
  T11.poster = texFromCanvas(mkCanvas(256, 160, (g, w, h) => { const P = [['#1a4ad0', 'VOYAGE', '-40%'], ['#d8262a', 'NOUVEAU', 'iPHONE'], ['#2a8a4a', 'CONCERT', 'SAMEDI']]; for (let i = 0; i < 3; i++) { const x = i * (w / 3); g.fillStyle = '#f0f0f0'; g.fillRect(x + 4, 4, w / 3 - 8, h - 8); g.fillStyle = P[i][0]; g.fillRect(x + 8, 8, w / 3 - 16, h * 0.55); txt(g, P[i][1], x + w / 6, h * 0.72, 14, '#1a1a1a', 'center', 700); txt(g, P[i][2], x + w / 6, h * 0.32, 20, '#ffffff', 'center', 700); } }));
  T11.concrete = texFromCanvas(mkCanvas(128, 128, (g, w, h) => { g.fillStyle = '#9a9a98'; g.fillRect(0, 0, w, h); noiseFillOver(g, w, h, 0.12, 13); g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); }), true);
  T11.exit = texFromCanvas(mkCanvas(128, 48, (g, w, h) => { g.fillStyle = '#0a8a3a'; g.fillRect(0, 0, w, h); txt(g, '🚶 SORTIE', w / 2, h / 2 + 1, 20, '#ffffff', 'center', 700); }));
  T11.palm = texFromCanvas(mkCanvas(64, 64, (g, w, h) => { g.fillStyle = '#8a6a44'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5a4428'; g.lineWidth = 3; for (let y = 4; y < h; y += 10) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 5); g.stroke(); } }), true);
  T11.wet = texFromCanvas(mkCanvas(256, 512, (g, w, h) => { g.clearRect(0, 0, w, h); const r = rnd(17); for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h, s = 1 + r() * 3.5; g.fillStyle = 'rgba(220,235,255,0.55)'; g.beginPath(); g.ellipse(x, y, s, s * 1.2, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(x - s * 0.3, y - s * 0.5, 1, 1); } }));
}
function t11Board(s, sub) { return t11Cached('board:' + s + sub, 512, 160, (g, w, h) => {
  g.fillStyle = '#06080c'; g.fillRect(0, 0, w, h); g.shadowColor = '#ffb020'; g.shadowBlur = 10;
  txt(g, 'M 4', 22, 44, 34, '#ffffff', 'left', 700); txt(g, sub, 96, 44, 30, '#ffc040', 'left', 600); txt(g, s, w - 22, 44, 40, '#ffc040', 'right', 700);
  txt(g, 'Suivant', 96, 112, 26, '#c89030', 'left', 500); txt(g, s === '0 min' ? '—' : '9 min', w - 22, 112, 30, '#c89030', 'right', 600); g.shadowBlur = 0;
}); }
function t11Pillar(s) { return t11Cached('pil:' + s, 128, 128, (g, w, h) => { g.fillStyle = '#e8c020'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14); txt(g, s, w / 2, h / 2 + 2, 54, '#1a1a1a', 'center', 700); }); }
function t11Meter(s) { return t11Cached('meter:' + s, 256, 96, (g, w, h) => { g.fillStyle = '#0a0404'; g.fillRect(0, 0, w, h); g.shadowColor = '#ff3a2a'; g.shadowBlur = 10; txt(g, s, w - 16, h / 2 + 4, 56, '#ff4a32', 'right', 700); txt(g, '€', 16, h / 2 + 4, 34, '#ff4a32', 'left', 600); g.shadowBlur = 0; txt(g, 'TARIF 2', 18, 14, 13, '#c8a040', 'left', 600); }); }
function t11Gps(t) { return t11Cached('gps', 256, 160, (g, w, h) => {
  g.fillStyle = '#1a2230'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a4658'; g.lineWidth = 6; for (const [a, b, c, d] of [[0, 40, 256, 70], [60, 0, 90, 160], [170, 0, 140, 160], [0, 120, 256, 110]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  g.strokeStyle = '#3a9aff'; g.lineWidth = 7; g.beginPath(); g.moveTo(128, 150); g.lineTo(120, 90); g.lineTo(150, 60); g.lineTo(240, 52); g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(128, 128); g.lineTo(118, 148); g.lineTo(138, 148); g.fill(); g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(0, 0, w, 26); txt(g, '12 min · 4,8 km', 10, 13, 15, '#ffffff', 'left', 600);
}); }
// 3D hand for a clock face (angle a in radians, clockwise from 12)
function t11Hand(objs, M, a, len, wd, col, z) { objs.push(G(M, M4.mul(M4.trs([0, 0, z || 0.01], [0, 0, -a]), M4.trs([0, len * 0.4, 0], [0, 0, 0], [wd, len, 0.006])), 'box', col, { noShadow: true })); }

// ---------- TAXI AT NIGHT (back seat: driver from behind, running meter, city lights sliding past, rain) ----------
function sceneTaxi(t, dur, o) {
  ensureT11(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1);
  const rain = o.rain !== false, dawn = o.time === 'dawn';
  const sp = 9, off = t * sp; // the world slides towards +z
  // car interior: back seat, front seats, dashboard, roof, pillars
  const trim = C('#3a3a40'), seatC = C('#4a4a54');
  objs.push(B([0, 0.3, 1.25], [1.6, 0.5, 0.7], seatC), B([0, 0.85, 1.6], [1.6, 0.8, 0.2], seatC));
  objs.push(B([0, 1.62, -0.3], [1.7, 0.06, 3.2], C('#8a8a90'), { tex: T.fabric }));
  for (const sx of [-1, 1]) {
    objs.push(B([sx * 0.38, 0.55, -0.25], [0.55, 0.12, 0.55], seatC), O('box', [sx * 0.4, 0.8, 0.06], [0.1, 0, 0], [0.5, 0.52, 0.14], seatC), B([sx * 0.4, 1.2, 0.1], [0.24, 0.15, 0.1], seatC));
    objs.push(seg(M4.ident(), [sx * 0.4, 1.06, 0.08], [sx * 0.4, 1.12, 0.08], [0.02, 0.02], C('#888')));
    objs.push(B([sx * 0.84, 0.75, 0.4], [0.06, 0.6, 2.6], trim)); // door panels
    objs.push(seg(M4.ident(), [sx * 0.8, 1.05, -1.05], [sx * 0.7, 1.6, -0.55], [0.07, 0.09], trim), seg(M4.ident(), [sx * 0.82, 1.05, 0.55], [sx * 0.78, 1.6, 0.6], [0.09, 0.09], trim));
  }
  objs.push(B([0, 0.9, -1.0], [1.7, 0.25, 0.5], C('#1e1e22')), O('box', [0, 1.04, -1.2], [0.5, 0, 0], [1.7, 0.05, 0.4], C('#1e1e22')));
  // driver from behind: shoulders, neck, head with short hair + cap
  const dx = -0.38, sway = Math.sin(t * 0.6) * 0.01;
  objs.push(B([dx + sway, 1.2, -0.02], [0.5, 0.32, 0.26], C('#5a7a9a')), B([dx + sway, 1.42, -0.03], [0.12, 0.12, 0.12], C('#8d5a3b')));
  objs.push(O('sph', [dx + sway, 1.5, -0.05], [0, 0, 0], [0.2, 0.23, 0.21], C('#8d5a3b')), O('sph', [dx + sway, 1.54, -0.02], [0, 0, 0], [0.21, 0.2, 0.2], C('#2a2018')), B([dx + sway + 0.1, 1.48, -0.05], [0.03, 0.07, 0.04], C('#8d5a3b')));
  // steering wheel + hands at 10-and-2 (seen through the gap)
  const WM = M4.trs([dx, 1.08, -0.62], [-0.4, 0, 0]); const turn = Math.sin(t * 0.35) * 0.12;
  for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2 + turn, b = (i + 1) / 14 * PI * 2 + turn; objs.push(seg(WM, [Math.cos(a) * 0.18, Math.sin(a) * 0.18, 0], [Math.cos(b) * 0.18, Math.sin(b) * 0.18, 0], [0.03, 0.03], C('#141416'))); }
  // taxi meter on the dashboard + GPS
  const fare = (o.meter != null ? o.meter : 7.2) + t * 0.11; const fs = fare.toFixed(2).replace('.', ',');
  objs.push(B([0.08, 1.06, -0.83], [0.32, 0.12, 0.1], C('#0e0e10')), O('plane', [0.08, 1.06, -0.777], [-0.15, 0, 0], [0.28, 0.1, 1], [1.4, 1.4, 1.4], { mode: 1, tex: t11Meter(fs), noShadow: true }));
  objs.push(B([0.42, 1.18, -0.86], [0.3, 0.2, 0.03], C('#0e0e10')), O('plane', [0.42, 1.18, -0.843], [-0.2, 0, 0], [0.27, 0.17, 1], [1.1, 1.1, 1.1], { mode: 1, tex: t11Gps(), noShadow: true }));
  // road + lane marks + sidewalks + buildings with lit windows + lamp posts
  objs.push(B([0, -0.06, -40], [9, 0.1, 100], C(rain ? '#1a1c22' : '#24262c'), { tex: T.asphalt, uvr: [0, -off / 8, 3, 12] }));
  for (let i = 0; i < 14; i++) { const z = mod(-i * 6 + off, 84) - 80; objs.push(B([1.3, 0.0, z], [0.12, 0.01, 2.4], C('#e8e8e0', rain ? 1.4 : 1))); }
  const r = rnd(4);
  for (const sx of [-1, 1]) {
    objs.push(B([sx * 6, 0.05, -40], [3, 0.2, 100], C('#4a4a50')));
    for (let i = 0; i < 12; i++) {
      const L = 8 + r() * 4, z = mod(-i * 9 + off * 1.0, 108) - 100, h = 8 + r() * 10;
      objs.push(B([sx * 9.5, h / 2, z], [3, h, L - 0.4], C('#1a1c24')), O('plane', [sx * 7.98, h / 2, z], [0, -sx * PI / 2, 0], [L - 0.6, h, 1], [1.1, 1.1, 1.1], { mode: 1, tex: T6.winNight, uvr: [0, 0, L / 4, h / 4], noShadow: true }));
      if (i % 3 === 0) { const nc = ['#ff3a6a', '#3ad8ff', '#ffb020', '#7aff6a'][(i / 3 + (sx > 0 ? 1 : 0)) % 4]; objs.push(B([sx * 7.9, 3.2, z], [0.08, 0.5, 2.2], C(nc, 5), { mode: 1, noShadow: true }), O('plane', [sx * 7.6, 3.2, z], [0, -sx * PI / 2, 0], [4, 2.2, 1], C(nc, 0.25), { additive: true, mode: 3, tex: T.glow, noShadow: true })); }
    }
  }
  const lampZ = [];
  for (let i = 0; i < 6; i++) { const z = mod(-i * 16 + off, 96) - 90; lampZ.push(z); for (const sx of [-1, 1]) objs.push(B([sx * 4.9, 2.6, z + sx * 8], [0.12, 5.2, 0.12], C('#2a2a2e')), B([sx * 4.3, 5.2, z + sx * 8], [1.3, 0.1, 0.12], C('#2a2a2e')), O('sph', [sx * 3.8, 5.1, z + sx * 8], [0, 0, 0], [0.4, 0.18, 0.3], C('#ffc890', 6), { mode: 1 }), O('plane', [sx * 3.8, 4.9, z + sx * 8], [0, 0, 0], [3, 2, 1], C('#ffb070', 0.15), { additive: true, mode: 3, tex: T.glow, noShadow: true })); }
  // car ahead (tail lights) + oncoming headlights
  t7Car(objs, 0.2, -16 + Math.sin(t * 0.3) * 2, -1, '#3a3a44', true);
  for (let i = 0; i < 2; i++) t7Car(objs, -2.4, mod(-60 + i * 45 + t * 22, 90) - 80, 1, ['#d8d8dc', '#8a1a1a'][i], true);
  // rain on the windscreen + falling outside
  if (rain) {
    const rd = rnd(21);
    for (let i = 0; i < 60; i++) { const u = (rd() - 0.5) * 1.5, v = mod(rd() - t * (0.05 + rd() * 0.15), 1); objs.push(O('sph', [u, lerp(1.04, 1.56, v), lerp(-1.26, -0.8, v)], [0.8, 0, 0], [0.012, 0.016, 0.004], C('#d8e8ff', 1.4), { additive: true, mode: 3, noShadow: true })); }
    rainAround(objs, { pos: [0, 0, -8] }, t, 140, { v: 9, r: 8, seed: 5, k: 0.5 });
  }
  // camera: back seat, slightly right, gazing at the road and the city
  const look = Math.sin(t * 0.18) * 0.6;
  const cam = { pos: [-0.02, 1.42 + Math.sin(t * 2.1) * 0.004, 1.05], target: [lerp(-0.1, 2.0, Math.max(0, look)), 1.12, -8], up: [0, 1, 0], fov: 56, far: 400 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (o.phone) objs.push(...povArm(CW, [0.3, -0.6, 0.05], [0.12, -0.3, -0.42], POV_SLEEVE(), POV_SKIN()), ...phone(CW, [0.1, -0.22, -0.45], [0.35, 0, 0], T.scrFeed, [0, 0.8 - ((t * 0.06) % 0.8), 1, 0.125], 1.2));
  const lampNear = lampZ.reduce((a, z) => Math.max(a, 1 - Math.abs(z + 2) / 10), 0);
  objs.push(skyDome(cam));
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C(dawn ? '#6a7aa0' : '#3a4870', dawn ? 0.6 : 0.5), gnd: C('#2a2a30', 0.3) },
    pls: [{ p: [0.08, 1.1, -0.7], c: C('#ff4a32', 0.5), r: 1.2 }, { p: [0, 2.5, -1.5], c: C('#ffc890', 0.5 + 1.5 * lampNear), r: 4 }, { p: [0.0, 1.5, 0.45], c: C('#ffe8c8', 0.9), r: 2.4 }, { p: [-0.3, 1.5, -0.6], c: C('#a0b0d0', 0.6), r: 1.4 }, { p: [0, 1, -14], c: C('#ff3a2a', 1.2), r: 7 }, { p: [-6, 3, -10], c: C('#ff3a8a', 0.8), r: 9 }, { p: [6, 3, -6], c: C('#3ad8ff', 0.8), r: 9 }],
    sky: dawn ? { top: C('#2a3a6a'), hor: C('#c88a7a') } : { top: C('#05060c'), hor: C('#2a2030') },
    fog: { col: dawn ? C('#6a6070') : C('#1a1a2a'), d: rain ? 0.015 : 0.01, start: 15 }, clear: C('#0a0a10'),
    post: { exposure: 1.35, bloom: 0.85, th: 0.85, vig: 0.55, warm: 0.05, sat: 1.05, fade: fadeIO(t, dur) },
  };
}

// ---------- CLOCK SHOP (wall of ticking clocks, pendulums, watchmaker, POV hands with an open pocket watch) ----------
function sceneClockShop(t, dur, o) {
  ensureT11(); o = o || {}; const objs = []; const day = o.time === 'day';
  const stopT = o.stop == null || o.stop === false ? 1e9 : o.stop * dur; const tc = Math.min(t, stopT); // time freezes at stop
  room(objs, 5.4, 5, 3.0, C('#6a4a34'), T.wood, C('#7a5a40'));
  objs.push(B([0, 1.5, -3.93], [5.4, 3.0, 0.05], C('#5a3a28'), { tex: T.wood, uvr: [0, 0, 3, 2] }));
  const r = rnd(41); const faces = [T11.faceW, T11.faceC, T11.faceG]; const frames = ['#4a2a18', '#8a6a3a', '#2a1a10', '#b08a4a', '#6a3a20'];
  // wall of clocks (round, square, octagonal) with moving hands
  for (let row = 0; row < 4; row++) for (let i = 0; i < 7; i++) {
    const x = -2.25 + i * 0.75 + (row % 2) * 0.32 + (r() - 0.5) * 0.12, y = 0.95 + row * 0.55 + (r() - 0.5) * 0.08; if (x > 2.5) continue;
    const s = 0.2 + r() * 0.13, kind = (r() * 3) | 0, fr = C(frames[(r() * 5) | 0]);
    const M = M4.trs([x, y, -3.86], [0, 0, 0]);
    if (kind === 0) objs.push(G(M, M4.trs([0, 0, 0], [PI / 2, 0, 0], [s * 2.2, 0.06, s * 2.2]), 'cyl', fr));
    else if (kind === 1) objs.push(G(M, M4.trs([0, 0, 0], [0, 0, 0], [s * 2.2, s * 2.2, 0.06]), 'box', fr));
    else objs.push(G(M, M4.trs([0, 0, 0], [PI / 2, PI / 8, 0], [s * 2.25, 0.06, s * 2.25]), 'cyl6', fr));
    objs.push(G(M, M4.trs([0, 0, 0.035], [0, 0, 0], [s * 1.85, s * 1.85, 1]), 'plane', [1, 1, 1], { tex: faces[(r() * 3) | 0], noShadow: true }));
    const base = r() * 43200, rate = 1 + (r() < 0.2 ? 40 : 0); const sec = base + tc * rate;
    t11Hand(objs, M, (sec / 43200) * PI * 2, s * 0.5, 0.022, C('#1a1410'), 0.045); t11Hand(objs, M, (sec / 3600) * PI * 2, s * 0.72, 0.015, C('#1a1410'), 0.05);
    if (r() < 0.5) t11Hand(objs, M, Math.floor(sec) / 60 * PI * 2, s * 0.8, 0.006, C('#a82a1a'), 0.055);
  }
  // two tall pendulum clocks against the side walls
  for (const sx of [-1, 1]) {
    const x = sx * 2.35, z = -2.4; const yaw = sx * -PI / 2;
    objs.push(O('box', [x, 1.1, z], [0, yaw, 0], [0.55, 2.2, 0.35], C('#4a2a16')), O('box', [x, 2.35, z], [0, yaw, 0], [0.62, 0.35, 0.38], C('#5a341c')));
    const FM = M4.trs([x - sx * 0.18, 1.9, z], [0, yaw, 0]);
    objs.push(G(FM, M4.trs([0, 0, 0], [0, 0, 0], [0.42, 0.42, 1]), 'plane', [1, 1, 1], { tex: T11.faceW, noShadow: true }));
    t11Hand(objs, FM, (tc / 3600 + 3.2) * PI / 6, 0.12, 0.02, C('#1a1410')); t11Hand(objs, FM, (tc / 60 + 0.4) * PI * 2 / 60 * 60 / 60, 0.17, 0.014, C('#1a1410'));
    const sw = Math.sin(tc * PI + (sx > 0 ? 0 : 1.5)) * 0.2;
    objs.push(G(FM, M4.mul(M4.trs([0, -0.3, 0.02], [0, 0, sw]), M4.trs([0, -0.45, 0], [0, 0, 0], [0.015, 0.9, 0.01])), 'box', C('#c8a050', 1.2)), G(FM, M4.mul(M4.trs([0, -0.3, 0.02], [0, 0, sw]), M4.trs([0, -0.92, 0], [PI / 2, 0, 0], [0.16, 0.02, 0.16])), 'cyl', C('#d8b060', 1.3)));
    objs.push(G(FM, M4.trs([0, -0.75, 0.04], [0, 0, 0], [0.36, 1.0, 1]), 'plane', C('#a8c0d0', 0.12), { additive: true, mode: 3, noShadow: true }));
  }
  // side shelves with small clocks
  for (const sx of [-1, 1]) for (let s = 0; s < 3; s++) { const y = 1.0 + s * 0.6; objs.push(B([sx * 2.55, y, -0.6], [0.3, 0.04, 1.8], C('#5a3a24'))); for (let i = 0; i < 3; i++) { const z = -1.2 + i * 0.6, M = M4.trs([sx * 2.5, y + 0.15, z], [0, sx * -PI / 2 + sx * 0.3, 0]); objs.push(G(M, M4.trs([0, 0, -0.04], [0, 0, 0], [0.22, 0.26, 0.08]), 'box', C(frames[(s + i) % 5])), G(M, M4.trs([0, 0.01, 0.001], [0, 0, 0], [0.17, 0.17, 1]), 'plane', [1, 1, 1], { tex: T11.faceC, noShadow: true })); t11Hand(objs, M, (tc / 3600 + s + i) * PI / 6 * 12, 0.06, 0.008, C('#1a1410'), 0.006); } }
  // counter with the watchmaker (old man, bent over his work, loupe)
  objs.push(B([1.3, 0.5, -2.7], [2.0, 1.0, 0.7], C('#4a2e1c'), { tex: T.wood }), B([1.3, 1.02, -2.7], [2.1, 0.05, 0.8], C('#6a4a30')));
  objs.push(...person(M4.trs([1.5, 0, -3.25], [0, 0, 0]), { skin: '#a8714c', shirt: '#6a5a4a', pants: '#3a3a40', hair: '#d8d4cc', bow: 0.35, armL: 1.1, armR: 1.2 + Math.sin(t * 2) * 0.05, face: 'flat' }));
  objs.push(B([1.5, 1.95 - 0.12, -3.0], [0.43, 0.04, 0.43], C('#e8e4dc')));
  objs.push(B([1.2, 1.3, -2.6], [0.06, 0.5, 0.06], C('#2a2a2a')), O('cone', [1.2, 1.55, -2.55], [0.6, 0, 0], [0.18, 0.14, 0.18], C('#2a5a3a')));
  // workbench in front of us: mat, tools, lamp
  objs.push(B([0, 0.76, -0.75], [1.5, 0.05, 0.7], C('#5a3a24'), { tex: T.wood }), B([0, 0.79, -0.72], [0.7, 0.01, 0.45], C('#2a4a3a')));
  for (let i = 0; i < 5; i++) objs.push(O('box', [-0.5 + i * 0.04, 0.8, -0.82], [0, 0.1 * i, 0], [0.012, 0.006, 0.16], C('#b8bcc4', 1.2)));
  for (let i = 0; i < 6; i++) objs.push(O('cyl', [0.42 + (i % 3) * 0.05, 0.8, -0.95 + ((i / 3) | 0) * 0.05], [0, 0, 0], [0.035, 0.01, 0.035], C(i % 2 ? '#c8a050' : '#d8d8dc', 1.2)));
  objs.push(B([-0.55, 0.8, -1.0], [0.1, 0.04, 0.1], C('#2a2a2a')), seg(M4.ident(), [-0.55, 0.82, -1.0], [-0.42, 1.25, -0.95], [0.02, 0.02], C('#2a2a2a')), seg(M4.ident(), [-0.42, 1.25, -0.95], [-0.22, 1.18, -0.8], [0.02, 0.02], C('#2a2a2a')), O('cone', [-0.2, 1.14, -0.78], [0, 0, 0], [0.13, 0.1, 0.13], C('#2a5a3a')), O('sph', [-0.2, 1.1, -0.78], [0, 0, 0], [0.05, 0.03, 0.05], C('#fff0c8', 4), { mode: 1 }));
  // camera: seated at the bench, looking at the watch then up at the wall
  const lookUp = sstep(0.45, 0.75, t / dur);
  const cam = { pos: [0.02, 1.32, 0.15], target: [0, lerp(0.75, 1.75, lookUp), lerp(-0.9, -3.8, lookUp)], up: [0, 1, 0], fov: 62 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (o.hands !== false) {
    // open pocket watch held in both hands (in world space, on the bench)
    const WP = [0.02, 0.88 + lookUp * 0.05, -0.55], WM = M4.trs(WP, [-1.05, 0, 0]);
    objs.push(G(WM, M4.trs([0, 0, 0], [PI / 2, 0, 0], [0.14, 0.03, 0.14]), 'cyl', C('#d8b060', 1.25)), G(WM, M4.trs([0, 0, 0.016], [0, 0, 0], [0.12, 0.12, 1]), 'plane', [1, 1, 1], { tex: T11.tick, noShadow: true }));
    objs.push(G(WM, M4.trs([0, 0.085, -0.03], [0.9, 0, 0], [0.14, 0.004, 0.14]), 'box', C('#c8a050', 1.2)), G(WM, M4.trs([0, 0.082, 0], [PI / 2, 0, 0], [0.02, 0.03, 0.02]), 'cyl', C('#c8a050', 1.2)));
    t11Hand(objs, WM, (tc / 43200 + 0.3) * PI * 2, 0.035, 0.006, C('#1a1410'), 0.02); t11Hand(objs, WM, (tc / 3600 + 0.85) * PI * 2, 0.048, 0.004, C('#1a1410'), 0.022); t11Hand(objs, WM, Math.floor(tc) / 60 * PI * 2, 0.052, 0.002, C('#a82a1a'), 0.024);
    for (const sx of [-1, 1]) { const hp = [WP[0] + sx * 0.1, WP[1] - 0.03, WP[2] + 0.02]; objs.push(seg(M4.ident(), add(cam.pos, [sx * 0.2, -0.5, -0.12]), hp, [0.065, 0.07], POV_SLEEVE()), O('box', hp, [-0.3, 0, sx * 0.5], [0.07, 0.045, 0.1], POV_SKIN())); }
  }
  // street window (left) with evening or day light
  objs.push(O('plane', [-2.66, 1.7, -1.6], [0, PI / 2, 0], [1.0, 1.2, 1], [1, 1, 1], { mode: 1, tex: day ? T6.winDay : T6.winNight, noShadow: true }));
  const stopped = t > stopT;
  return {
    objs, cam, sun: { dir: [0.6, -0.5, -0.3], col: day ? C('#fff0d8', 0.7) : [0, 0, 0], on: day, center: [0, 1, -2], ext: 4 },
    hemi: { sky: C('#d8b090', 0.42), gnd: C('#3a2418', 0.3) },
    pls: [{ p: [-0.2, 1.05, -0.78], c: C('#ffe0a8', 1.8), r: 1.8 }, { p: [0, 2.7, -2.6], c: C('#ffc880', 1.7), r: 4.2 }, { p: [1.2, 1.5, -2.5], c: C('#ffd090', 0.6), r: 1.5 }, { p: [-2.2, 1.8, -1.5], c: day ? C('#e0ecff', 0.8) : C('#6a80c0', 0.3), r: 3 }, { p: [0, 2.0, 0.6], c: C('#ffd8a8', 0.5), r: 3 }],
    fog: { col: C('#1a120c'), d: 0.0, start: 50 }, clear: C('#1a120c'),
    post: { exposure: 1.05, bloom: 0.55, th: 1.0, vig: 0.6, warm: 0.2, sat: stopped ? 0.85 : 1.05, fade: fadeIO(t, dur) },
  };
}

// ---------- TENT AT DAWN (inside a camping tent: lantern, sleeping bag; the door unzips onto a lake and mountains) ----------
function sceneTent(t, dur, o) {
  ensureT11(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1);
  const rain = !!o.rain, night = o.time === 'night';
  const openT = o.open === false ? -1 : (o.open != null ? o.open : 0.35) * dur; const op = openT < 0 ? 0 : sstep(openT, openT + 2.2, t);
  const TW = 1.1, TH = 1.35, Z0 = 1.4, Z1 = -1.5; const L = Z0 - Z1, zc = (Z0 + Z1) / 2; const ang = Math.atan2(TH, TW), sl = Math.hypot(TW, TH);
  const cv = C(night ? '#c86a2a' : '#e8782a');
  // canvas walls (two slanted panels) + back wall strips
  for (const sx of [-1, 1]) objs.push(O('box', [sx * TW / 2, TH / 2, zc], [0, 0, sx * (PI / 2 - ang)], [0.02, sl, L], cv, { tex: T11.canvas, uvr: [0, 0, 6, 3] }));
  const strips = 10;
  for (let i = 0; i < strips; i++) { const y = (i + 0.5) / strips * TH, w = 2 * TW * (1 - y / TH) + 0.04; objs.push(B([0, y, Z0 + 0.01], [w, TH / strips + 0.005, 0.02], scl(cv, 0.8))); }
  // front door: strips split in halves that roll away to the sides
  for (let i = 0; i < strips; i++) {
    const y = (i + 0.5) / strips * TH, w = 2 * TW * (1 - y / TH) + 0.04, hw = w / 2 * (1 - op);
    if (hw > 0.005) for (const sx of [-1, 1]) objs.push(B([sx * (w / 2 - hw / 2), y, Z1], [hw, TH / strips + 0.005, 0.02], scl(cv, 1.05), { tex: T11.canvas, uvr: [0, 0, 1, 0.2] }));
  }
  if (op > 0.02) for (const sx of [-1, 1]) { const y = 0.45; objs.push(O('cyl', [sx * (TW * 0.62), y, Z1 + 0.02], [0, 0, sx * (PI / 2 - ang) * 0], [0.08 * op, 0.8, 0.08 * op], scl(cv, 0.9))); }
  objs.push(seg(M4.ident(), [0, TH, Z1], [0, TH, Z0], [0.03, 0.03], C('#3a3a3a'))); // ridge pole
  // floor: groundsheet, sleeping bag, pillow, backpack, boots, lantern, folded prayer mat
  objs.push(B([0, 0.01, zc], [2 * TW, 0.02, L], C('#3a4a3a')));
  objs.push(B([0.25, 0.08, 0.5], [0.7, 0.14, 1.8], C('#2a4a8a'), { tex: T.fabric }), O('cyl', [0.25, 0.14, -0.2], [0, 0, PI / 2], [0.32, 0.72, 0.2], C('#2a4a8a')), B([0.25, 0.1, 1.15], [0.5, 0.14, 0.3], C('#e8e4dc')));
  objs.push(B([-0.62, 0.3, 0.6], [0.4, 0.55, 0.3], C('#5a6a2a')), B([-0.62, 0.6, 0.6], [0.36, 0.1, 0.28], C('#4a5a24')), B([-0.62, 0.3, 0.76], [0.25, 0.25, 0.05], C('#4a5a24')));
  for (const sx of [-1, 1]) objs.push(B([-0.55 + sx * 0.08, 0.07, -1.1], [0.11, 0.14, 0.26], C('#4a3424')));
  objs.push(O('cyl', [-0.35, 0.12, -0.6], [0, 0, 0], [0.07, 0.24, 0.07], C('#4a8ad0')));
  objs.push(B([-0.15, 0.04, -0.9], [0.5, 0.05, 0.25], C('#2f6a5a'), { tex: T.rug }));
  const lanOn = night ? 1 : 1 - 0.7 * op, lp = [0.0, TH - 0.28, 0.1], swl = Math.sin(t * 0.9) * 0.03;
  objs.push(seg(M4.ident(), [0, TH, 0.1], add(lp, [swl, 0.1, 0]), [0.008, 0.008], C('#222')), O('cyl', add(lp, [swl, 0, 0]), [0, 0, 0], [0.1, 0.15, 0.1], C('#ffd890', 0.6 + 1.0 * lanOn), { mode: 1 }), O('cyl', add(lp, [swl, 0.09, 0]), [0, 0, 0], [0.11, 0.03, 0.11], C('#2a2a2a')), O('plane', add(lp, [swl, 0, 0.1]), [0, 0, 0], [0.8, 0.8, 1], C('#ffc070', 0.25 * lanOn), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // outside: meadow, lake, pines, mountains, sunrise
  objs.push(B([0, -0.06, -40], [200, 0.1, 80], C(night ? '#1a2a1a' : '#4a6a3a'), { tex: T5.grass, uvr: [0, 0, 60, 30] }));
  const lakeC = night ? C('#1a2a4a', 0.8) : rain ? C('#6a7a8a') : C('#8ab0d0', 1.1);
  objs.push(B([0, -0.03, -45], [120, 0.04, 50], lakeC, { mode: 1, noShadow: true }));
  const sunD = norm([0.15, lerp(0.02, 0.08, k), -1]);
  if (!night && !rain) objs.push(O('plane', [sunD[0] * 60, 0.0, -40], [-PI / 2, 0, 0], [6, 30, 1], C('#ffd0a0', 0.8), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  const r = rnd(3);
  for (let i = 0; i < 40; i++) { const x = (r() - 0.5) * 70, z = -20 - r() * 6 - (Math.abs(x) < 8 ? 50 : 0), h = 3 + r() * 4; if (Math.abs(x) < 6 && z > -30) continue; objs.push(O('cone', [x, h / 2, z], [0, r(), 0], [h * 0.4, h, h * 0.4], C(night ? '#0e1a14' : '#1e3a2a')), O('cone', [x, h * 0.85, z], [0, r(), 0], [h * 0.28, h * 0.6, h * 0.28], C(night ? '#12201a' : '#284a34'))); }
  for (let i = 0; i < 8; i++) { const x = -150 + i * 42 + r() * 10, h = 40 + r() * 30; objs.push(O('cone', [x, h / 2 - 2, -110 - r() * 20], [0, r(), 0], [60, h, 40], C(night ? '#141a2a' : '#5a6a8a')), O('cone', [x, h - 2 - h * 0.12, -110 - r() * 20 + 0], [0, r(), 0], [60 * 0.26, h * 0.26, 40 * 0.26], C(night ? '#3a4460' : '#f0e8e8'))); }
  for (let i = 0; i < 6; i++) { const u = mod(t * 0.03 + i / 6, 1); objs.push(O('plane', [-30 + u * 60, 1.2, -24 - i * 3], [0, 0, 0], [18, 2.5, 1], C('#ffffff', night ? 0.03 : 0.12 * (1 - Math.abs(u - 0.5) * 2)), { additive: true, mode: 3, tex: T.soft, noShadow: true })); }
  // camera: sitting up in the sleeping bag, looking at the door
  const cam = { pos: [0.22 + Math.sin(t * 0.5) * 0.01, 0.78 + Math.sin(t * 0.8) * 0.004, 0.9], target: [0.02, lerp(0.55, 0.75, op), -3], up: [0, 1, 0], fov: 66, far: 800 };
  if (!night && !rain) objs.push(O('sph', add(cam.pos, scl(sunD, 500)), [0, 0, 0], [16, 16, 16], C('#fff0c8', 5), { mode: 1, noShadow: true }), O('plane', add(cam.pos, scl(sunD, 520)), dirRot(scl(sunD, -1)), [300, 160, 1], C('#ffa060', 0.45), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  if (night) { skyStars(objs, cam, t, 1); skyMoon(objs, cam, norm([-0.3, 0.35, -1]), C('#050818')); }
  if (rain) {
    rainAround(objs, { pos: [0, 0, -6] }, t, 160, { v: 8, r: 8, seed: 9, k: 0.45, cover: (x, y, z) => Math.abs(x) < TW + 0.2 && z > Z1 - 0.2 && z < Z0 + 0.2 });
    const rd = rnd(7); for (let i = 0; i < 40; i++) { const sx = rd() < 0.5 ? -1 : 1, u = rd(), z = lerp(Z1 + 0.1, Z0 - 0.1, rd()), ph = mod(t * 0.3 + rd(), 1); objs.push(O('sph', [sx * (TW / 2 * (1 - u) + 0.0) - sx * 0.02, TH * u, z], [0, 0, 0], [0.012, 0.03, 0.012], C('#000000', 1), { alpha: 0.3 * (1 - ph), noShadow: true })); }
  }
  objs.push(skyDome(cam));
  const sunCol = night ? C('#6a7aa0', 0.2) : rain ? C('#a8b0c0', 0.5) : C('#ffb070', 1.6);
  return {
    objs, cam, sun: { dir: scl(sunD, -1), col: sunCol, center: [0, 0.7, zc], ext: 3 },
    hemi: { sky: night ? C('#3a4a7a', 0.25) : rain ? C('#a0a8b8', 0.55) : C('#ffc8a0', 0.55), gnd: C('#3a3020', 0.3) },
    pls: [{ p: add(lp, [0, -0.15, 0]), c: C('#ffc070', 1.4 * lanOn), r: 2.2 }, { p: [0, 0.8, Z1 + 0.4], c: night ? C('#5a6a9a', 0.2 * op) : C('#ffb880', 1.3 * (0.35 + 0.65 * op)), r: 2.8 }, { p: [0, 1.0, 0.4], c: scl(cv, 0.35 * (night ? 0.3 : 1)), r: 2.5 }],
    sky: night ? { top: C('#040616'), hor: C('#141c3a') } : rain ? { top: C('#5a6474'), hor: C('#a8b0bc') } : { top: lerp3(C('#3a4a8a'), C('#5a80c0'), k), hor: C('#ffb080') },
    fog: { col: night ? C('#141c3a') : rain ? C('#a8b0bc') : C('#ffc8a8'), d: rain ? 0.012 : 0.0025, start: 25 }, clear: C('#ffc8a8'),
    post: { exposure: night ? 1.15 : 1.0, bloom: 0.6, th: 1.0, vig: 0.5, warm: night ? 0.05 : 0.15, sat: 1.05, fade: fadeIO(t, dur) },
  };
}

// ---------- METRO PLATFORM (underground station: tiled vault, countdown board, waiting people, train arrives) ----------
function sceneMetroPlatform(t, dur, o) {
  ensureT11(); o = o || {}; const objs = [];
  const arrT = o.train === false ? 1e9 : (o.train != null ? o.train : 0.55) * dur;
  // platform x in [-1.2, 4], track bed at x < -1.2, far wall at x = -5.4; platform runs along z
  const PL = 60;
  objs.push(B([1.4, -0.05, -PL / 2 + 6], [5.2, 0.1, PL], C('#8a8680'), { tex: T10.stone, uvr: [0, 0, 4, 40] }));
  objs.push(B([-1.12, 0.0, -PL / 2 + 6], [0.22, 0.02, PL], C('#f0c820', 1.1)), B([-1.25, -0.6, -PL / 2 + 6], [0.1, 1.2, PL], C('#5a5650')));
  objs.push(B([-3.3, -1.25, -PL / 2 + 6], [4.2, 0.1, PL], C('#3a3632'), { tex: T.dirt, uvr: [0, 0, 3, 40] }));
  for (const x of [-2.6, -4.0]) objs.push(B([x, -1.12, -PL / 2 + 6], [0.08, 0.1, PL], C('#a8a8b0', 1.2)));
  for (let z = 6; z > -PL + 6; z -= 0.8) objs.push(B([-3.3, -1.18, z], [2.0, 0.06, 0.2], C('#4a3a2a')));
  // vault: walls + barrel ceiling built from slanted strips
  for (const [x, y0] of [[4.0, -0.7], [-5.4, -1.3]]) objs.push(B([x, (y0 + 3.5) / 2, -PL / 2 + 6], [0.1, 3.5 - y0, PL], [1, 1, 1], { tex: T11.metroTiles, uvr: [0, 0, 30, 2] }));
  for (let i = 0; i < 9; i++) { const a0 = i / 9 * PI, a1 = (i + 1) / 9 * PI; const cx = -0.7, R = 4.75, p0 = [cx + Math.cos(a0) * R, 3.5 + Math.sin(a0) * 1.4], p1 = [cx + Math.cos(a1) * R, 3.5 + Math.sin(a1) * 1.4]; const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2, wl = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]); objs.push(O('box', [mx, my, -PL / 2 + 6], [0, 0, Math.atan2(p1[1] - p0[1], p1[0] - p0[0])], [wl + 0.02, 0.08, PL], [0.9, 0.9, 0.9], { tex: T11.metroTiles, uvr: [0, 0, 2, 30] })); }
  // ad posters on the far wall, station name panels, light strips
  for (let z = 2; z > -PL + 8; z -= 7) { objs.push(B([-5.33, 1.3, z], [0.04, 1.4, 2.6], C('#1a1a1e')), O('plane', [-5.3, 1.3, z], [0, PI / 2, 0], [2.4, 1.25, 1], [1.2, 1.2, 1.2], { mode: 1, tex: T11.poster, noShadow: true })); objs.push(B([-5.33, 2.45, z - 3.5], [0.04, 0.4, 2.0], C('#1a3a8a')), O('plane', [-5.3, 2.45, z - 3.5], [0, PI / 2, 0], [1.9, 0.32, 1], [1, 1, 1], { tex: t9Led('BELLEVUE', '#ffffff', '#1a3a8a'), mode: 1, noShadow: true })); }
  for (let z = 4; z > -PL + 6; z -= 3.2) for (const x of [0.4, 3.0]) objs.push(B([x, 4.0, z], [0.12, 0.05, 2.4], C('#f4f8ff', 3.5), { mode: 1, noShadow: true }));
  // benches + columns + bins on the platform
  for (let z = -4; z > -PL + 8; z -= 9) { objs.push(B([3.4, 0.45, z], [0.5, 0.06, 1.8], C('#c83a2a')), B([3.62, 0.75, z], [0.06, 0.6, 1.8], C('#c83a2a'))); for (const dz of [-0.7, 0.7]) objs.push(B([3.4, 0.22, z + dz], [0.06, 0.44, 0.4], C('#444'))); objs.push(B([2.2, 2.0, z - 4.5], [0.4, 4.0, 0.4], [1, 1, 1], { tex: T11.metroTiles, uvr: [0, 0, 0.3, 2] })); }
  // countdown board hanging above the platform
  const mins = Math.max(0, Math.ceil((arrT - t) / 6)); const label = arrT > 1e8 ? '4 min' : (t > arrT - 4 ? '0 min' : mins + ' min');
  objs.push(B([1.2, 3.0, -4.5], [0.05, 0.05, 0.05], C('#222')), seg(M4.ident(), [0.6, 3.6, -4.5], [0.6, 3.2, -4.5], [0.02, 0.02], C('#333')), seg(M4.ident(), [1.8, 3.6, -4.5], [1.8, 3.2, -4.5], [0.02, 0.02], C('#333')));
  objs.push(B([1.2, 2.95, -4.5], [1.7, 0.56, 0.1], C('#1a1a1e')), O('plane', [1.2, 2.95, -4.44], [0, 0, 0], [1.6, 0.5, 1], [1.3, 1.3, 1.3], { mode: 1, tex: t11Board(label, 'Gare du Nord'), noShadow: true }));
  // waiting people (some looking at phones)
  const rp = rnd(15); const ppl = [[0.4, -3], [1.6, -6.5], [0.2, -9], [2.6, -11], [0.9, -14], [1.9, -18], [0.5, -22], [3.0, -8]];
  for (let i = 0; i < ppl.length; i++) { const [x, z] = ppl[i]; const hij = i % 3 === 1 ? ['#3a2a4a', '#5a2a2a'][i % 2] : null; objs.push(...person(M4.trs([x, 0, z], [0, -PI / 2 + (rp() - 0.5) * 0.8, 0]), { skin: t10Skin[i % 5], shirt: ['#2a3a5a', '#6a2a2a', '#3a3a3a', '#c8b898', '#2a5a4a'][i % 5], pants: '#2a2a30', hijab: hij, hair: '#1a1410', armR: i % 2 ? 1.3 : null, armL: i % 2 ? 0.3 : null, face: 'flat', headYaw: i % 2 ? 0 : -0.3 })); if (i % 2) { const M = M4.trs([x, 0, z], [0, -PI / 2 + 0, 0]); objs.push(G(M, M4.trs([0.25, 1.22, 0.32], [-0.6, 0, 0], [0.06, 0.11, 0.01]), 'box', C('#a8c8ff', 1.5), { mode: 1 })); } }
  // the train: comes out of the tunnel (from -z) and brakes to a stop
  const TL = 40; let tz = -200;
  if (t > arrT - 6) { const u = clamp((t - (arrT - 6)) / 6, 0, 1); tz = lerp(-130, 1.5 - TL / 2, 1 - Math.pow(1 - u, 2.2)); }
  const doors = sstep(arrT + 1.2, arrT + 2.2, t);
  if (tz > -150) {
    const TX = -3.3, TC = C('#d8dce4');
    objs.push(B([TX, 0.5, tz], [2.8, 2.9, TL], TC), B([TX, 2.0, tz], [2.82, 0.15, TL], C('#2a6ad0')), B([TX, -0.6, tz], [2.6, 0.5, TL], C('#3a3a40')));
    objs.push(B([TX, 0.3, tz + TL / 2 + 0.2], [2.7, 2.6, 0.4], C('#2a6ad0')), B([TX, 1.1, tz + TL / 2 + 0.42], [2.0, 0.8, 0.04], C('#1a2a3a')));
    for (const sx of [-1, 1]) objs.push(O('sph', [TX + sx * 0.95, -0.3, tz + TL / 2 + 0.42], [0, 0, 0], [0.2, 0.14, 0.05], C('#fff4d8', 8), { mode: 1 }), O('plane', [TX + sx * 0.95, -0.3, tz + TL / 2 + 0.6], [0, 0, 0], [3, 2, 1], C('#fff0d0', 0.4), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
    for (let i = 0; i < 12; i++) { const z = tz - TL / 2 + 1.7 + i * 3.3; objs.push(B([TX + 1.41, 0.95, z], [0.02, 0.8, 1.9], C('#fff4dc', 2.5), { mode: 1, noShadow: true })); if (i % 3 === 1) { const dw = 0.65 * doors; for (const sz of [-1, 1]) objs.push(B([TX + 1.43, 0.5, z + 1.65 + sz * (0.33 + dw * 0.5)], [0.03, 1.9, 0.62], C('#c8ccd4'))); } }
  }
  // camera: standing on the platform looking down the tunnel
  const arrived = sstep(arrT - 3, arrT + 1, t);
  const cam = { pos: [1.2 + Math.sin(t * 0.3) * 0.03, 1.68, 3.2], target: [lerp(-1.4, -2.2, arrived), lerp(1.2, 1.1, arrived), lerp(-20, -8, arrived)], up: [0, 1, 0], fov: 64, far: 300 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (o.phone) objs.push(...povArm(CW, [0.3, -0.6, 0.05], [0.12, -0.3, -0.42], POV_SLEEVE(), POV_SKIN()), ...phone(CW, [0.1, -0.22, -0.45], [0.35, 0, 0], T.scrFeed, [0, 0.8 - ((t * 0.06) % 0.8), 1, 0.125], 1.2));
  const Lc = C('#e8f0ff', 1.3); const head = tz > -150 ? clamp(1 - Math.abs(tz + TL / 2 + 10) / 40, 0, 1) : 0;
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C('#c8d0d8', 0.4), gnd: C('#4a4844', 0.25) },
    pls: [{ p: [1.4, 3.6, 0], c: Lc, r: 8 }, { p: [1.4, 3.6, -9], c: Lc, r: 8 }, { p: [1.4, 3.6, -18], c: Lc, r: 8 }, { p: [-3, 3.4, -5], c: Lc, r: 7 }, { p: [-1.5, 0.5, tz + TL / 2 + 2], c: C('#fff0d0', 2.5 * head), r: 10 }, { p: [1.2, 2.9, -4.2], c: C('#ffb020', 0.4), r: 2 }],
    fog: { col: C('#2a2c30'), d: 0.035, start: 12 }, clear: C('#101014'),
    post: { exposure: 1.0, bloom: 0.6, th: 1.0, vig: 0.5, warm: 0.02, sat: 1.0, fade: fadeIO(t, dur) },
  };
}

// ---------- RAINY WINDOW (sitting at a window: drops on the glass, grey street outside, mug with steam, mushaf on the sill) ----------
function sceneWindowRain(t, dur, o) {
  ensureT11(); o = o || {}; const objs = []; const night = o.time === 'night';
  const thT = o.thunder == null || o.thunder === false ? -1 : o.thunder * dur; const fl = thT < 0 ? 0 : (t > thT && t < thT + 0.5 ? (Math.sin((t - thT) * 40) > 0 ? 1 : 0.3) * (1 - (t - thT) / 0.5) : 0);
  // room wall with the window opening (z = -1)
  const wallC = C(night ? '#8a7a6a' : '#c8bca8'); const WX = 1.0, WY0 = 0.95, WY1 = 2.35;
  objs.push(B([0, WY0 / 2, -1.0], [4, WY0, 0.2], wallC, { tex: T.plaster }), B([0, (WY1 + 2.8) / 2, -1.0], [4, 2.8 - WY1, 0.2], wallC, { tex: T.plaster }));
  for (const sx of [-1, 1]) objs.push(B([sx * (WX + 1), (WY0 + WY1) / 2, -1.0], [2, WY1 - WY0, 0.2], wallC, { tex: T.plaster }));
  objs.push(B([0, WY0 - 0.02, -0.82], [2.3, 0.05, 0.42], C('#e8e4dc'))); // sill
  const fr = C('#f0ece4'); objs.push(B([0, WY0 + 0.03, -1.0], [2.0, 0.06, 0.1], fr), B([0, WY1 - 0.03, -1.0], [2.0, 0.06, 0.1], fr), B([0, (WY0 + WY1) / 2, -1.0], [0.06, WY1 - WY0, 0.1], fr), B([-WX + 0.03, (WY0 + WY1) / 2, -1.0], [0.06, WY1 - WY0, 0.1], fr), B([WX - 0.03, (WY0 + WY1) / 2, -1.0], [0.06, WY1 - WY0, 0.1], fr));
  objs.push(B([0, 2.8, 0.2], [4, 0.05, 2.6], wallC), B([0, -0.02, 0.2], [4, 0.04, 2.6], C('#6a4a34'), { tex: T.wood }));
  // curtains
  for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) objs.push(O('cyl', [sx * (WX + 0.15 + i * 0.07), 1.5, -0.85], [0, 0, Math.sin(t * 0.4 + i) * 0.005], [0.09, 2.6, 0.09], C(night ? '#5a3a3a' : '#a85a4a')));
  // glass: drops + rivulets
  const GZ = -1.02, rd = rnd(23);
  objs.push(O('plane', [0, (WY0 + WY1) / 2, GZ + 0.005], [0, 0, 0], [1.9, WY1 - WY0, 1], C('#c8d8f0', night ? 0.2 : 0.22), { additive: true, mode: 3, tex: T11.wet, uvr: [0, 0, 1.5, 1.5], noShadow: true }));
  for (let i = 0; i < 70; i++) { const x = (rd() - 0.5) * 1.85, sp = 0.05 + rd() * 0.5, v = mod(rd() - t * sp * (rd() < 0.3 ? 1 : 0.08), 1); const y = lerp(WY0 + 0.08, WY1 - 0.05, v); const s = 0.006 + rd() * 0.01; objs.push(O('sph', [x, y, GZ + 0.012], [0, 0, 0], [s, s * 1.3, 0.003], C('#e8f4ff', night ? 1.2 : 1.8), { additive: true, mode: 3, noShadow: true })); if (sp > 0.35) objs.push(B([x, y + 0.08, GZ + 0.011], [0.003, 0.16, 0.002], C('#d8ecff', 0.6), { additive: true, mode: 3, noShadow: true })); }
  // outside: wet street, houses across, trees, rain
  objs.push(B([0, -3.2, -12], [60, 0.1, 22], C(night ? '#1a1c22' : '#4a4e56'), { tex: T.asphalt, uvr: [0, 0, 12, 5] }));
  const r = rnd(8);
  for (let i = 0; i < 7; i++) { const x = -15 + i * 5 + r() * 1.5, h = 7 + r() * 6, c = C(['#a89888', '#8a8a90', '#b8a890', '#7a6a60'][i % 4], night ? 0.5 : 1); objs.push(B([x, h / 2 - 3.2, -24], [4.6, h, 4], c, { tex: T.plaster })); for (let fl2 = 0; fl2 < 3; fl2++) for (const dx of [-1.2, 0, 1.2]) { const lit = night ? (r() < 0.6 ? 1 : 0) : (r() < 0.25 ? 1 : 0); objs.push(B([x + dx, -1.5 + fl2 * 2.4, -21.95], [0.7, 1.0, 0.05], C(lit ? '#ffd090' : '#3a4048', lit ? 2.5 : 1), { mode: lit ? 1 : 0, noShadow: true })); } }
  for (let i = 0; i < 4; i++) { const x = -9 + i * 6; objs.push(O('cyl', [x, -1.6, -17], [0, 0, 0], [0.3, 3.2, 0.3], C('#3a2a20')), O('sph', [x + Math.sin(t * 0.7 + i) * 0.1, 0.8, -17], [0, 0, 0], [3, 3.2, 3], C(night ? '#1a2a1a' : '#3a5a3a'))); }
  for (let i = 0; i < 2; i++) { const dirx = i ? -1 : 1, x = dirx * (mod(t * 5 + i * 25, 50) - 25), z = -13 + i * 2.5, cc = C(['#2a2a30', '#8a1a1a'][i], night ? 0.6 : 1); objs.push(B([x, -2.6, z], [4.2, 0.6, 1.8], cc), B([x - dirx * 0.2, -2.1, z], [2.1, 0.45, 1.6], cc), B([x - dirx * 0.2, -2.1, z], [2.0, 0.36, 1.64], C('#1a2028'))); for (const sz of [-0.6, 0.6]) objs.push(B([x + dirx * 2.1, -2.5, z + sz], [0.05, 0.13, 0.3], C('#fff3d8', night ? 8 : 2), { mode: 1 }), B([x - dirx * 2.1, -2.5, z + sz], [0.05, 0.13, 0.3], C('#ff2a1a', night ? 6 : 1.5), { mode: 1 })); }
  objs.push(B([7, -1.0, -15], [0.1, 4.4, 0.1], C('#2a2a2e')), O('sph', [7, 1.2, -15], [0, 0, 0], [0.3, 0.2, 0.3], C('#ffd8a0', night ? 6 : 1.5), { mode: 1 }));
  rainAround(objs, { pos: [0, 0, -9] }, t, 160, { v: 10, r: 8, h: 9, top: 5, seed: 2, k: night ? 0.4 : 0.7, cover: (x, y, z) => z > -2 });
  // on the sill: mug with steam, closed mushaf on a little stand, plant, candle (night)
  const MP = [0.42, WY0 + 0.1, -0.72];
  const lift = o.mug === false ? 0 : sstep(0.35, 0.45, mod(t / 9, 1)) * (1 - sstep(0.62, 0.72, mod(t / 9, 1)));
  const mp = add(MP, [-lift * 0.25, lift * 0.25, lift * 0.45]);
  objs.push(O('cyl', mp, [0, 0, 0], [0.09, 0.11, 0.09], C('#c84a3a')), O('cyl', add(mp, [0, 0.05, 0]), [0, 0, 0], [0.078, 0.005, 0.078], C('#4a2a14')), O('box', add(mp, [0.06, 0, 0]), [0, 0, 0], [0.03, 0.06, 0.015], C('#c84a3a')));
  for (let i = 0; i < 5; i++) { const u = mod(t * 0.3 + i / 5, 1); objs.push(O('plane', add(mp, [Math.sin(t + i * 2) * 0.03, 0.08 + u * 0.3, 0]), [0, 0, 0], [0.05 + u * 0.12, 0.08 + u * 0.12, 1], C('#ffffff', 0.12 * (1 - u)), { additive: true, mode: 3, tex: T.soft, noShadow: true })); }
  objs.push(O('box', [-0.35, WY0 + 0.1, -0.78], [0, 0.4, 0], [0.22, 0.03, 0.3], C('#1e5a3a')), O('box', [-0.35, WY0 + 0.12, -0.78], [0, 0.4, 0], [0.205, 0.012, 0.285], C('#f0e8d0')), O('box', [-0.35, WY0 + 0.137, -0.78], [0, 0.4, 0], [0.22, 0.012, 0.3], C('#1e5a3a')), O('box', [-0.35, WY0 + 0.145, -0.78], [0, 0.4, 0], [0.08, 0.002, 0.1], C('#d8b050', 1.3)));
  objs.push(O('cyl', [-0.82, WY0 + 0.09, -0.8], [0, 0, 0], [0.12, 0.14, 0.12], C('#b86a3a')));
  for (let i = 0; i < 6; i++) objs.push(O('sph', [-0.82 + Math.cos(i) * 0.06, WY0 + 0.25 + (i % 3) * 0.05, -0.8 + Math.sin(i) * 0.05], [0, i, 0.4], [0.1, 0.05, 0.03], C('#3a7a3a')));
  if (night) { const cf = 1 + 0.15 * Math.sin(t * 9) + 0.08 * Math.sin(t * 23); objs.push(O('cyl', [0.8, WY0 + 0.09, -0.75], [0, 0, 0], [0.06, 0.12, 0.06], C('#f0e8d8')), O('sph', [0.8, WY0 + 0.19, -0.75], [0, 0, 0], [0.018, 0.04, 0.018], C('#ffc060', 6 * cf), { mode: 1 }), O('plane', [0.8, WY0 + 0.19, -0.72], [0, 0, 0], [0.4, 0.4, 1], C('#ffa040', 0.3 * cf), { additive: true, mode: 3, tex: T.glow, noShadow: true })); }
  // camera: sitting close to the window, slow drift; POV hand reaches for the mug
  const cam = { pos: [0.1 + Math.sin(t * 0.15) * 0.05, 1.45, 0.45], target: [0.05, 1.3, -3], up: [0, 1, 0], fov: 60, far: 200 };
  if (o.mug !== false && lift > 0.01) { const hp = add(mp, [0.06, 0.0, 0.05]); objs.push(seg(M4.ident(), add(cam.pos, [0.3, -0.65, 0.05]), hp, [0.08, 0.085], C('#6a5a8a')), O('box', hp, [0, 0.4, 0], [0.06, 0.08, 0.06], POV_SKIN())); }
  objs.push(skyDome(cam));
  const outL = night ? 0.25 : 1.0;
  return {
    objs, cam, sun: { dir: norm([0.2, -0.6, 1]), col: C('#c8d4e8', (night ? 0.1 : 0.45) + 4 * fl), center: [0, 1.2, -0.8], ext: 2.2 },
    hemi: { sky: C(night ? '#3a4458' : '#b0bccc', (night ? 0.25 : 0.5) + 2 * fl), gnd: C('#3a3028', 0.25) },
    pls: [{ p: [0, 1.7, -0.6], c: C('#b8c8e0', 0.9 * outL + 4 * fl), r: 2.6 }, { p: [-1.6, 2.2, 0.8], c: C('#ffc890', night ? 1.4 : 0.5), r: 4 }, { p: [0.8, WY0 + 0.25, -0.72], c: C('#ffa040', night ? 1.2 : 0), r: 1.4 }],
    sky: night ? { top: C('#0a0c14'), hor: C('#2a2c38') } : { top: C('#6a7484'), hor: C('#b8c0cc') },
    fog: { col: night ? C('#1a1c26') : C('#9aa2ae'), d: 0.035, start: 5 }, clear: C('#9aa2ae'),
    post: { exposure: night ? 1.15 : 0.82, bloom: 0.5, th: 1.0, vig: 0.55, warm: night ? 0.15 : -0.02, sat: 0.92, fade: fadeIO(t, dur) },
  };
}

// ---------- DESERT OASIS (palms around a spring pool, stone well with bucket, camels resting, Bedouin tent) ----------
function palm(objs, x, z, h, lean, t, i) {
  let p = [x, 0, z]; const n = 7, dirA = i * 2.1;
  for (let s = 0; s < n; s++) { const u = (s + 1) / n, q = [x + Math.cos(dirA) * lean * u * u * h, h * u, z + Math.sin(dirA) * lean * u * u * h]; objs.push(seg(M4.ident(), p, q, [0.28 - s * 0.018, 0.28 - s * 0.018], [1, 1, 1], { tex: T11.palm, uvr: [0, 0, 1, 1], col: C('#8a6a44') })); p = q; }
  const sw = Math.sin(t * 0.8 + i) * 0.06;
  for (let f = 0; f < 9; f++) { const a = f / 9 * PI * 2 + i; const tip = [p[0] + Math.cos(a) * 2.2, p[1] - 0.6 + sw * Math.sin(a), p[2] + Math.sin(a) * 2.2]; const mid = [p[0] + Math.cos(a) * 1.1, p[1] + 0.25, p[2] + Math.sin(a) * 1.1]; objs.push(seg(M4.ident(), p, mid, [0.45, 0.04], C('#3a7a2a')), seg(M4.ident(), mid, tip, [0.38, 0.04], C('#4a8a34'))); }
  for (let d = 0; d < 4; d++) objs.push(O('sph', [p[0] + Math.cos(d * 1.6) * 0.2, p[1] - 0.25, p[2] + Math.sin(d * 1.6) * 0.2], [0, 0, 0], [0.18, 0.28, 0.18], C('#c87a2a')));
}
function camel(objs, x, z, yaw, t, i) {
  const M = M4.trs([x, 0, z], [0, yaw, 0]); const cc = C('#c8a070');
  objs.push(G(M, M4.trs([0, 0.45, 0], [0, 0, 0], [1.6, 0.6, 0.7]), 'box', cc), G(M, M4.trs([0, 0.85, 0], [0, 0, 0], [0.7, 0.45, 0.6]), 'sph', cc));
  const nod = Math.sin(t * 0.6 + i) * 0.1;
  objs.push(G(M, M4.trs([0.95, 0.75, 0], [0, 0, -0.8 + nod], [0.22, 0.8, 0.22]), 'box', cc), G(M, M4.trs([1.25, 1.1 + nod * 0.3, 0], [0, 0, 0], [0.45, 0.2, 0.22]), 'box', cc));
  for (const [lx, lz] of [[0.6, 0.38], [-0.6, 0.38], [0.6, -0.38], [-0.6, -0.38]]) objs.push(G(M, M4.trs([lx, 0.12, lz], [0, 0, 0], [0.5, 0.18, 0.16]), 'box', scl(cc, 0.9)));
  objs.push(G(M, M4.trs([0, 0.78, 0], [0, 0, 0], [0.8, 0.06, 0.74]), 'box', C('#a8282a')));
}
function sceneOasis(t, dur, o) {
  ensureT11(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1);
  const gold = o.time === 'golden'; const walk = o.walk !== false; const camZ = 9 - (walk ? ease(k) * 4.5 : 0);
  // sand + dunes
  objs.push(B([0, -0.05, -20], [300, 0.1, 200], C('#e8c890'), { tex: T2.sand, uvr: [0, 0, 60, 40] }));
  const r = rnd(12);
  for (let i = 0; i < 18; i++) { const a = r() * PI * 2, d = 40 + r() * 80; const x = Math.cos(a) * d, z = Math.sin(a) * d - 10; if (z > 20) continue; objs.push(O('sph', [x, -3, z], [0, r(), 0], [30 + r() * 30, 10 + r() * 8, 18 + r() * 10], C(gold ? '#e8a868' : '#e8c48a'), { tex: T3.dune, uvr: [0, 0, 4, 4] })); }
  // spring pool with rocks and reeds
  const PZ = -2;
  objs.push(O('cyl', [0, -0.02, PZ], [0, 0, 0], [7.5, 0.06, 5], C('#6a5a3a')), O('cyl', [0, 0.0, PZ], [0, 0, 0], [7, 0.04, 4.6], C(gold ? '#3a8aa0' : '#2a9ab0', 0.9), { mode: 1, noShadow: true }));
  for (let i = 0; i < 40; i++) { const a = r() * PI * 2; objs.push(O('box', [Math.cos(a) * 3.45 * (0.97 + r() * 0.1), 0.06, PZ + Math.sin(a) * 2.25], [0, a, 0], [0.12, 0.01, 0.5 + r() * 1.5], C('#ffffff', 0.5 + 0.5 * Math.sin(t * 2 + i)), { additive: true, mode: 3, noShadow: true })); }
  for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2 + 0.2; objs.push(O('sph', [Math.cos(a) * 3.7, 0.08, PZ + Math.sin(a) * 2.5], [0, a, 0], [0.5, 0.25, 0.4], C('#8a7a60'))); }
  for (let i = 0; i < 24; i++) { const a = r() * PI * 2, rr = 3.6 + r() * 0.3; const x = Math.cos(a) * rr, z = PZ + Math.sin(a) * rr * 0.65; if (z > PZ + 1.5 && Math.abs(x) < 1.5) continue; objs.push(O('box', [x, 0.4, z], [Math.sin(t + i) * 0.05, 0, (r() - 0.5) * 0.3], [0.03, 0.8, 0.03], C('#5a7a3a'))); }
  for (let i = 0; i < 8; i++) { const x = mod(t * 0.3 + i * 0.9, 6) - 3, z = PZ + Math.sin(i) * 1.5; objs.push(O('plane', [x, 0.03, z], [-PI / 2, 0, 0], [0.6, 0.6, 1], C('#ffffff', 0.12), { additive: true, mode: 3, tex: T.glow, noShadow: true })); }
  // palms around
  const palms = [[-4.5, -1, 7, 0.15], [4.2, -0.5, 6.4, 0.2], [-3, -5.5, 8, 0.1], [3.5, -6, 7.5, 0.12], [-7, -3.5, 6, 0.2], [7.5, -3, 7, 0.15], [0.5, -8, 8.5, 0.08], [-9, 1, 5.5, 0.25], [9, 1.5, 6, 0.2], [-1.5, -11, 7, 0.1]];
  palms.forEach((p, i) => palm(objs, p[0], p[1], p[2], p[3], t, i));
  // stone well with wooden frame and a bucket going up and down
  const WXp = 2.6, WZp = 2.2; objs.push(O('cyl', [WXp, 0.4, WZp], [0, 0, 0], [1.1, 0.8, 1.1], C('#b8a080'), { tex: T10.stone, uvr: [0, 0, 3, 1] }), O('cyl', [WXp, 0.81, WZp], [0, 0, 0], [0.9, 0.02, 0.9], C('#1a2a3a')));
  for (const sx of [-1, 1]) objs.push(B([WXp + sx * 0.6, 1.2, WZp], [0.1, 1.6, 0.1], C('#6a4a2a')));
  objs.push(O('cyl', [WXp, 1.9, WZp], [0, 0, PI / 2], [0.14, 1.3, 0.14], C('#7a5a34')));
  const bu = 0.5 + 0.5 * Math.sin(t * 0.5); const by = lerp(0.3, 1.55, bu);
  objs.push(seg(M4.ident(), [WXp, 1.9, WZp], [WXp, by + 0.15, WZp], [0.015, 0.015], C('#c8b088')), O('cyl', [WXp, by, WZp], [0, 0, 0], [0.22, 0.24, 0.22], C('#5a4a3a')));
  objs.push(...person(M4.trs([WXp + 0.8, 0, WZp + 0.1], [0, -PI / 2, 0]), { skin: '#8d5a3b', shirt: '#f0ece0', pants: '#f0ece0', armL: 1.4 + bu * 0.6, armR: 1.4 + (1 - bu) * 0.6, face: 'flat', hair: '#1a1410' }));
  objs.push(B([WXp + 0.8, 1.86, WZp + 0.1], [0.44, 0.12, 0.44], C('#e8e4dc')));
  // camels resting + Bedouin tent
  camel(objs, -4.2, 3.2, 0.4, t, 0); camel(objs, -6.2, 1.6, -0.3, t, 1);
  objs.push(B([6.5, 0.9, -1], [3.6, 1.8, 2.6], C('#2a2420'), { tex: T.fabric }), O('box', [6.5, 1.95, -1], [0, 0, 0], [3.7, 0.25, 2.7], C('#3a302a')));
  objs.push(B([6.5, 0.7, 0.32], [1.0, 1.3, 0.02], C('#6a2a1a')), B([5.0, 0.02, 0.8], [1.2, 0.02, 0.8], C('#a83a2a'), { tex: T.rug }));
  // child carrying a water jug walking around the pool
  const ca = t * 0.18; const cx = Math.cos(ca) * 4.4, cz = PZ + Math.sin(ca) * 3.2;
  objs.push(...person(M4.mul(M4.trs([cx, 0, cz], [0, -ca, 0]), M4.trs([0, 0, 0], [0, 0, 0], [0.65, 0.65, 0.65])), { skin: '#a8714c', shirt: '#3a8ad8', pants: '#3a3a44', walk: 1, phase: t * 7, armR: 2.6, face: 'smile', hair: '#1a1410' }));
  objs.push(O('cyl', [cx, 1.65 * 0.65 + 0.35, cz], [0, 0, 0], [0.18, 0.3, 0.18], C('#b86a3a')));
  // birds
  for (let i = 0; i < 4; i++) { const a = t * 0.5 + i * 1.5; t6Bird(objs, M4.trs([Math.cos(a) * 8, 9 + Math.sin(a * 1.7), -6 + Math.sin(a) * 6], [0, -a, 0.3]), Math.sin(t * 12 + i) * 0.5, C('#2a2a2a'), 1); }
  // camera walks towards the pool
  const cam = { pos: [-0.6 + Math.sin(t * 0.25) * 0.1, 1.68 + (walk && k < 1 ? Math.abs(Math.sin(t * 3.2)) * 0.02 : 0), camZ], target: [0.2, lerp(1.6, 0.9, k), camZ - 12], up: [0, 1, 0], fov: 62, far: 800 };
  const sunD = gold ? norm([-0.8, 0.16, -0.6]) : norm([-0.3, 0.85, -0.4]);
  objs.push(skyDome(cam));
  objs.push(O('sph', add(cam.pos, scl(sunD, 500)), [0, 0, 0], [16, 16, 16], C(gold ? '#ffd8a0' : '#fffaf0', 5), { mode: 1, noShadow: true }), O('plane', add(cam.pos, scl(sunD, 520)), dirRot(scl(sunD, -1)), [220, 220, 1], C(gold ? '#ff9a50' : '#fff0d0', 0.35), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // heat shimmer near the horizon
  for (let i = 0; i < 5; i++) objs.push(O('plane', [(i - 2) * 30, 1.5 + Math.sin(t * 2 + i) * 0.3, -60], [0, 0, 0], [40, 2.5, 1], C('#fff4e0', gold ? 0.03 : 0.07), { additive: true, mode: 3, tex: T.soft, noShadow: true }));
  return {
    objs, cam, sun: { dir: scl(sunD, -1), col: gold ? C('#ffb070', 1.8) : C('#fff4e0', 1.9), center: [0, 1.5, 0], ext: 12 },
    hemi: { sky: gold ? C('#e8a888', 0.55) : C('#c8dcf0', 0.6), gnd: C('#c8a070', 0.4) },
    pls: [],
    sky: gold ? { top: C('#3a5aa0'), hor: C('#ffb880') } : { top: C('#2a6ad0'), hor: C('#d8e8f8') },
    fog: { col: gold ? C('#ffc8a0') : C('#e8e0d0'), d: 0.004, start: 30 }, clear: C('#e8e0d0'),
    post: { exposure: gold ? 1.0 : 0.92, bloom: 0.5, th: 1.05, vig: 0.45, warm: gold ? 0.2 : 0.08, sat: 1.08, fade: fadeIO(t, dur) },
  };
}

// ---------- UNDERGROUND CAR PARK AT NIGHT (concrete, columns B2, flickering tubes, walking to the car that blinks) ----------
function sceneParking(t, dur, o) {
  ensureT11(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1);
  const walk = o.walk !== false; const unT = o.unlock === false ? -1 : (o.unlock != null ? o.unlock : 0.7) * dur;
  const HGT = 2.7, cz = 6 - (walk ? ease(clamp(k / 0.85, 0, 1)) * 11 : 0);
  // floor with markings, ceiling with beams, walls (aisle |x| < 1.6, bays 1.6..6.4 on both sides)
  objs.push(B([0, -0.05, -10], [16, 0.1, 40], C('#6a6a6a'), { tex: T11.concrete, uvr: [0, 0, 7, 16] }));
  objs.push(B([0, HGT + 0.05, -10], [16, 0.1, 40], C('#8a8a88'), { tex: T11.concrete, uvr: [0, 0, 7, 16] }));
  for (let z = 8; z > -30; z -= 6) objs.push(B([0, HGT - 0.2, z], [16, 0.4, 0.4], C('#8a8a88'), { tex: T11.concrete }));
  for (const sx of [-1, 1]) objs.push(B([sx * 7.4, HGT / 2, -10], [0.2, HGT, 40], C('#8a8a88'), { tex: T11.concrete, uvr: [0, 0, 16, 1] }), B([sx * 7.28, 0.5, -10], [0.04, 0.12, 40], C('#e8c020')));
  objs.push(B([0, HGT / 2, -30], [16, HGT, 0.2], C('#8a8a88'), { tex: T11.concrete, uvr: [0, 0, 6, 1] }));
  for (let z = 8; z > -28; z -= 1.2) objs.push(B([0, 0.005, z], [0.12, 0.01, 0.6], C('#e8e8e0')));
  for (const sx of [-1, 1]) { objs.push(B([sx * 1.6, 0.005, -10], [0.1, 0.01, 38], C('#e8e8e0'))); for (let z = 8; z > -28; z -= 2.6) objs.push(B([sx * 4.0, 0.005, z], [4.8, 0.01, 0.1], C('#e8e8e0'))); }
  // columns with level sign (at the back of the bays, every 3 bays)
  for (const sx of [-1, 1]) for (let z = 8; z > -28; z -= 7.8) { objs.push(B([sx * 6.7, HGT / 2, z], [0.5, HGT, 0.5], C('#9a9a98'), { tex: T11.concrete })); objs.push(O('plane', [sx * 6.7 - sx * 0.255, 1.6, z], [0, -sx * PI / 2, 0], [0.42, 0.42, 1], [1, 1, 1], { tex: t11Pillar('B2') }), B([sx * 6.7, 0.2, z], [0.52, 0.4, 0.52], C('#e8c020'))); }
  // fluorescent tubes (some flickering), pipes, exit sign
  const tubes = [];
  for (let z = 6; z > -28; z -= 4) for (const x of [-3, 3]) { const i = tubes.length; const bad = o.flicker !== false && (i === 5 || i === 10); const on = bad ? (Math.sin(t * 23 + i) > 0.3 || mod(t, 3.1) < 1.5 ? 1 : 0.08) : 1; tubes.push([x, z, on]); objs.push(B([x, HGT - 0.05, z], [0.14, 0.05, 1.3], C('#2a2a2a')), B([x, HGT - 0.09, z], [0.08, 0.03, 1.2], C('#e8f4ff', 3 * on), { mode: 1, noShadow: true })); }
  objs.push(O('cyl', [-6, HGT - 0.3, -10], [PI / 2, 0, 0], [0.18, 40, 0.18], C('#a83a2a')), O('cyl', [6.5, HGT - 0.25, -10], [PI / 2, 0, 0], [0.12, 40, 0.12], C('#6a6a70')));
  objs.push(B([0, 2.2, -29.85], [1.1, 0.4, 0.05], [1, 1, 1], { mode: 1, tex: T11.exit, noShadow: true }), O('plane', [0, 2.2, -29.7], [0, 0, 0], [2.5, 1.2, 1], C('#3aff8a', 0.18), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // parked cars in the bays; your car on the right near the end
  const cols = ['#2a2a30', '#c8c8cc', '#3a4a6a', '#8a1a1a', '#e8e8e8', '#4a4a3a', '#1a3a2a'];
  const r = rnd(6); const myZ = -6.3;
  for (const sx of [-1, 1]) for (let z = 6.7; z > -28; z -= 2.6) { const isMine = sx > 0 && Math.abs(z - myZ) < 0.3; if (!isMine && r() < 0.25) continue; t7CarX(objs, sx * 4.1, z - 1.3, -sx, isMine ? '#3a6aa0' : cols[(r() * cols.length) | 0]); }
  // indicator flash on your car when it unlocks
  if (unT >= 0 && t > unT && t < unT + 1.6) { const f = Math.sin((t - unT) * PI * 2 / 0.8) > 0 ? 1 : 0; if (f) for (const dx of [-2.12, 2.12]) for (const dz of [-0.75, 0.75]) objs.push(O('sph', [4.1 + dx, 0.62, myZ - 1.3 + dz], [0, 0, 0], [0.06, 0.08, 0.12], C('#ffa020', 8), { mode: 1 }), O('plane', [4.1 + dx + Math.sign(dx) * 0.05, 0.62, myZ - 1.3 + dz], [0, PI / 2, 0], [1.2, 1.2, 1], C('#ffa020', 0.4), { additive: true, mode: 3, tex: T.glow, noShadow: true })); }
  // camera: walking down the aisle, turns to your car near the end; POV hand with the key fob
  const turn = sstep(unT - 1.5, unT + 0.5, t);
  const cam = { pos: [0.3 + turn * 0.5, 1.68 + (walk && k < 0.85 ? Math.abs(Math.sin(t * 3.3)) * 0.025 : 0), cz], target: lerp3([0, 1.3, cz - 12], [2.6, 0.8, myZ - 1.3], turn), up: [0, 1, 0], fov: 64, far: 120 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  const raise = unT >= 0 ? sstep(unT - 1.0, unT - 0.3, t) * (1 - sstep(unT + 1.2, unT + 2.2, t)) : 0;
  if (raise > 0.01) { const to = [0.14, lerp(-0.6, -0.25, raise), -0.45]; objs.push(...povArm(CW, [0.32, -0.65, 0.05], to, POV_SLEEVE(), POV_SKIN()), G(CW, M4.trs(add(to, [-0.02, 0.05, -0.02]), [0.3, 0, 0], [0.035, 0.06, 0.015]), 'box', C('#1a1a1e')), G(CW, M4.trs(add(to, [-0.02, 0.07, -0.01]), [0.3, 0, 0], [0.012, 0.012, 0.01]), 'box', C('#ff3a2a', t > unT && t < unT + 0.3 ? 6 : 1), { mode: 1 })); }
  const pls = [];
  for (const [x, z, on] of tubes) if (Math.abs(z - cz + 4) < 11 && pls.length < 7) pls.push({ p: [x, HGT - 0.3, z], c: C('#e0ecff', 1.0 * on), r: 5 });
  pls.push({ p: [0, 2.0, -29], c: C('#3aff8a', 0.5), r: 4 });
  if (unT >= 0 && t > unT && t < unT + 1.6 && Math.sin((t - unT) * PI * 2 / 0.8) > 0) pls.push({ p: [2.0, 0.7, myZ - 1.3], c: C('#ffa020', 1.5), r: 4 });
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C('#8a9aa8', 0.32), gnd: C('#3a3a3a', 0.25) },
    pls, fog: { col: C('#1a1c1e'), d: 0.04, start: 8 }, clear: C('#101214'),
    post: { exposure: 1.1, bloom: 0.55, th: 1.0, vig: 0.6, warm: -0.03, sat: 0.9, fade: fadeIO(t, dur) },
  };
}
// parked car oriented along x (nose = direction nx, +1 or -1)
function t7CarX(objs, x, z, nx, col) {
  const c = C(col);
  objs.push(B([x, 0.55, z], [4.2, 0.6, 1.8], c), B([x - nx * 0.25, 1.05, z], [2.1, 0.45, 1.6], c), B([x - nx * 0.25, 1.05, z], [2.0, 0.36, 1.64], C('#14181e')), B([x - nx * 0.25, 1.05, z], [2.04, 0.36, 1.58], C('#14181e')));
  for (const xx of [x - 1.35, x + 1.35]) for (const sz of [-1, 1]) objs.push(O('cyl', [xx, 0.32, z + sz * 0.86], [PI / 2, 0, 0], [0.64, 0.24, 0.64], C('#111')));
  for (const sz of [-1, 1]) objs.push(B([x + nx * 2.11, 0.65, z + sz * 0.62], [0.05, 0.13, 0.3], C('#e8e8e0', 1.2)), B([x - nx * 2.11, 0.65, z + sz * 0.62], [0.05, 0.14, 0.3], C('#8a1a1a', 1.2)));
  objs.push(B([x + nx * 2.12, 0.45, z], [0.02, 0.1, 0.45], C('#f0f0f0')));
}

Object.assign(SCENES, { taxi: sceneTaxi, clock_shop: sceneClockShop, tent: sceneTent, metro_platform: sceneMetroPlatform, window_rain: sceneWindowRain, oasis: sceneOasis, parking: sceneParking });
