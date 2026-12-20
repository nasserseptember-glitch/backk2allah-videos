'use strict';
// Week 2026-12-21 scenes: plane_cabin, car_wash, atm, maternity, iftar, stairwell, village
let T10 = null;
const T10C = {};
function t10Cached(key, w, h, fn) { if (!T10C[key]) T10C[key] = texFromCanvas(mkCanvas(w, h, fn)); return T10C[key]; }
function ensureT10() {
  ensureT9(); if (T10) return; T10 = {};
  // in-flight map on the seat-back screen (dotted route, plane icon is drawn in 3D)
  T10.map = texFromCanvas(mkCanvas(256, 160, (g, w, h) => {
    g.fillStyle = '#0a2a4a'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2a5a3a'; g.beginPath(); g.moveTo(0, 30); g.quadraticCurveTo(70, 10, 110, 50); g.quadraticCurveTo(140, 80, 120, 120); g.lineTo(150, 160); g.lineTo(0, 160); g.fill();
    g.beginPath(); g.moveTo(160, 0); g.quadraticCurveTo(170, 60, 210, 80); g.quadraticCurveTo(240, 110, 256, 100); g.lineTo(256, 0); g.fill();
    g.strokeStyle = '#ffd04a'; g.setLineDash([5, 5]); g.lineWidth = 2; g.beginPath(); g.moveTo(40, 40); g.quadraticCurveTo(130, 10, 215, 110); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(40, 40, 4, 0, 7); g.fill(); g.beginPath(); g.arc(215, 110, 4, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(0, h - 26, w, 26); txt(g, '✈  4:12', 10, h - 13, 16, '#ffffff', 'left', 600); txt(g, '10 668 m', w - 10, h - 13, 14, '#a0c8ff', 'right', 500);
  }));
  // tunnel wall of the car wash (tiles + LED strip)
  T10.washWall = texFromCanvas(mkCanvas(128, 128, (g, w, h) => {
    g.fillStyle = '#3a4048'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a2e34'; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); }
    noiseFillOver(g, w, h, 0.08, 4);
  }), true);
  T10.stone = texFromCanvas(mkCanvas(256, 256, (g, w, h) => {
    g.fillStyle = '#b8b0a4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a8478'; g.lineWidth = 2;
    for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (y / 32) % 2 ? 0 : 32; x < w; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } }
    noiseFillOver(g, w, h, 0.1, 6);
  }), true);
  T10.cardboard = texFromCanvas(mkCanvas(64, 64, (g, w, h) => { g.fillStyle = '#b08a5a'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(80,50,20,0.25)'; for (let x = 0; x < w; x += 6) g.fillRect(x, 0, 2, h); }), true);
  T10.nursery = texFromCanvas(mkCanvas(256, 128, (g, w, h) => {
    g.fillStyle = '#e8f0f4'; g.fillRect(0, 0, w, h); const r = rnd(4);
    for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, c = ['#ffd0dc', '#c8e0ff', '#fff0b0', '#d0f0d8'][i % 4]; g.fillStyle = c; g.beginPath(); if (i % 2) { for (let a = 0; a < 5; a++) { const an = a / 5 * PI * 2 - PI / 2; g.lineTo(x + Math.cos(an) * 7, y + Math.sin(an) * 7); g.lineTo(x + Math.cos(an + 0.63) * 3, y + Math.sin(an + 0.63) * 3); } } else g.arc(x, y, 6, 0, 7); g.fill(); }
  }), true);
  T10.washSign = texFromCanvas(mkCanvas(256, 64, (g, w, h) => { g.fillStyle = '#081018'; g.fillRect(0, 0, w, h); g.shadowColor = '#3adcff'; g.shadowBlur = 12; txt(g, '▼  ▼  ▼', w / 2, h / 2 + 2, 34, '#7ae8ff', 'center', 700); g.shadowBlur = 0; }));
  T10.atmSign = texFromCanvas(mkCanvas(256, 64, (g, w, h) => { g.fillStyle = '#0a3a8a'; g.fillRect(0, 0, w, h); txt(g, '€  ATM  24/7', w / 2, h / 2 + 2, 30, '#ffffff', 'center', 700); }));
  T10.keypad = texFromCanvas(mkCanvas(96, 128, (g, w, h) => {
    g.fillStyle = '#2a2c30'; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { g.fillStyle = '#c8ccd0'; g.fillRect(8 + i * 28, 8 + j * 30, 22, 24); txt(g, j < 3 ? String(j * 3 + i + 1) : ['*', '0', '#'][i], 19 + i * 28, 21 + j * 30, 14, '#1a1a1a', 'center', 700); }
  }));
  T10.window = texFromCanvas(mkCanvas(64, 64, (g, w, h) => { g.fillStyle = '#1a1208'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffcf7a'; g.fillRect(6, 6, 22, 52); g.fillRect(36, 6, 22, 52); g.fillStyle = 'rgba(120,60,20,0.5)'; g.fillRect(6, 30, 52, 3); }));
}
function t10Atm(s, ok) { return t10Cached('atm:' + s + ok, 256, 192, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a4aa8'); gr.addColorStop(1, '#06286a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(0, 0, w, 28); txt(g, '€', 14, 14, 18, '#ffffff', 'left', 700);
  if (!ok) { txt(g, s, w / 2, h / 2 + 4, 46, '#ffffff', 'center', 700); g.fillStyle = '#3ac86a'; g.fillRect(w / 2 - 50, h - 46, 100, 28); txt(g, '✓', w / 2, h - 32, 20, '#ffffff', 'center', 700); }
  else { g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.arc(w / 2, h / 2 + 6, 34, 0, 7); g.stroke(); g.beginPath(); g.moveTo(w / 2 - 16, h / 2 + 6); g.lineTo(w / 2 - 4, h / 2 + 18); g.lineTo(w / 2 + 18, h / 2 - 8); g.stroke(); }
}); }
function t10Door(n) { return t10Cached('door:' + n, 64, 128, (g, w, h) => {
  g.fillStyle = '#6a3a24'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4a2814'; g.lineWidth = 3; g.strokeRect(8, 10, w - 16, 48); g.strokeRect(8, 68, w - 16, 50);
  g.fillStyle = '#d8b050'; g.fillRect(w / 2 - 10, 26, 20, 14); txt(g, n, w / 2, 33, 11, '#2a1a0a', 'center', 700);
}); }
function t10Clock(s) { return t10Cached('clk:' + s, 128, 128, (g, w, h) => {
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#3a3a44'; g.lineWidth = 6; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; g.fillStyle = '#3a3a44'; g.fillRect(64 + Math.sin(a) * 48 - 2, 64 - Math.cos(a) * 48 - 2, 4, 4); }
  const [hh, mm] = s.split(':').map(Number); g.strokeStyle = '#1a1a20'; g.lineCap = 'round';
  const ha = ((hh % 12) + mm / 60) / 12 * PI * 2, ma = mm / 60 * PI * 2;
  g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.sin(ha) * 28, 64 - Math.cos(ha) * 28); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.sin(ma) * 42, 64 - Math.cos(ma) * 42); g.stroke();
}); }
const t10Skin = ['#c68e62', '#8d5a3b', '#e0b090', '#a8714c', '#6a4028'];

// ---------- PLANE CABIN (window seat above a sea of clouds, wing, sunrise, shade goes up) ----------
function scenePlaneCabin(t, dur, o) {
  ensureT10(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1);
  const tm = o.time || 'dawn'; const night = tm === 'night', day = tm === 'day';
  const wallC = C('#e8e6e0'), panel = C('#d4d2cc');
  // floor, ceiling, overhead bins
  objs.push(B([0.4, -0.05, -1], [3, 0.1, 8], C('#3a4256'), { tex: T.fabric, uvr: [0, 0, 4, 10] }));
  objs.push(B([0.4, 2.15, -1], [3, 0.1, 8], wallC));
  objs.push(B([-0.38, 1.95, -1], [0.75, 0.4, 8], panel), B([-0.38, 1.74, -1], [0.76, 0.03, 8], C('#b8b6b0')));
  for (let z = 2; z > -5; z -= 0.9) objs.push(B([-0.02, 1.93, z], [0.02, 0.36, 0.02], C('#a8a6a0')));
  // left wall with windows (gaps), slightly tilted inwards like a fuselage
  const WX = -0.78, wins = [0.35, -0.95, -2.25, -3.55], WY0 = 0.9, WY1 = 1.5, WH = 0.3;
  objs.push(B([WX, WY0 / 2, -1], [0.08, WY0, 8], wallC), B([WX + 0.04, (WY1 + 1.75) / 2, -1], [0.08, 1.75 - WY1, 8], wallC));
  const edges = [3]; for (const z of wins) edges.push(z + WH, z - WH); edges.push(-5);
  for (let i = 0; i < edges.length; i += 2) { const a = edges[i], b = edges[i + 1]; objs.push(B([WX, (WY0 + WY1) / 2, (a + b) / 2], [0.08, WY1 - WY0, a - b], wallC)); }
  const shadeK = o.shade === false ? 1 : sstep((o.shade != null ? o.shade : 0.15) * dur, (o.shade != null ? o.shade : 0.15) * dur + 1.6, t);
  for (const z of wins) {
    // rounded bezel: frame + corner fillers
    for (const sy of [-1, 1]) objs.push(B([WX + 0.045, (WY0 + WY1) / 2 + sy * (WY1 - WY0) / 2, z], [0.03, 0.05, WH * 2], panel));
    for (const sz of [-1, 1]) objs.push(B([WX + 0.045, (WY0 + WY1) / 2, z + sz * WH], [0.03, WY1 - WY0, 0.05], panel));
    // window shade (only the closest window animates)
    const sk = z === wins[0] ? shadeK : 1; const sh = (WY1 - WY0) * (1 - sk);
    objs.push(B([WX + 0.02, WY1 - sh / 2, z], [0.02, Math.max(0.001, sh), WH * 2], C('#f0eee8')));
    objs.push(B([WX + 0.03, WY1 - sh, z], [0.03, 0.03, WH * 2 - 0.04], C('#b8b6b0')));
  }
  // seat rows (our row + the row in front, backs with screens)
  const seatC = C(night ? '#2a3a6a' : '#2a4a8a');
  for (const [rz, front] of [[1.25, false], [-0.55, true], [-2.0, true]]) {
    for (let s = 0; s < 3; s++) {
      const x = -0.42 + s * 0.52;
      objs.push(B([x, 0.42, rz], [0.48, 0.12, 0.5], seatC), O('box', [x, 0.95, rz + 0.28], [-0.12, 0, 0], [0.48, 1.0, 0.14], seatC), B([x, 1.43, rz + 0.33], [0.4, 0.1, 0.12], C('#e8e8ec')));
      if (front) {
        objs.push(O('box', [x, 0.95, rz + 0.36], [-0.12, 0, 0], [0.44, 0.96, 0.02], C('#3a3c44')));
        if (o.screen !== false) objs.push(O('plane', [x, 1.12, rz + 0.375], [-0.12, 0, 0], [0.26, 0.16, 1], [1.3, 1.3, 1.3], { mode: 1, tex: T10.map, noShadow: true }));
        objs.push(O('box', [x, 0.72, rz + 0.39], [-0.12, 0, 0], [0.36, 0.22, 0.02], C('#2a2c32')));
      }
    }
    for (let s = 0; s < 4; s++) objs.push(B([-0.68 + s * 0.52, 0.62, rz], [0.05, 0.05, 0.5], C('#4a4c54')));
  }
  // passenger asleep in the row in front (head above the seat), aisle neighbour
  objs.push(O('sph', [0.1, 1.5, -0.25], [0, 0, 0.3], [0.2, 0.22, 0.2], C('#1a1410')));
  // reading lights + seatbelt sign
  objs.push(O('plane', [0.6, 1.73, -0.1], [PI / 2, 0, 0], [0.12, 0.06, 1], C(Math.sin(t * 0.5) > -2 ? '#ffd890' : '#000', 2.5), { mode: 1, noShadow: true }));
  // outside: sun, cloud sea, wing
  const sd = norm(night ? [-1, 0.22, -0.5] : day ? [-1, 0.35, -0.6] : [-1, lerp(0.04, 0.11, k), -0.62]);
  const cam = { pos: [0.2 + Math.sin(t * 0.3) * 0.01, 1.28 + Math.sin(t * 1.7) * 0.004, 0.95], target: [-4, lerp(0.75, 0.95, k), -1.6], up: [0, 1, 0], fov: 64, far: 2000 };
  const cloudC = night ? C('#3a4a6a') : day ? C('#f4f6fa') : C('#ffd8c0');
  const r = rnd(11);
  objs.push(B([-500, -40, 0], [1000, 4, 2000], cloudC, { mode: 1 }));
  for (let i = 0; i < 90; i++) {
    const x = -40 - r() * 600, z0 = (r() - 0.5) * 1400, z = mod(z0 + t * 22 + 700, 1400) - 700, s = 20 + r() * 60;
    const lit = night ? 0.9 : 0.85 + 0.3 * r();
    objs.push(O('sph', [x, -38 + r() * 4, z], [0, 0, 0], [s, s * 0.35, s * 1.3], scl(cloudC, lit), { mode: 1, noShadow: true }));
  }
  if (!night) objs.push(O('sph', add(cam.pos, scl(sd, 900)), [0, 0, 0], [34, 34, 34], C('#fff0d0', 1.3), { mode: 1, noShadow: true }), O('plane', add(cam.pos, scl(sd, 950)), dirRot(scl(sd, -1)), [420, 240, 1], C(day ? '#ffffff' : '#ff9050', 0.12), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  else { objs.push(O('sph', add(cam.pos, scl(sd, 900)), [0, 0, 0], [18, 18, 18], C('#f0f4ff', 4), { mode: 1, noShadow: true })); }
  // wing: root under us, sweeping back and out
  const wingC = C(night ? '#3a4050' : '#b8bcc6', night ? 0.6 : 0.85); const flex = Math.sin(t * 0.9) * 0.08;
  const root = [-1.2, -0.35 + 0, -1.0], mid = [-8, 0.15 + flex * 0.3, 1.5], tip = [-15.5, 0.75 + flex, 4.0];
  const WE = { mode: 1 };
  objs.push(seg(M4.ident(), root, mid, [3.8, 0.24], wingC, WE), seg(M4.ident(), mid, tip, [2.2, 0.16], wingC, WE));
  objs.push(seg(M4.ident(), add(root, [0, 0.02, -1.85]), add(mid, [0, 0.02, -1.05]), [0.12, 0.2], scl(wingC, 0.8)), seg(M4.ident(), add(root, [0, 0.05, 1.7]), add(tip, [0, 0.05, 0.95]), [0.25, 0.08], C('#8a909a')));
  objs.push(O('box', [tip[0] - 0.1, tip[1] + 0.8, tip[2] + 0.3], [0, 0, -0.25], [0.12, 1.6, 1.0], wingC));
  objs.push(O('cyl', [-5.0, -0.9, -0.6], [PI / 2, 0, 0], [1.5, 3.4, 1.5], C(night ? '#4a5060' : '#b0b4bc')), O('cyl', [-5.0, -0.9, -2.32], [PI / 2, 0, 0], [1.2, 0.1, 1.2], C('#2a2c30')), B([-5.0, -0.25, 0.4], [0.25, 0.6, 1.6], wingC));
  const blink = mod(t, 1.2) < 0.12 ? 1 : 0;
  objs.push(O('sph', [tip[0] - 0.1, tip[1] + 0.1, tip[2] - 0.7], [0, 0, 0], [0.16, 0.16, 0.16], C('#ff3a2a', 2 + 10 * blink), { mode: 1 }));
  if (blink) objs.push(O('plane', [tip[0] - 0.1, tip[1] + 0.1, tip[2] - 0.7], dirRot(sub(cam.pos, tip)), [3, 3, 1], C('#ff4a3a', 0.5), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  if (night) skyStars(objs, cam, t, 1);
  objs.push(skyDome(cam));
  const winL = night ? C('#6a80b0', 0.5) : day ? C('#e8f0ff', 1.2) : C('#ffb080', 1.4);
  return {
    objs, cam, sun: { dir: scl(sd, -1), col: night ? C('#8090c0', 0.25) : C(day ? '#fff4e0' : '#ffb070', day ? 1.4 : 1.8), center: [-0.3, 0.9, -0.3], ext: 3.5 },
    hemi: { sky: C(night ? '#3a4a7a' : '#c8d0e0', night ? 0.3 : 0.38), gnd: C('#4a4a54', 0.22) },
    pls: [{ p: [-0.6, 1.2, 0.35], c: scl(winL, 0.6 * (0.3 + 0.7 * shadeK)), r: 2.0 }, { p: [0.6, 1.7, -0.1], c: C('#ffe0b0', 0.6), r: 2.2 }, { p: [-0.6, 1.2, -0.85], c: scl(winL, 0.6), r: 2 }],
    sky: night ? { top: C('#050a1a'), hor: C('#1a2a4a') } : day ? { top: C('#2a6ad0'), hor: C('#c8e0ff') } : { top: lerp3(C('#2a3a7a'), C('#4a70b8'), k), hor: C('#ffa070') },
    fog: { col: night ? C('#1a2a4a') : day ? C('#c8e0ff') : C('#ffb890'), d: 0.0012, start: 120 }, clear: C('#ffb890'),
    post: { exposure: night ? 1.2 : 0.95, bloom: 0.5, th: 1.05, vig: 0.5, warm: night ? -0.05 : day ? 0.02 : 0.15, sat: 1.05, fade: fadeIO(t, dur) },
  };
}

// ---------- CAR WASH (inside the car in an automatic wash tunnel: spray, foam, brushes, exit light) ----------
function sceneCarWash(t, dur, o) {
  ensureT10(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1);
  const led = C(o.led === 'pink' ? '#ff4ab8' : o.led === 'green' ? '#3aff8a' : '#3ab8ff');
  const off = lerp(0, 14, k); // tunnel slides towards us
  // car interior
  const dash = C('#34363c');
  objs.push(B([0, 0.86, -0.62], [1.7, 0.22, 0.5], dash), O('box', [0, 0.99, -0.82], [0.5, 0, 0], [1.7, 0.05, 0.4], dash));
  objs.push(B([0, 0.82, -1.65], [1.8, 0.1, 1.8], C(o.car || '#7a1e24')), B([0, 0.6, 1.2], [1.8, 0.1, 3], C('#2a2a30')));
  objs.push(B([0, 1.52, 0.2], [1.7, 0.06, 1.2], C('#3a3a40')));
  for (const sx of [-1, 1]) { objs.push(seg(M4.ident(), [sx * 0.8, 0.96, -0.86], [sx * 0.74, 1.5, -0.3], [0.08, 0.1], dash)); objs.push(B([sx * 0.86, 1.15, 0.3], [0.06, 0.7, 1.2], C('#2a2a30'))); }
  objs.push(B([0, 1.48, -0.33], [1.5, 0.06, 0.06], dash));
  // rear-view mirror + swinging tasbih
  objs.push(B([0.05, 1.4, -0.36], [0.26, 0.08, 0.03], C('#1a1a1e')), O('plane', [0.05, 1.4, -0.344], [0, PI, 0], [0.24, 0.06, 1], C('#8a9aaa', 0.6), { mode: 1, noShadow: true }));
  if (o.tasbih !== false) { const sw = Math.sin(t * 1.6) * 0.18 + (k > 0.3 && k < 0.7 ? Math.sin(t * 5) * 0.05 : 0); for (let i = 0; i < 14; i++) { const u = i / 13, a = sw * u; objs.push(O('sph', [0.05 + Math.sin(a) * 0.2 * u + Math.sin(u * PI) * 0.03, 1.36 - u * 0.2, -0.36 + Math.sin(u * PI * 2) * 0.02], [0, 0, 0], [0.018, 0.018, 0.018], C('#3a8a6a'))); } objs.push(O('cone', [0.05 + Math.sin(sw) * 0.2, 1.13, -0.36], [PI, 0, 0], [0.03, 0.06, 0.03], C('#d8b050'))); }
  // tunnel walls + ceiling with LED strips
  objs.push(B([0, -0.05, -6], [5, 0.1, 30], C('#2a2c30'), { tex: T.asphalt, uvr: [0, off * 0.1, 3, 15] }));
  for (const sx of [-1, 1]) { objs.push(B([sx * 2.3, 1.6, -6], [0.1, 3.2, 30], [1, 1, 1], { tex: T10.washWall, uvr: [off / 4, 0, 8, 1] })); for (const y of [0.5, 2.6]) objs.push(B([sx * 2.24, y, -6], [0.02, 0.05, 30], scl(led, 3), { mode: 1, noShadow: true })); }
  objs.push(B([0, 3.25, -6], [4.7, 0.1, 30], C('#2a2e34')));
  // exit: bright daylight opening at the end
  const exitZ = -17 + off;
  objs.push(B([0, 1.6, exitZ - 0.2], [4.6, 3.2, 0.1], C('#fff4e0', 0.5 + 1.2 * k * k), { mode: 1, noShadow: true }));
  objs.push(O('plane', [0, 1.6, exitZ + 0.3], [0, 0, 0], [9, 6, 1], C('#fff0d8', 0.04 + 0.25 * k * k), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(B([0, 3.0, exitZ + 0.5], [1.6, 0.3, 0.05], [1, 1, 1], { mode: 1, tex: T10.washSign, noShadow: true }));
  // station 1: spray arch
  const s1 = -4 + off;
  for (const sx of [-1, 1]) objs.push(B([sx * 1.9, 1.5, s1], [0.12, 3, 0.12], C('#c8ccd0')));
  objs.push(B([0, 2.95, s1], [3.9, 0.12, 0.12], C('#c8ccd0')));
  // station 2: side brushes + top brush (rotating strips)
  const s2 = -7.5 + off;
  const brushCols = [C('#2a6ae0'), C('#e83a5a'), C('#2a6ae0'), C('#f0f0f0')];
  for (const sx of [-1, 1]) {
    const bx = sx * (1.25 + 0.1 * Math.sin(t * 2)); objs.push(B([bx, 3.0, s2], [0.1, 0.3, 0.1], C('#888')));
    for (let i = 0; i < 16; i++) { const a = t * 6 * sx + i / 16 * PI * 2; objs.push(O('box', [bx + Math.cos(a) * 0.38, 1.45, s2 + Math.sin(a) * 0.38], [0, -a, 0], [0.06, 2.6, 0.14], brushCols[i % 4])); }
    objs.push(O('cyl', [bx, 1.45, s2], [0, 0, 0], [0.4, 2.6, 0.4], C('#2a4a8a')));
  }
  const tby = 1.95 + 0.25 * sstep(-1.5, 0, s2) ;
  for (let i = 0; i < 16; i++) { const a = t * 5 + i / 16 * PI * 2; objs.push(O('box', [0, tby + Math.cos(a) * 0.36, s2 + 0.6 + Math.sin(a) * 0.36], [a, 0, 0], [2.4, 0.06, 0.14], brushCols[i % 4])); }
  // station 3: rinse arch + dryer
  const s3 = -11 + off;
  for (const sx of [-1, 1]) objs.push(B([sx * 1.9, 1.5, s3], [0.12, 3, 0.12], C('#c8ccd0')));
  objs.push(B([0, 2.95, s3], [3.9, 0.12, 0.12], C('#c8ccd0')), B([0, 2.6, s3 - 2], [2.6, 0.5, 0.8], C('#d8dce0')));
  // spray streaks from the arches (and dripping water on the glass)
  const spray = sstep(0.12, 0.2, k) * (1 - sstep(0.34, 0.42, k)) + sstep(0.62, 0.7, k) * (1 - sstep(0.84, 0.9, k));
  const r = rnd(3);
  for (let i = 0; i < 70 * spray; i++) {
    const sz = (k < 0.5 ? s1 : s3), u = mod(t * 3 + r(), 1), x = (r() - 0.5) * 3.6;
    objs.push(O('box', [x, 2.9 - u * 2.2, sz + u * 0.8], [0.4, 0, 0], [0.01, 0.35, 0.01], C('#e0f4ff', 0.8), { additive: true, mode: 3, noShadow: true }));
  }
  // windscreen foam + rivulets (on the glass plane)
  const foam = sstep(0.36, 0.48, k) * (1 - sstep(0.68, 0.8, k));
  const gl = (u, v) => [u, lerp(0.99, 1.47, v), lerp(-0.86, -0.36, v)];
  const rf = rnd(19);
  for (let i = 0; i < 90; i++) {
    const u = (rf() - 0.5) * 1.5, v = rf(), grow = clamp(foam * 1.6 - rf() * 0.6, 0, 1), slide = mod(t * 0.05 * rf(), 0.2);
    if (grow <= 0.01) continue; const p = gl(u, clamp(v - slide, 0, 1)); const s = (0.05 + rf() * 0.09) * grow;
    objs.push(O('sph', [p[0], p[1], p[2] - 0.02], [0.75, 0, 0], [s, s, s * 0.35], C('#f2f6fa', 1.05)));
  }
  const wet = Math.max(spray, foam * 0.6);
  for (let i = 0; i < 40 * wet; i++) { const u = (rf() - 0.5) * 1.5, v = 1 - mod(t * (0.2 + rf() * 0.3) + rf(), 1); const p = gl(u, v); objs.push(O('box', [p[0], p[1], p[2] - 0.01], [0.75, 0, 0], [0.006, 0.06, 0.002], C('#d8ecff', 1.2), { additive: true, mode: 3, noShadow: true })); }
  // camera: driver seat, hands on the wheel
  const cam = { pos: [-0.38, 1.2 + Math.sin(t * 0.7) * 0.004, 0.32], target: [-0.1, 1.05, -8], up: [0, 1, 0], fov: 66 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  const WC = [-0.38, 0.98, -0.42], WM = M4.mul(M4.trs(WC, [-0.35, 0, 0]), M4.ident());
  for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, b = (i + 1) / 16 * PI * 2; objs.push(seg(WM, [Math.cos(a) * 0.19, Math.sin(a) * 0.19, 0], [Math.cos(b) * 0.19, Math.sin(b) * 0.19, 0], [0.035, 0.035], C('#1a1a1e'))); }
  objs.push(G(WM, M4.trs([0, 0, 0], [PI / 2, 0, 0], [0.12, 0.05, 0.12]), 'cyl', C('#2a2a2e')), seg(WM, [-0.18, 0, 0], [0.18, 0, 0], [0.03, 0.03], C('#1a1a1e')));
  if (o.hands !== false) for (const sx of [-1, 1]) { const hp = M4.xform(WM, [sx * 0.18, 0.04, 0.02]); objs.push(seg(M4.ident(), add(cam.pos, [sx * 0.28, -0.55, 0.15]), hp, [0.075, 0.08], C('#3a4252')), O('box', hp, [-0.3, 0, sx * 0.4], [0.06, 0.09, 0.045], POV_SKIN())); }
  const ledPulse = 0.8 + 0.2 * Math.sin(t * 2);
  return {
    objs, cam, sun: { dir: [0, -1, -0.2], col: [0, 0, 0], on: false },
    hemi: { sky: add(scl(led, 0.25), C('#a0a8b8', 0.2)), gnd: C('#1a1a20', 0.2) },
    pls: [{ p: [-1.8, 2.4, -2], c: scl(led, 1.6 * ledPulse), r: 7 }, { p: [1.8, 2.4, -6], c: scl(led, 1.6 * ledPulse), r: 7 }, { p: [0, 2.8, s2], c: C('#e8f0ff', 1.2), r: 6 }, { p: [0, 2, exitZ + 1], c: C('#fff0d8', 0.5 + 2.5 * k * k), r: 10 }, { p: [-0.3, 1.45, 0.1], c: C('#c8d0e0', 0.7), r: 1.8 }],
    fog: { col: C('#1a2028'), d: 0.02, start: 6 }, clear: C('#10141a'),
    post: { exposure: 1.1, bloom: 0.8, th: 0.9, vig: 0.55, warm: 0.0, sat: 1.1, fade: fadeIO(t, dur) },
  };
}

// ---------- ATM AT NIGHT (cash machine in a wall, screen, bills, a man sitting nearby with a cup) ----------
function sceneAtm(t, dur, o) {
  ensureT10(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1);
  const take = 0.4 * dur, lookT = o.look === false ? -1 : (o.look != null ? o.look : 0.65) * dur;
  // sidewalk, street, building wall with bank front
  objs.push(B([0, -0.05, 1], [40, 0.1, 6], C('#6a6a70'), { tex: T10.stone, uvr: [0, 0, 20, 3] }), B([0, -0.15, 6.5], [40, 0.1, 6], C('#2a2c30'), { tex: T.asphalt, uvr: [0, 0, 10, 2] }));
  objs.push(B([0, 0.0, 4], [40, 0.12, 0.2], C('#8a8a8e')));
  objs.push(B([0, 3, -1.15], [40, 6, 0.3], C('#c8c0b0'), { tex: T10.stone, uvr: [0, 0, 16, 3] }));
  objs.push(B([0, 2.55, -0.95], [3.4, 0.5, 0.12], [1, 1, 1], { mode: 1, tex: T10.atmSign, noShadow: true }));
  objs.push(B([0, 2.25, -0.9], [3.6, 0.08, 0.4], C('#2a2c30')));
  // ATM body
  objs.push(B([0, 1.15, -0.95], [0.9, 1.5, 0.12], C('#5a5e66')), B([0, 1.15, -0.88], [0.8, 1.4, 0.04], C('#3a3e46')));
  const amt = o.amount || '200 €', ok = t > take + 2.2;
  objs.push(O('plane', [0, 1.5, -0.85], [-0.12, 0, 0], [0.5, 0.36, 1], [1.4, 1.4, 1.4], { mode: 1, tex: t10Atm(amt, ok), noShadow: true }));
  objs.push(O('box', [0, 1.05, -0.8], [0.5, 0, 0], [0.3, 0.02, 0.22], C('#3a3e46')), O('plane', [0, 1.06, -0.79], [-PI / 2 + 0.5, 0, 0], [0.24, 0.2, 1], [1, 1, 1], { tex: T10.keypad }));
  objs.push(B([0.28, 1.12, -0.84], [0.12, 0.03, 0.04], C('#1a1a1a')), B([0.28, 1.16, -0.83], [0.03, 0.015, 0.01], C('#3aff6a', 2 + 3 * Math.max(0, Math.sin(t * 6))), { mode: 1 }));
  objs.push(B([0, 0.86, -0.85], [0.36, 0.04, 0.06], C('#1a1a1a')));
  // bills sliding out
  const out = sstep(take, take + 0.8, t) * (1 - sstep(take + 1.6, take + 2.1, t));
  for (let i = 0; i < 4; i++) objs.push(B([0 + i * 0.004, 0.86 + i * 0.004, -0.8 + out * 0.08], [0.3, 0.003, out * 0.16 + 0.001], C(i % 2 ? '#d8c890' : '#c8b878')));
  // shop windows further along + lamp posts
  for (const x of [-5.5, 5.5, -11, 11]) { objs.push(O('plane', [x, 1.6, -0.99], [0, 0, 0], [3.6, 2.4, 1], [1, 1, 1], { mode: 1, tex: T6.winNight, noShadow: true }), B([x, 3.0, -0.95], [3.8, 0.12, 0.1], C('#2a2a2e'))); }
  for (const x of [-7, 7]) objs.push(B([x, 2.2, 3.6], [0.12, 4.4, 0.12], C('#2a2a2e')), O('sph', [x, 4.4, 3.4], [0, 0, 0], [0.35, 0.25, 0.35], C('#ffd8a0', 5), { mode: 1 }));
  // passing cars on the street (headlight streaks)
  for (let i = 0; i < 3; i++) { const x = mod(t * 9 + i * 14, 50) - 25; t7Car(objs, x, 6.5 + (i % 2) * 1.8, i % 2 ? 1 : -1, ['#3a3a44', '#8a1a1a', '#d8d8dc'][i], true); }
  // a man sitting against the wall on cardboard, paper cup with coins
  if (o.poor !== false) {
    const PX = -1.7;
    objs.push(O('box', [PX, 0.02, -0.55], [0, 0, 0], [1.0, 0.02, 0.8], [1, 1, 1], { tex: T10.cardboard }));
    objs.push(...person(M4.trs([PX, 0, -0.75], [0, 0.15, 0]), { skin: '#8d5a3b', shirt: '#4a4a3a', pants: '#3a3a44', sit: true, armL: 0.9, armR: 0.9, face: 'flat', hair: '#2a2420', headYaw: -0.25 }));
    objs.push(B([PX - 0.05, 0.45, -0.45], [0.7, 0.25, 0.5], C('#6a3a3a'), { tex: T.fabric }));
    objs.push(O('cyl', [PX + 0.2, 0.08, -0.05], [0, 0, 0], [0.09, 0.14, 0.09], C('#f0ece0')));
    for (let i = 0; i < 3; i++) objs.push(O('cyl', [PX + 0.2 + (i - 1) * 0.02, 0.14, -0.05], [0.3, 0, 0], [0.02, 0.004, 0.02], C('#d8b050', 1.3)));
  }
  // camera: in front of the ATM, then turns towards the man
  const turn = lookT >= 0 ? sstep(lookT, lookT + 2.2, t) : 0;
  const cam = { pos: [0.02 + turn * 0.1, 1.68 + Math.sin(t * 0.7) * 0.006, 0.25 + turn * 1.0], target: lerp3([0, 1.25, -0.9], [-1.6, 0.8, -0.6], turn), up: [0, 1, 0], fov: 60 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  // POV hand: types the code, then takes the bills
  if (turn < 0.5) {
    const tp = t < take ? M4.xform(M4.ident(), [0.05 + Math.sin(t * 7) * 0.04, 1.08 + Math.max(0, Math.sin(t * 14)) * 0.02, -0.7]) : lerp3([0.06, 1.08, -0.7], [0.02, 0.88, -0.66], sstep(take, take + 1, t));
    const lift = sstep(take + 1.2, take + 2.0, t); const hp = add(tp, [0, lift * 0.25, lift * 0.3]);
    objs.push(seg(M4.ident(), add(cam.pos, [0.3, -0.62, 0.1]), hp, [0.08, 0.085], C('#2a2e3a')), O('box', hp, [0.6, 0, 0], [0.07, 0.04, 0.1], POV_SKIN()));
    if (lift > 0.05) objs.push(O('box', add(hp, [0, 0.03, -0.06]), [0.6, 0, 0], [0.2, 0.004, 0.12], C('#d8c890')));
  }
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C('#2a3a5a', 0.35), gnd: C('#1a1a20', 0.2) },
    pls: [{ p: [0, 2.1, -0.4], c: C('#e8f0ff', 1.6), r: 3.5 }, { p: [0, 1.5, -0.6], c: C('#3a7aff', 0.8), r: 1.5 }, { p: [-7, 4.2, 3.4], c: C('#ffc890', 1.5), r: 9 }, { p: [7, 4.2, 3.4], c: C('#ffc890', 1.5), r: 9 }, { p: [-5.5, 1.6, 0], c: C('#ffd8a0', 0.8), r: 4 }, { p: [-1.2, 1.8, 0.4], c: C('#ffd8b0', 0.9), r: 3 }],
    fog: { col: C('#0e1220'), d: 0.03, start: 8 }, clear: C('#0a0e18'),
    post: { exposure: 1.15, bloom: 0.8, th: 0.9, vig: 0.55, warm: 0.0, sat: 1.0, fade: fadeIO(t, dur) },
  };
}

// ---------- MATERNITY NURSERY (window onto rows of newborns in bassinets, nurse, hand on the glass) ----------
function sceneMaternity(t, dur, o) {
  ensureT10(); o = o || {}; const objs = []; const night = o.time === 'night';
  // corridor (camera side) and the nursery behind the glass (z < -0.6)
  objs.push(B([0, -0.05, -3], [8, 0.1, 9], C('#b8c8c4'), { tex: T3.tiles, uvr: [0, 0, 6, 7] }));
  objs.push(B([0, 2.85, -3], [8, 0.1, 9], C('#f4f4f0')));
  objs.push(B([0, 1.4, -5.2], [8, 2.8, 0.1], C('#cfe6dc'), { tex: T10.nursery, uvr: [0, 0, 4, 1.5] }));
  for (const sx of [-1, 1]) objs.push(B([sx * 3.4, 1.4, -3], [0.1, 2.8, 5], C('#cfe6dc'), { tex: T10.nursery, uvr: [0, 0, 3, 1.5] }));
  // glass partition with frame
  const GZ = -0.62;
  objs.push(B([0, 0.45, GZ], [6.8, 0.9, 0.12], C('#c8d4dc')), B([0, 2.5, GZ], [6.8, 0.6, 0.12], C('#c8d4dc')));
  for (const x of [-3.0, -1.0, 1.0, 3.0]) objs.push(B([x, 1.5, GZ], [0.08, 1.5, 0.1], C('#9aa8b4')));
  objs.push(B([0, 0.92, GZ], [6.8, 0.05, 0.16], C('#9aa8b4')), B([0, 2.22, GZ], [6.8, 0.05, 0.12], C('#9aa8b4')));
  for (let i = 0; i < 3; i++) objs.push(O('plane', [-1.8 + i * 1.6, 1.6, GZ + 0.01], [0, 0, 0.6], [0.06, 1.4, 1], C('#ffffff', 0.04), { additive: true, mode: 3, noShadow: true }));
  // wall clock + ceiling lights in the nursery
  objs.push(O('plane', [1.6, 2.25, -5.14], [0, 0, 0], [0.5, 0.5, 1], [1, 1, 1], { tex: t10Clock(o.clock || (night ? '03:17' : '10:05')), mode: 1 }));
  for (const x of [-1.5, 1.5]) for (const z of [-1.8, -4.0]) objs.push(B([x, 2.78, z], [1.2, 0.04, 0.5], C(night ? '#a0b0ff' : '#fffaf0', night ? 0.8 : 1.6), { mode: 1 }));
  // rows of bassinets with swaddled newborns
  const r = rnd(8); const wraps = ['#f4a0b8', '#90bce8', '#f4ece0', '#f0d880', '#a8dcc0'];
  let bi = 0;
  for (const z of [-1.3, -2.6]) for (let i = 0; i < 4; i++) {
    const x = -1.65 + i * 1.1 + (z < -2 ? 0.45 : 0); bi++;
    objs.push(B([x, 0.4, z], [0.1, 0.8, 0.1], C('#b8c0c8')), B([x, 0.1, z], [0.5, 0.05, 0.32], C('#b8c0c8')), B([x, 0.82, z], [0.5, 0.06, 0.3], C('#b8c0c8')));
    // clear plastic tub: pale rim + base, light tint walls
    objs.push(B([x, 0.88, z], [0.8, 0.05, 0.5], C('#eef4fa')));
    for (const sz of [-1, 1]) objs.push(B([x, 0.99, z + sz * 0.245], [0.8, 0.2, 0.012], C('#c8e4f4', 0.22), { additive: true, mode: 3, noShadow: true }), B([x, 1.09, z + sz * 0.245], [0.8, 0.015, 0.02], C('#d0e8f8')));
    for (const sx of [-1, 1]) objs.push(B([x + sx * 0.395, 0.99, z], [0.012, 0.2, 0.5], C('#c8e4f4', 0.22), { additive: true, mode: 3, noShadow: true }), B([x + sx * 0.395, 1.09, z], [0.02, 0.015, 0.5], C('#d0e8f8')));
    objs.push(B([x - 0.2, 1.03, z + 0.255], [0.18, 0.09, 0.006], C(wraps[bi % 5])));
    const br = 1 + 0.05 * Math.sin(t * (2.2 + r()) + bi), wc = C(wraps[bi % 5]);
    objs.push(O('sph', [x - 0.07, 0.99, z], [0, 0, PI / 2], [0.2 * br, 0.44, 0.24 * br], wc));
    for (let f = 0; f < 3; f++) objs.push(O('box', [x - 0.2 + f * 0.11, 1.07 * br - 0.02, z], [0, 0, 0.6], [0.015, 0.1, 0.22], scl(wc, 0.85)));
    objs.push(O('sph', [x + 0.21, 1.01, z], [0, 0, 0], [0.16, 0.15, 0.16], C(t10Skin[bi % 5])), O('sph', [x + 0.25, 1.05, z], [0, 0, 0.5], [0.16, 0.1, 0.17], wc));
    for (const ey of [-0.035, 0.035]) objs.push(B([x + 0.215, 1.09, z + ey], [0.025, 0.004, 0.012], C('#3a2a20')));
    if (bi % 3 === 1) { const wv = Math.sin(t * 3 + bi) * 0.03; objs.push(O('sph', [x + 0.08, 1.09 + wv, z + 0.07], [0, 0, 0], [0.045, 0.045, 0.045], C(t10Skin[bi % 5]))); }
  }
  // nurse moving between the rows
  if (o.nurse !== false) {
    const nx = -0.5 + Math.sin(t * 0.25) * 1.0, lean = 0.25 + 0.15 * Math.sin(t * 0.8);
    objs.push(...person(M4.trs([nx, 0, -3.9], [0, Math.cos(t * 0.25) > 0 ? -PI / 2 : PI / 2, 0]), { skin: '#c68e62', shirt: '#4ab0a8', pants: '#4ab0a8', hijab: '#9a88c0', walk: Math.abs(Math.cos(t * 0.25)), phase: t * 4, armL: 0.6, armR: 0.8, bow: lean * 0.4, face: 'smile' }));
  }
  // camera at the window; POV hand rests on the glass
  const cam = { pos: [0.1 + Math.sin(t * 0.2) * 0.05, 1.62, 0.15], target: [-0.1, 1.0, -2.4], up: [0, 1, 0], fov: 56 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  const hk = o.hand === false ? 0 : sstep((o.hand != null ? o.hand : 0.5) * dur, (o.hand != null ? o.hand : 0.5) * dur + 1.4, t);
  if (hk > 0.01) { const hp = lerp3(add(cam.pos, [0.35, -0.8, -0.2]), [0.32, 1.42, GZ + 0.08], hk); objs.push(seg(M4.ident(), add(cam.pos, [0.33, -0.65, 0.05]), add(hp, [0.02, -0.05, 0.02]), [0.08, 0.085], C('#4a5a6a')), O('box', hp, [0, 0, 0.15], [0.1, 0.12, 0.03], POV_SKIN())); for (let f = 0; f < 4; f++) objs.push(O('box', add(hp, [-0.036 + f * 0.024 - 0.01, 0.1 - Math.abs(f - 1.5) * 0.012, 0]), [0, 0, 0.12 - f * 0.05], [0.021, 0.08, 0.022], POV_SKIN())); objs.push(O('box', add(hp, [0.06, 0.02, 0]), [0, 0, -0.7], [0.022, 0.06, 0.022], POV_SKIN())); }
  const L = night ? C('#a8b8ff', 0.5) : C('#fff4e8', 0.75);
  return {
    objs, cam, sun: { dir: [0.2, -1, -0.3], col: [0, 0, 0], on: false },
    hemi: { sky: C(night ? '#6a78a8' : '#f4f0f0', night ? 0.3 : 0.45), gnd: C('#a8b0b0', 0.25) },
    pls: [{ p: [-1.5, 2.5, -1.8], c: L, r: 5 }, { p: [1.5, 2.5, -1.8], c: L, r: 5 }, { p: [0, 2.5, -4.0], c: L, r: 5 }, { p: [0, 2.4, 0.5], c: C(night ? '#ffc890' : '#f0f0f0', night ? 0.6 : 0.8), r: 3 }],
    fog: { col: C('#e8eef4'), d: 0.0, start: 50 }, clear: C('#e8eef4'),
    post: { exposure: night ? 1.1 : 0.92, bloom: 0.35, th: 1.15, vig: 0.45, warm: night ? -0.02 : 0.06, sat: 1.1, fade: fadeIO(t, dur) },
  };
}

// ---------- STREET IFTAR AT MAGHRIB (long tables, dates and water, lanterns, minaret lights at the adhan) ----------
function sceneIftar(t, dur, o) {
  ensureT10(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1); const nightO = o.time === 'night';
  const adhan = (o.adhan != null ? o.adhan : 0.5) * dur, ad = nightO ? 1 : sstep(adhan, adhan + 0.8, t);
  // street + facades
  objs.push(B([0, -0.05, -20], [12, 0.1, 60], C('#8a8076'), { tex: T10.stone, uvr: [0, 0, 6, 30] }));
  const r = rnd(33); const cols = ['#e8d8c0', '#dcc8a8', '#f0e4d0', '#d8c0a0', '#e4d0b8'];
  for (const sx of [-1, 1]) for (let i = 0; i < 9; i++) {
    const z = 3 - i * 6, h = 7 + r() * 5;
    objs.push(B([sx * 5.2, h / 2, z], [1.2, h, 5.9], C(cols[(i + (sx > 0 ? 2 : 0)) % 5]), { tex: T.plaster }));
    for (let fl = 0; fl < 2; fl++) for (const dz of [-1.4, 1.4]) objs.push(O('plane', [sx * 4.58, 2.2 + fl * 2.8, z + dz], [0, -sx * PI / 2, 0], [0.9, 1.4, 1], [1, 1, 1], { mode: 1, tex: T10.window, noShadow: true, col: C(r() < 0.6 ? '#ffffff' : '#2a2a2a', 0.4 + 1.6 * Math.max(k, ad) * (r() < 0.7 ? 1 : 0.2)) }));
    objs.push(B([sx * 4.5, 0.15, z], [0.2, 0.3, 5.9], C('#a89880')));
  }
  // minaret at the end of the street
  const MZ = -46;
  objs.push(B([0, 6, MZ - 4], [12, 12, 4], C('#e8dcc8'), { tex: T.plaster }));
  objs.push(O('cyl', [0, 10, MZ], [0, 0, 0], [2.2, 20, 2.2], C('#f0e6d4')), O('cyl', [0, 19.4, MZ], [0, 0, 0], [3.2, 0.5, 3.2], C('#e0d4c0')), O('cyl', [0, 21, MZ], [0, 0, 0], [1.6, 3, 1.6], C('#f0e6d4')), O('cone', [0, 24.4, MZ], [0, 0, 0], [1.9, 4, 1.9], C('#2f7a6a')));
  objs.push(O('cyl', [0, 19.75, MZ], [0, 0, 0], [3.0, 0.25, 3.0], C('#9affc0', 0.5 + 6 * ad), { mode: 1 }));
  objs.push(O('plane', [0, 20, MZ + 2], [0, 0, 0], [14, 10, 1], C('#7affb0', 0.18 * ad), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // lanterns (fanous) + string lights across the street
  for (let i = 0; i < 8; i++) { const z = 1 - i * 4.5; t6Bulbs(objs, [-4.4, 5.2, z], [4.4, 5.2, z - 1.5], 14, 0.8, t, 0.5 + 0.5 * Math.max(ad, k)); }
  const lc = ['#ffb040', '#ff5a4a', '#5ac8ff', '#9aff6a', '#ffd04a'];
  for (let i = 0; i < 12; i++) { const z = 0 - i * 3.0, x = (i % 2 ? 1.2 : -1.2) + Math.sin(i) * 0.6, sw = Math.sin(t * 1.3 + i) * 0.06; const y = 4.0 + (i % 3) * 0.3;
    objs.push(seg(M4.ident(), [x, y + 0.35, z], [x, 5.0, z], [0.01, 0.01], C('#333')), O('cyl6', [x, y, z], [sw, 0, sw], [0.22, 0.4, 0.22], C(lc[i % 5], 2 + 3 * Math.max(ad, k * 0.6)), { mode: 1 }), O('cone', [x, y + 0.28, z], [sw, 0, sw], [0.26, 0.18, 0.26], C('#8a6a2a')));
    objs.push(O('plane', [x, y, z], [0, 0, 0], [1.2, 1.2, 1], C(lc[i % 5], 0.25), { additive: true, mode: 3, tex: T.glow, noShadow: true })); }
  // the long table with food
  const TL = 30, TZ = -TL / 2 + 0.6;
  objs.push(B([0, 0.74, TZ], [1.3, 0.05, TL], C('#f6f4ee')), B([0, 0.55, TZ], [1.32, 0.35, TL + 0.02], C('#e8e4dc', 0.9)));
  for (let z = -0.2; z > -TL; z -= 0.7) for (const sx of [-1, 1]) {
    const px = sx * 0.38;
    objs.push(O('cyl', [px, 0.775, z], [0, 0, 0], [0.24, 0.02, 0.24], C('#f0f0f0')));
    for (let d = 0; d < 3; d++) objs.push(O('sph', [px + (d - 1) * 0.04, 0.8, z + (d % 2) * 0.03], [0, d, 0], [0.025, 0.022, 0.04], C('#5a2a14')));
    objs.push(O('cyl', [px - sx * 0.2, 0.8, z + 0.18], [0, 0, 0], [0.13, 0.06, 0.13], C('#e8e0d0')), O('cyl', [px - sx * 0.2, 0.83, z + 0.18], [0, 0, 0], [0.11, 0.005, 0.11], C('#c86a2a')));
    objs.push(O('cyl', [px + sx * 0.12, 0.86, z - 0.2], [0, 0, 0], [0.05, 0.18, 0.05], C('#a8d0f0', 0.9)));
  }
  // people seated on both sides (hands in lap; at the adhan they reach for the dates)
  const rp = rnd(71); let pi = 0;
  for (let z = -0.2; z > -TL + 1; z -= 0.7) for (const sx of [-1, 1]) {
    pi++;
    const reach = ad * sstep(0, 1, mod(t * 0.4 + rp(), 1) * 2) ; const skin = t10Skin[(rp() * 5) | 0];
    const hij = rp() < 0.35 ? ['#3a2a4a', '#2a3a5a', '#5a2a2a', '#e8e0d0'][(rp() * 4) | 0] : null;
    objs.push(...person(M4.trs([sx * 1.05, 0, z], [0, -sx * PI / 2, 0]), { skin, shirt: ['#e8e4d8', '#3a4a6a', '#6a3a2a', '#d8d0c0', '#2a4a3a'][(rp() * 5) | 0], pants: '#2a2a30', hijab: hij, hair: '#1a1410', sit: true, armR: lerp(0.9, 1.5, reach), armL: 0.9, face: 'flat' }));
    objs.push(B([sx * 1.1, 0.25, z], [0.45, 0.5, 0.45], C('#7a4a2a')));
  }
  // sky (sunset fading to dusk after the adhan)
  const cam = { pos: [0.05, 1.3, 1.35], target: [0, 1.1, -14], up: [0, 1, 0], fov: 62, far: 800 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  // POV hands: left rests, right picks a date at the adhan and lifts it
  objs.push(O('cyl', [0.05, 0.775, 0.42], [0, 0, 0], [0.26, 0.02, 0.26], C('#f0f0f0')));
  for (let d = 0; d < 5; d++) if (d || !(t > adhan + 1.4 && o.hand !== false)) objs.push(O('sph', [0.05 + Math.cos(d * 1.3) * 0.06, 0.8, 0.42 + Math.sin(d * 1.3) * 0.05], [0, d, 0], [0.03, 0.026, 0.05], C('#5a2a14')));
  objs.push(O('cyl', [-0.22, 0.86, 0.3], [0, 0, 0], [0.06, 0.2, 0.06], C('#a8d0f0', 0.9)), O('cyl', [0.3, 0.8, 0.3], [0, 0, 0], [0.14, 0.06, 0.14], C('#e8e0d0')), O('cyl', [0.3, 0.832, 0.3], [0, 0, 0], [0.12, 0.005, 0.12], C('#c86a2a')));
  if (o.hand !== false) {
    const pk = sstep(adhan + 0.6, adhan + 1.6, t), lift = sstep(adhan + 1.8, adhan + 3.0, t);
    const dp = [0.05, 0.81, 0.42];
    const hp = lerp3(lerp3([0.3, 0.8, 0.62], add(dp, [0, 0.03, 0]), pk), add(cam.pos, [0.05, -0.3, -0.5]), lift);
    objs.push(seg(M4.ident(), add(cam.pos, [0.25, -0.6, 0.1]), hp, [0.08, 0.085], C('#e8e4d8')), O('box', hp, [0.4, -0.5, 0], [0.07, 0.045, 0.1], POV_SKIN()));
    if (pk > 0.9) objs.push(O('sph', add(hp, [0, 0.04, -0.03]), [0, 0, 0], [0.03, 0.028, 0.05], C('#5a2a14')));
    objs.push(seg(M4.ident(), add(cam.pos, [-0.3, -0.6, 0.1]), [-0.25, 0.79, 0.62], [0.08, 0.085], C('#e8e4d8')), O('box', [-0.25, 0.79, 0.59], [0, 0.3, 0], [0.07, 0.04, 0.1], POV_SKIN()));
  }
  // birds over the roofs, sun glow
  for (let i = 0; i < 6; i++) { const a = t * 0.8 + i; const PM = M4.trs([Math.cos(a) * 6, 12 + Math.sin(a * 1.3) * 1.5, -24 + Math.sin(a) * 6], [0, -a, Math.sin(a) * 0.4]); t6Bird(objs, PM, Math.sin(t * 14 + i) * 0.5, C('#1a1a20'), 0.8); }
  objs.push(skyDome(cam)); if (ad > 0) skyStars(objs, cam, t, 0.3 * ad);
  const top = lerp3(C('#4a5a9a'), C('#141c3a'), ad), hor = lerp3(C('#ffa060'), C('#8a4a5a'), ad);
  const warm = Math.max(ad, k * 0.5);
  return {
    objs, cam, sun: { dir: norm([0.3, -0.25, 1]), col: C('#ffa060', 1.2 * (1 - ad)), center: [0, 1, -4], ext: 9 },
    hemi: { sky: lerp3(C('#e8b8a0', 0.6), C('#5a5a8a', 0.4), ad), gnd: C('#4a3a30', 0.3) },
    pls: [{ p: [0, 4.2, -1], c: C('#ffc070', 0.8 + 1.0 * warm), r: 7 }, { p: [0, 4.2, -9], c: C('#ffc070', 0.8 + 1.0 * warm), r: 8 }, { p: [0, 4.2, -18], c: C('#ffc070', 0.8 + 1.0 * warm), r: 9 }, { p: [0, 20, MZ + 3], c: C('#7affb0', 2 * ad), r: 12 }],
    sky: { top, hor }, fog: { col: hor, d: 0.01, start: 20 }, clear: hor,
    post: { exposure: 1.05, bloom: 0.75, th: 0.95, vig: 0.5, warm: 0.18, sat: 1.08, fade: fadeIO(t, dur) },
  };
}

// ---------- STAIRWELL (old apartment building: climbing the stairs, neighbours' doors, timer light) ----------
function sceneStairwell(t, dur, o) {
  ensureT10(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1); const day = o.time === 'day';
  const N = 16, SH = 0.175, SD = 0.3, Z0 = 0.6, LZ = Z0 - N * SD, TOP = N * SH; // flight from Z0 down to LZ
  const wallC = C('#d8ccb4'), stepC = C('#b8aa98');
  // lower floor, flight of stairs, landing
  objs.push(B([0, -0.05, 2.5], [1.6, 0.1, 4], C('#a89880'), { tex: T3.tiles, uvr: [0, 0, 2, 4] }));
  for (let i = 0; i < N; i++) { const z = Z0 - (i + 0.5) * SD; objs.push(B([0, (i + 0.5) * SH, z], [1.4, SH, SD], stepC, { tex: T10.stone, uvr: [0, 0, 1, 0.3] }), B([0, (i + 1) * SH + 0.01, z + SD / 2 - 0.02], [1.42, 0.02, 0.05], C('#8a7a68'))); }
  objs.push(B([-0.8, TOP - 0.05, LZ - 1.6], [3.2, 0.1, 3.2], C('#c8b8a0'), { tex: T3.tiles, uvr: [0, 0, 3, 3] }));
  // walls (with a wainscot), ceiling
  const WH = TOP + 3.2;
  for (const sx of [-1, 1]) { const zl = sx > 0 ? LZ - 3.2 : LZ; objs.push(B([sx * 0.72, WH / 2, (4.5 + zl) / 2], [0.1, WH, 4.5 - zl], wallC, { tex: T.plaster })); }
  objs.push(B([-2.45, WH / 2, LZ - 1.6], [0.1, WH, 3.2], wallC, { tex: T.plaster }), B([-0.8, WH / 2, LZ - 3.25], [3.4, WH, 0.1], wallC, { tex: T.plaster }));
  objs.push(B([-1.6, WH / 2 + 1.4, LZ + 0.05], [1.8, WH - 2.8, 0.1], wallC, { tex: T.plaster }));
  for (let i = 0; i <= N; i += 2) objs.push(B([0.66, (i * SH) + 0.55, Z0 - i * SD], [0.04, 0.04, SD * 2.05], C('#6a8a6a')));
  objs.push(B([0, WH, (4.5 + LZ - 3.2) / 2], [3.4, 0.1, 4.5 - LZ + 3.2], C('#f0ece4')));
  // handrail along the right wall
  objs.push(seg(M4.ident(), [0.6, 0.95, Z0], [0.6, TOP + 0.95, LZ], [0.05, 0.05], C('#4a3424')));
  for (let i = 0; i <= N; i += 4) objs.push(seg(M4.ident(), [0.68, i * SH + 0.95, Z0 - i * SD], [0.6, i * SH + 0.95, Z0 - i * SD], [0.02, 0.02], C('#2a2a2a')));
  // window on the left wall half-way up (city at night / day)
  objs.push(O('plane', [-0.66, TOP * 0.55 + 1.6, Z0 - N * SD * 0.55], [0, PI / 2, 0], [0.9, 1.3, 1], [1, 1, 1], { mode: 1, tex: day ? T6.winDay : T.night, noShadow: true }));
  objs.push(B([-0.66, TOP * 0.55 + 0.93, Z0 - N * SD * 0.55], [0.12, 0.05, 1.0], C('#e8e4dc')));
  // mailboxes at the bottom
  for (let i = 0; i < 6; i++) objs.push(B([-0.68, 1.0 + (i % 3) * 0.2, 2.0 + Math.floor(i / 3) * 0.35], [0.06, 0.16, 0.3], C('#7a6a4a')));
  // landing: two doors, doormats, shoes, a plant, timer switch
  const DZ = LZ - 3.19;
  for (const [x, n, ajar] of [[-0.35, '12', true], [-1.75, '11', false]]) {
    objs.push(O('plane', [x, TOP + 1.05, DZ + 0.02], [0, 0, 0], [0.9, 2.1, 1], [1, 1, 1], { tex: t10Door(n) }));
    objs.push(B([x, TOP + 2.15, DZ + 0.03], [1.05, 0.08, 0.05], C('#5a3a24')), O('sph', [x + 0.33, TOP + 1.0, DZ + 0.06], [0, 0, 0], [0.05, 0.05, 0.05], C('#d8b050', 1.2)));
    objs.push(B([x, TOP + 0.01, DZ + 0.4], [0.7, 0.02, 0.45], C('#6a3a2a'), { tex: T.rug }));
    if (ajar) objs.push(B([x, TOP + 0.015, DZ + 0.035], [0.86, 0.02, 0.04], C('#ffcf7a', 4), { mode: 1 }));
  }
  const rs = rnd(9);
  for (let i = 0; i < 4; i++) { const x = -0.65 + i * 0.16, z = DZ + 0.75 + (i % 2) * 0.06, c = ['#2a2a2e', '#e8e8e8', '#6a3a2a', '#c83a4a'][i]; for (const s of [-1, 1]) objs.push(O('box', [x + s * 0.035, TOP + 0.04, z], [0, rs() * 0.3, 0], [0.06, 0.07, 0.22], C(c))); }
  objs.push(O('cyl', [-2.2, TOP + 0.2, DZ + 0.3], [0, 0, 0], [0.3, 0.4, 0.3], C('#b05a3a')));
  for (let i = 0; i < 7; i++) objs.push(O('sph', [-2.2 + Math.cos(i) * 0.15, TOP + 0.6 + (i % 3) * 0.12, DZ + 0.3 + Math.sin(i) * 0.12], [0, i, 0.3], [0.25, 0.12, 0.08], C('#3a7a3a')));
  const SWP = [0.66, TOP + 1.25, LZ - 0.4];
  // timer light: goes out, POV hand presses the glowing switch, light back
  const lt = o.light === false || day ? -1 : (o.light != null ? o.light : 0.6) * dur;
  const press = lt >= 0 ? lt + 1.4 : -1;
  const lightOn = lt < 0 || t < lt || t > press + 0.15 ? 1 : 0.0;
  objs.push(B(SWP, [0.03, 0.1, 0.07], C('#e8e4dc')), B([SWP[0] - 0.02, SWP[1], SWP[2]], [0.01, 0.04, 0.04], C('#ff8a20', lightOn ? 1 : 4), { mode: 1 }));
  for (const [y, z] of [[3.3, -1.6], [TOP + 2.6, LZ - 1.4]]) objs.push(O('sph', [0, y + (y > 3 ? 0 : 0), z], [0, 0, 0], [0.22, 0.22, 0.22], C('#fff2d0', 0.3 + 2.2 * lightOn), { mode: 1 }), B([0, y + 0.3, z], [0.02, 0.4, 0.02], C('#222')));
  // camera climbs the flight and stops in front of door 12
  const climb = o.climb !== false; const p = climb ? ease(clamp(k / 0.82, 0, 1)) : 1;
  const zc = lerp(Z0 + 1.2, LZ - 1.2, p), stepH = clamp((Z0 - zc) / SD, 0, N) * SH;
  const bob = climb && p < 1 ? Math.abs(Math.sin(t * 5.5)) * 0.03 : 0;
  const cam = { pos: [-0.15, 1.64 + stepH + bob, zc], target: [lerp(-0.1, -0.3, p), lerp(1.64 + stepH + 1.6, TOP + 1.2, sstep(0.6, 1, p)), zc - 3], up: [0, 1, 0], fov: 64 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (press >= 0 && t > lt + 0.3 && t < press + 1.0) { const u = sstep(lt + 0.3, press, t) * (1 - sstep(press + 0.3, press + 1.0, t)); const hp = lerp3(add(cam.pos, [0.3, -0.7, -0.3]), [SWP[0] - 0.06, SWP[1], SWP[2]], u); objs.push(seg(M4.ident(), add(cam.pos, [0.3, -0.6, 0.05]), hp, [0.08, 0.085], C('#3a3a44')), O('box', hp, [0, PI / 2, 0], [0.06, 0.05, 0.1], POV_SKIN())); }
  const Lc = C('#ffe0a8', 1.4 * lightOn);
  return {
    objs, cam, sun: { dir: [0.4, -0.6, -0.3], col: day ? C('#fff0d8', 0.6) : [0, 0, 0], on: false },
    hemi: { sky: day ? C('#e8e4dc', 0.6) : C('#8a8090', 0.12 + 0.35 * lightOn), gnd: C('#3a3430', 0.2) },
    pls: [{ p: [0, 3.0, -1.4], c: Lc, r: 5.5 }, { p: [0, TOP + 2.4, LZ - 1.4], c: Lc, r: 5 }, { p: [-0.35, TOP + 0.1, DZ + 0.3], c: C('#ffcf7a', 0.9), r: 1.6 }, { p: [-0.5, TOP * 0.55 + 1.6, Z0 - N * SD * 0.55], c: day ? C('#e8f0ff', 1.2) : C('#6a80c0', 0.5), r: 3 }, { p: SWP, c: C('#ff8a20', lightOn ? 0 : 0.4), r: 0.8 }],
    fog: { col: C('#0a0a0c'), d: 0.0, start: 50 }, clear: C('#0a0a0c'),
    post: { exposure: 1.05, bloom: 0.55, th: 1.0, vig: 0.6, warm: 0.12, sat: 0.95, fade: fadeIO(t, dur) },
  };
}

// ---------- MOUNTAIN VILLAGE (earthen houses on terraces, square minaret, smoke, donkey on the path) ----------
function sceneVillage(t, dur, o) {
  ensureT10(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1);
  const tm = o.time || 'dusk'; const day = tm === 'day', night = tm === 'night', dusk = !day && !night;
  const walk = o.walk !== false; const camZ = 6 - t * (walk ? 0.55 : 0);
  // ground, dirt path, dry stone wall
  objs.push(B([0, -0.05, -30], [120, 0.1, 100], C(day ? '#a8906a' : '#7a6a54'), { tex: T.dirt, uvr: [0, 0, 30, 25] }));
  objs.push(B([0.3, -0.02, -8], [2.2, 0.06, 40], C('#b8a080'), { tex: T.dirt, uvr: [0, 0, 1, 12] }));
  const rw = rnd(5);
  for (let z = 10; z > -26; z -= 0.6) for (let j = 0; j < 2; j++) objs.push(O('box', [-1.4 + rw() * 0.08, 0.15 + j * 0.25, z], [rw() * 0.2, rw(), rw() * 0.2], [0.4, 0.26, 0.55], C(['#8a7a68', '#9a8a74', '#7a6a58'][(rw() * 3) | 0])));
  // terraced hillside with earthen houses (rising away from us)
  const r = rnd(19); const cols = ['#b87a4a', '#c88a58', '#a86a3a', '#c89a68', '#b0805a'];
  for (let row = 0; row < 6; row++) {
    const z = -20 - row * 7, base = row * 3.2;
    objs.push(B([0, base - 1.6, z], [80, 3.2 + 0.1, 7.2], C('#8a6a4a'), { tex: T.dirt, uvr: [0, 0, 20, 2] }));
    for (let i = 0; i < 9 - row; i++) {
      const x = -22 + i * (44 / (9 - row)) + r() * 2.5, w = 3 + r() * 2.5, h = 2.6 + r() * 2.2, d = 3 + r() * 2;
      const c = C(cols[(i + row) % 5]);
      objs.push(B([x, base + h / 2, z + 1.5], [w, h, d], c, { tex: T.plaster }), B([x, base + h + 0.12, z + 1.5], [w + 0.15, 0.24, d + 0.15], scl(c, 0.85)));
      const lit = night ? 1 : dusk ? sstep(0.15, 0.6, k + r() * 0.3) : 0;
      for (let wn = 0; wn < 2; wn++) if (r() < 0.75) objs.push(B([x - w / 4 + wn * w / 2, base + h * 0.55, z + 1.5 + d / 2 + 0.02], [0.4, 0.5, 0.03], C(lit > 0.1 ? '#ffc870' : '#2a1a10', lit > 0.1 ? 3 * lit : 1), { mode: lit > 0.1 ? 1 : 0, noShadow: true }));
      if (r() < 0.3) for (let s = 0; s < 5; s++) { const u = mod(t * 0.12 + s / 5 + i * 0.13, 1); objs.push(O('plane', [x + w * 0.3 + Math.sin(t * 0.5 + s) * 0.3 + u * 1.2, base + h + 0.5 + u * 4, z + 1.5], [0, 0, 0], [0.8 + u * 2.4, 0.8 + u * 2.4, 1], C(day ? '#f0f0f0' : '#c8c0d0', 0.1 * (1 - u)), { additive: true, mode: 3, tex: T.soft, noShadow: true })); }
    }
  }
  // square minaret (green tiles, lantern) on the third terrace
  const MX = 6, MZ = -34, MB = 6.4;
  objs.push(B([MX, MB + 4.5, MZ], [2.0, 9, 2.0], C('#d8b890'), { tex: T.plaster }), B([MX, MB + 9.2, MZ], [2.3, 0.4, 2.3], C('#2f7a5a')), B([MX, MB + 10.0, MZ], [1.2, 1.4, 1.2], C('#d8b890')), O('cone', [MX, MB + 11.1, MZ], [0, PI / 4, 0], [1.2, 0.9, 1.2], C('#2f7a5a')));
  for (const [dx, dz] of [[0, 1.01], [1.01, 0]]) objs.push(B([MX + dx, MB + 7.2, MZ + dz], [dx ? 0.03 : 0.5, 0.8, dz ? 0.03 : 0.5], C('#2a2a20')));
  const ml = night ? 1 : dusk ? sstep(0.3, 0.7, k) : 0;
  objs.push(O('sph', [MX, MB + 11.8, MZ], [0, 0, 0], [0.25, 0.25, 0.25], C('#9affc0', 1 + 5 * ml), { mode: 1 }), O('plane', [MX, MB + 10, MZ + 1.5], [0, 0, 0], [5, 5, 1], C('#7affb0', 0.3 * ml), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // walnut/olive trees
  for (let i = 0; i < 10; i++) { const x = (r() < 0.5 ? -1 : 1) * (4 + r() * 12), z = -4 - r() * 14; objs.push(O('cyl', [x, 1.1, z], [0, 0, 0], [0.25, 2.2, 0.25], C('#4a3424')), O('sph', [x, 2.8, z], [0, 0, 0], [2.4, 1.8, 2.4], C(day ? '#5a7a3a' : '#3a4a2a'))); }
  // snowy mountains behind
  const mc = day ? C('#7a8aa0') : night ? C('#1a2030') : C('#6a5a7a');
  for (let i = 0; i < 9; i++) { const x = -160 + i * 40 + r() * 10, h = 50 + r() * 40, z = -180 - r() * 40; objs.push(O('cone', [x, h / 2 - 4, z], [0, r(), 0], [70, h, 50], mc), O('cone', [x, h - 4 - h * 0.14, z], [0, r(), 0], [70 * 0.28, h * 0.28, 50 * 0.28], C(day ? '#f4f6fa' : night ? '#4a5470' : '#ffd8d0', dusk ? 1.1 : 1))); }
  // donkey with panniers led by an old man, walking ahead on the path
  const dz = camZ - 7 - t * (walk ? -0.25 : 0.3) * 0 - 2;
  const DX = 0.4, ph = t * 3;
  objs.push(B([DX, 1.05, dz], [0.45, 0.5, 1.1], C('#7a6a5a')), O('box', [DX, 1.35, dz - 0.65], [-0.6, 0, 0], [0.24, 0.55, 0.24], C('#7a6a5a')), B([DX, 1.55, dz - 0.95], [0.22, 0.22, 0.45], C('#6a5a4a')));
  for (const sx of [-1, 1]) objs.push(O('box', [DX + sx * 0.07, 1.82, dz - 0.82], [0.3, 0, sx * 0.2], [0.05, 0.3, 0.08], C('#5a4a3a')), B([DX + sx * 0.33, 1.0, dz], [0.2, 0.45, 0.6], C(sx > 0 ? '#a83a2a' : '#3a5a8a')));
  for (let l = 0; l < 4; l++) { const lx = DX + (l % 2 ? 0.15 : -0.15), lz = dz + (l < 2 ? -0.4 : 0.4), a = Math.sin(ph + l * PI / 2 + (l < 2 ? 0 : PI)) * 0.3; objs.push(O('box', [lx, 0.42, lz], [a, 0, 0], [0.09, 0.82, 0.09], C('#5a4a3a'))); }
  objs.push(...person(M4.trs([-0.3, 0, dz - 1.4], [0, PI, 0]), { skin: '#a8714c', shirt: '#8a7a5a', pants: '#8a7a5a', walk: 1, phase: ph, armR: 0.6, face: 'flat', hair: '#d8d4cc' }));
  objs.push(B([-0.3, 1.88, dz - 1.4], [0.42, 0.1, 0.42], C('#e8e0d0')));
  // children running, goats on the slope
  for (let i = 0; i < 2; i++) { const cx = -5 + mod(t * 1.6 + i * 6, 12), cz = -15 - i * 1.5; objs.push(...person(M4.mul(M4.trs([cx, 0, cz], [0, PI / 2, 0]), M4.trs([0, 0, 0], [0, 0, 0], [0.65, 0.65, 0.65])), { skin: '#a8714c', shirt: ['#d83a3a', '#3a8ad8'][i], pants: '#3a3a44', walk: 1.3, phase: t * 9 + i, face: 'smile', hair: '#1a1410' })); }
  for (let i = 0; i < 6; i++) { const gx = 6 + i * 1.3 + Math.sin(t * 0.2 + i) * 0.3, gz = -12 - (i % 3) * 1.2; const gc = C(['#e8e0d0', '#3a3028', '#a87a4a'][i % 3]); objs.push(B([gx, 0.5, gz], [0.6, 0.3, 0.28], gc), O('box', [gx - 0.38, 0.62 - 0.1 * Math.max(0, Math.sin(t * 0.7 + i)), gz], [0, 0, 0.5], [0.22, 0.16, 0.14], gc)); for (const lx of [-0.22, 0.22]) objs.push(B([gx + lx, 0.18, gz], [0.06, 0.36, 0.2], gc)); }
  // camera walking along the path
  const cam = { pos: [0.1 + Math.sin(t * 0.4) * 0.05, 1.68 + (walk ? Math.abs(Math.sin(t * 3.4)) * 0.025 : 0), camZ], target: [1.5, lerp(5.5, 7, k), camZ - 30], up: [0, 1, 0], fov: 62, far: 700 };
  objs.push(skyDome(cam)); if (!day) skyStars(objs, cam, t, night ? 1 : sstep(0.4, 1, k) * 0.6);
  const sunD = day ? norm([0.5, 0.6, -0.5]) : night ? norm([-0.4, 0.5, -0.8]) : norm([-0.6, lerp(0.08, 0.01, k), -0.8]);
  if (dusk) objs.push(O('sph', add(cam.pos, scl(sunD, 420)), [0, 0, 0], [14, 14, 14], C('#ffd0a0', 5), { mode: 1, noShadow: true }), O('plane', add(cam.pos, scl(sunD, 440)), dirRot(scl(sunD, -1)), [260, 140, 1], C('#ff8a50', 0.4), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  if (night) skyMoon(objs, cam, sunD, C('#0a1028'));
  const top = day ? C('#3a7ad0') : night ? C('#05081a') : lerp3(C('#3a3a7a'), C('#1a1a4a'), k), hor = day ? C('#c8dcf0') : night ? C('#1a2240') : lerp3(C('#ff9a6a'), C('#c86a6a'), k);
  return {
    objs, cam, sun: { dir: scl(sunD, -1), col: day ? C('#fff4e0', 1.5) : night ? C('#8090c0', 0.35) : C('#ff9a60', lerp(1.4, 0.6, k)), center: [0, 2, camZ - 10], ext: 26 },
    hemi: { sky: day ? C('#c8dcf0', 0.7) : night ? C('#3a4a7a', 0.35) : lerp3(C('#c8a0b0', 0.6), C('#6a5a8a', 0.45), k), gnd: C('#4a3a2a', 0.3) },
    pls: night || dusk ? [{ p: [0, 3, -24], c: C('#ffc070', 1.2 * (night ? 1 : sstep(0.3, 0.8, k))), r: 14 }, { p: [-8, 6, -30], c: C('#ffc070', 1.0 * (night ? 1 : sstep(0.3, 0.8, k))), r: 14 }] : [],
    sky: { top, hor }, fog: { col: hor, d: day ? 0.004 : 0.006, start: 30 }, clear: hor,
    post: { exposure: night ? 1.2 : 1.0, bloom: 0.6, th: 1.0, vig: 0.5, warm: dusk ? 0.2 : 0.05, sat: 1.05, fade: fadeIO(t, dur) },
  };
}

Object.assign(SCENES, { plane_cabin: scenePlaneCabin, car_wash: sceneCarWash, atm: sceneAtm, maternity: sceneMaternity, iftar: sceneIftar, stairwell: sceneStairwell, village: sceneVillage });
