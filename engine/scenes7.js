'use strict';
// Week 2026-11-30 scenes: gaming, highway, attic, garden, farm, moving, gas_station
let T7 = null;
const T7C = {};
function ensureT7() {
  ensureT6(); if (T7) return; T7 = {};
  // video game landscape (scrolls horizontally on the monitor)
  T7.game = texFromCanvas(mkCanvas(512, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#120a3a'); gr.addColorStop(0.55, '#7a2a8a'); gr.addColorStop(0.75, '#ff7a5a'); gr.addColorStop(1, '#1a0a2a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffd36a'; g.beginPath(); g.arc(300, 150, 42, 0, PI * 2); g.fill();
    const r = rnd(4); const ridge = (y0, amp, col, seed) => { const rr = rnd(seed); g.fillStyle = col; g.beginPath(); g.moveTo(0, h); let y = y0; for (let x = 0; x <= w; x += 16) { y = y0 - Math.abs(Math.sin(x * 0.012 * PI * 2 / 6.0 + seed)) * amp - rr() * 10; g.lineTo(x, y); } g.lineTo(w, h); g.fill(); };
    ridge(180, 60, '#3a1450', 2); ridge(200, 40, '#22103a', 5);
    g.fillStyle = '#0a0418'; g.fillRect(0, 196, w, h - 196);
    g.strokeStyle = '#ff3ad0'; g.lineWidth = 2; for (let x = -w; x < w * 2; x += 32) { g.beginPath(); g.moveTo(w / 2 + (x - w / 2) * 0.25, 196); g.lineTo(x, h); g.stroke(); }
    for (let y = 200; y < h; y += (y - 190) * 0.35 + 3) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.fillStyle = '#ffffff'; g.fillRect(r() * w, r() * 100, 2, 2); }
  }), true);
  // HUD on top of the game (transparent background)
  T7.hud = texFromCanvas(mkCanvas(512, 288, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#101018'; g.fillRect(16, 16, 164, 20); g.fillStyle = '#3aff6a'; g.fillRect(18, 18, 120, 16);
    g.fillStyle = '#101018'; g.fillRect(16, 40, 164, 12); g.fillStyle = '#3ab0ff'; g.fillRect(18, 42, 80, 8);
    txt(g, 'LVL 47', w - 20, 28, 26, '#ffffff', 'right', 600); txt(g, '12 / 30', w - 20, 60, 22, '#ffd36a', 'right', 600);
    // player character (seen from behind) + crosshair
    g.fillStyle = '#1a1a24'; g.fillRect(236, 196, 40, 56); g.fillStyle = '#3ad0ff'; g.fillRect(240, 200, 32, 22); g.fillStyle = '#1a1a24'; g.fillRect(242, 170, 28, 28); g.fillRect(238, 250, 14, 30); g.fillRect(260, 250, 14, 30);
    g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.beginPath(); g.arc(w / 2, 120, 12, 0, PI * 2); g.stroke();
    g.fillStyle = 'rgba(10,10,20,0.85)'; g.fillRect(16, h - 70, 150, 54); g.strokeStyle = '#3aff6a'; g.lineWidth = 2; g.strokeRect(16, h - 70, 150, 54); g.fillStyle = '#ff3a5a'; g.fillRect(84, h - 46, 6, 6);
  }));
  T7.kbd = texFromCanvas(mkCanvas(256, 72, (g, w, h) => {
    g.fillStyle = '#0a0a0e'; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 5; j++) for (let i = 0; i < 16; i++) { const hue = (i * 18 + j * 10) % 360; g.fillStyle = `hsl(${hue},90%,${j === 4 && i > 4 && i < 11 ? 40 : 55}%)`; if (j === 4 && i > 4 && i < 11) { if (i === 5) g.fillRect(4 + i * 15.6, 4 + j * 13.6, 15.6 * 6 - 3, 11); } else g.fillRect(4 + i * 15.6, 4 + j * 13.6, 12.6, 11); }
  }));
  T7.photo = texFromCanvas(mkCanvas(128, 160, (g, w, h) => {
    g.fillStyle = '#f2ead8'; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 10, 0, 120); gr.addColorStop(0, '#d8c4a0'); gr.addColorStop(1, '#a88a62'); g.fillStyle = gr; g.fillRect(10, 10, w - 20, 112);
    g.fillStyle = '#7a5e40'; g.fillRect(10, 92, w - 20, 30); g.fillStyle = '#5a4430'; g.fillRect(70, 52, 40, 40); g.beginPath(); g.moveTo(64, 54); g.lineTo(90, 34); g.lineTo(116, 54); g.fill();
    g.fillStyle = '#3a2c20'; g.fillRect(30, 66, 14, 34); g.beginPath(); g.arc(37, 60, 7, 0, PI * 2); g.fill(); g.fillRect(48, 78, 10, 22); g.beginPath(); g.arc(53, 73, 5, 0, PI * 2); g.fill();
    noiseFillOver(g, w, h, 0.08, 9); g.fillStyle = 'rgba(80,60,40,0.6)'; g.fillRect(24, 134, 70, 3); g.fillRect(24, 142, 46, 3);
  }));
  T7.box = texFromCanvas(mkCanvas(128, 128, (g, w, h) => {
    g.fillStyle = '#c4945c'; g.fillRect(0, 0, w, h); noiseFillOver(g, w, h, 0.07, 14);
    g.fillStyle = 'rgba(120,80,40,0.35)'; g.fillRect(0, 62, w, 2); g.fillStyle = '#d8c69c'; g.fillRect(52, 0, 24, h);
    g.strokeStyle = '#2a2a30'; g.lineWidth = 3; g.beginPath(); g.moveTo(14, 96); for (let x = 14; x < 46; x += 4) g.lineTo(x, 96 + Math.sin(x) * 4); g.stroke(); g.beginPath(); g.moveTo(84, 30); for (let x = 84; x < 116; x += 4) g.lineTo(x, 30 + Math.cos(x * 1.3) * 4); g.stroke();
  }));
  T7.soil = texFromCanvas(mkCanvas(128, 128, (g, w, h) => { g.fillStyle = '#5a3c26'; g.fillRect(0, 0, w, h); noiseFillOver(g, w, h, 0.25, 21); g.fillStyle = 'rgba(30,18,10,0.35)'; for (let i = 0; i < 4; i++) g.fillRect(i * 32 + 10, 0, 6, h); }), true);
  T7.sign = texFromCanvas(mkCanvas(256, 128, (g, w, h) => {
    g.fillStyle = '#1a4aa0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f4f4f4'; g.lineWidth = 5; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#2a8a3a'; g.fillRect(20, 22, 70, 36); g.strokeStyle = '#f4f4f4'; g.lineWidth = 2; g.strokeRect(22, 24, 66, 32); txt(g, 'E40', 55, 41, 24, '#f4f4f4', 'center', 600);
    g.fillStyle = '#f4f4f4'; g.fillRect(110, 30, 110, 9); g.fillRect(110, 48, 70, 9); txt(g, '12 km', 150, 96, 30, '#f4f4f4', 'center', 600);
    g.beginPath(); g.moveTo(40, 112); g.lineTo(55, 74); g.lineTo(70, 112); g.fill();
  }));
  // digit atlas "0123456789,." (transparent) for the fuel pump display
  T7.digits = texFromCanvas(mkCanvas(384, 64, (g, w, h) => { g.clearRect(0, 0, w, h); const s = '0123456789,.'; for (let i = 0; i < 12; i++) txt(g, s[i], i * 32 + 16, 34, 52, '#ffffff', 'center', 600); }));
  T7.totem = texFromCanvas(mkCanvas(128, 320, (g, w, h) => {
    g.fillStyle = '#f2f2f4'; g.fillRect(0, 0, w, h); g.fillStyle = '#c82a2a'; g.fillRect(0, 0, w, 70); g.fillStyle = '#f4f4f4'; g.beginPath(); g.arc(64, 35, 22, 0, PI * 2); g.fill(); g.fillStyle = '#c82a2a'; g.fillRect(52, 24, 24, 22);
    for (let i = 0; i < 3; i++) { g.fillStyle = '#101014'; g.fillRect(10, 90 + i * 72, w - 20, 58); txt(g, ['1,89', '1,79', '1,95'][i], 64, 120 + i * 72, 40, ['#ff3a2a', '#3aff6a', '#ffd23a'][i], 'center', 600); }
  }));
  T7.shop = texFromCanvas(mkCanvas(256, 128, (g, w, h) => {
    g.fillStyle = '#fff4dc'; g.fillRect(0, 0, w, h); const r = rnd(33); const cs = ['#d83a2a', '#2a8ad8', '#f0c030', '#3aa05a', '#f07a20', '#8a3ad8', '#f0f0f0'];
    for (let j = 0; j < 4; j++) { g.fillStyle = '#b8b0a0'; g.fillRect(0, 30 + j * 26, w, 3); for (let x = 4; x < w; x += 7 + r() * 5) { g.fillStyle = cs[(r() * 7) | 0]; g.fillRect(x, 14 + j * 26, 5, 16); } }
    g.fillStyle = 'rgba(40,40,50,0.8)'; g.fillRect(150, 70, 60, 58);
  }));
}
const t7Hsl = (h, s, l) => { const k = (n) => (n + h * 12) % 12, a = s * Math.min(l, 1 - l); const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)); return lin([f(0), f(8), f(4)]); };
function t7Clock(s) { const key = 'clk' + s; if (!T7C[key]) T7C[key] = texFromCanvas(mkCanvas(160, 64, (g, w, h) => { g.fillStyle = '#060404'; g.fillRect(0, 0, w, h); txt(g, s, w / 2, h / 2 + 2, 46, '#ff3a2a', 'center', 600); })); return T7C[key]; }
// world point -> camera-local coordinates (inverse of camWorld)
function t7Local(CW, p) { const d = [p[0] - CW[12], p[1] - CW[13], p[2] - CW[14]]; return [d[0] * CW[0] + d[1] * CW[1] + d[2] * CW[2], d[0] * CW[4] + d[1] * CW[5] + d[2] * CW[6], d[0] * CW[8] + d[1] * CW[9] + d[2] * CW[10]]; }
// a row of digits from the atlas on a parent matrix (plane facing +z of the parent)
function t7Digits(objs, PM, s, x0, y, hgt, col) {
  const map = '0123456789,.';
  for (let i = 0; i < s.length; i++) { const d = map.indexOf(s[i]); if (d < 0) continue; objs.push(G(PM, M4.trs([x0 + i * hgt * 0.5, y, 0], [0, 0, 0], [hgt * 0.5, hgt, 1]), 'plane', col, { mode: 1, tex: T7.digits, uvr: [d / 12, 0, 1 / 12, 1], noShadow: true })); }
}
// simple low-poly car / truck. dir = -1: driving toward -z (same way as the camera), +1: oncoming
function t7Car(objs, x, z, dir, col, lights, truck) {
  const front = z + dir * (truck ? 7.2 : 2.1), back = z - dir * (truck ? 7.2 : 2.1);
  if (truck) {
    objs.push(B([x, 2.1, z - dir * 1.0], [2.5, 2.8, 12], C(col)), B([x, 2.1, z - dir * 1.0 + 0.0], [2.52, 0.4, 12.02], C('#c82a2a')));
    objs.push(B([x, 1.5, z + dir * 6.0], [2.4, 2.4, 2.2], C('#d8dce0')), B([x, 2.1, z + dir * 7.12], [2.2, 0.9, 0.04], C('#1a2028')));
    for (const zz of [z - dir * 5.5, z - dir * 4.2, z + dir * 5.6]) for (const sx of [-1, 1]) objs.push(O('cyl', [x + sx * 1.1, 0.5, zz], [0, 0, PI / 2], [1.0, 0.35, 1.0], C('#111')));
    objs.push(B([x, 0.75, back], [2.5, 0.25, 0.06], C('#333')));
  } else {
    objs.push(B([x, 0.55, z], [1.8, 0.6, 4.2], C(col)), B([x, 1.05, z - dir * 0.25], [1.6, 0.45, 2.1], C(col)), B([x, 1.05, z - dir * 0.25], [1.64, 0.36, 2.0], C('#1a2028')));
    for (const zz of [z - 1.35, z + 1.35]) for (const sx of [-1, 1]) objs.push(O('cyl', [x + sx * 0.86, 0.32, zz], [0, 0, PI / 2], [0.64, 0.24, 0.64], C('#111')));
  }
  const yl = truck ? 0.9 : 0.65, wl = truck ? 1.0 : 0.62;
  for (const sx of [-1, 1]) {
    objs.push(B([x + sx * wl, yl, back + dir * -0.01], [0.3, 0.14, 0.05], C('#ff2a1a', lights ? 6 : 1.2), { mode: 1 }));
    objs.push(B([x + sx * wl, yl, front], [0.3, 0.13, 0.05], C('#fff3d8', lights ? 8 : 1.5), { mode: 1 }));
  }
  if (lights) {
    if (dir < 0) objs.push(O('plane', [x, yl, back + 0.15], [0, 0, 0], [3, 1.3, 1], C('#ff3020', 0.22), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
    else objs.push(O('plane', [x, yl, front + 0.2], [0, 0, 0], [4.5, 2, 1], C('#fff0d0', 0.4), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  }
}

// ---------- GAMING ROOM AT NIGHT (RGB lights, big monitor, controller in hand) ----------
function sceneGaming(t, dur, o) {
  ensureT7(); o = o || {}; const objs = [];
  room(objs, 4.4, 4.8, 2.7, C('#4a4a5c'), T.wood, C('#8a7060'));
  const hue = o.rgb === false ? 0.72 : mod(t * 0.05, 1); const RGB = t7Hsl(hue, 1, 0.55), RGB2 = t7Hsl(mod(hue + 0.35, 1), 1, 0.55);
  const DZ = -3.3, MZ = -3.45;
  // desk + LED strips
  objs.push(B([0, 0.74, DZ], [2.0, 0.05, 0.8], C('#1a1a20')));
  for (const sx of [-0.95, 0.95]) objs.push(B([sx, 0.37, DZ], [0.05, 0.74, 0.75], C('#111114')));
  objs.push(B([0, 0.705, DZ + 0.39], [1.9, 0.015, 0.015], scl(RGB, 4), { mode: 1, noShadow: true }));
  objs.push(B([0, 2.62, -3.72], [4.2, 0.025, 0.025], scl(RGB2, 3), { mode: 1, noShadow: true }), B([-2.12, 2.62, -1.4], [0.025, 0.025, 4.6], scl(RGB2, 3), { mode: 1, noShadow: true }), B([2.12, 2.62, -1.4], [0.025, 0.025, 4.6], scl(RGB2, 3), { mode: 1, noShadow: true }));
  objs.push(O('plane', [0, 1.3, -3.73], [0, 0, 0], [3.0, 1.9, 1], scl(RGB, 0.16), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(O('plane', [0, 2.45, -3.72], [0, 0, 0], [4.4, 0.6, 1], scl(RGB2, 0.12), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // monitor with scrolling game + HUD, explosions flash
  const fx = Math.pow(Math.max(0, Math.sin(t * 2.3) * Math.sin(t * 1.7 + 1)), 6);
  objs.push(B([0, 1.22, MZ], [1.26, 0.74, 0.04], C('#0c0c0e')), B([0, 0.92, MZ - 0.06], [0.07, 0.34, 0.05], C('#1a1a1e')), B([0, 0.775, MZ - 0.02], [0.4, 0.02, 0.24], C('#1a1a1e')));
  objs.push(O('plane', [0, 1.22, MZ + 0.022], [0, 0, 0], [1.19, 0.67, 1], [1.25, 1.25, 1.25], { mode: 1, tex: T7.game, uvr: [mod(t * 0.07, 1), 0, 1, 1], noShadow: true }));
  objs.push(O('plane', [0, 1.22, MZ + 0.025], [0, 0, 0], [1.19, 0.67, 1], [1.6, 1.6, 1.6], { mode: 1, tex: T7.hud, noShadow: true }));
  objs.push(O('plane', [0.1, 1.28, MZ + 0.03], [0, 0, 0], [0.9, 0.6, 1], C('#ffd0a0', 1.2 * fx), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(O('plane', [0, 1.22, MZ + 0.05], [0, 0, 0], [2.2, 1.5, 1], C('#9a6aff', 0.12 + 0.2 * fx), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // speakers, keyboard, mouse pad, cans, headset, clock
  for (const sx of [-1, 1]) objs.push(B([sx * 0.8, 0.92, MZ + 0.05], [0.16, 0.3, 0.18], C('#141418')), O('cyl', [sx * 0.8, 0.95, MZ + 0.141], [PI / 2, 0, 0], [0.1, 0.01, 0.1], scl(RGB, 1.5), { mode: 1, noShadow: true }));
  objs.push(B([-0.08, 0.775, DZ + 0.17], [0.56, 0.025, 0.18], C('#111')), O('plane', [-0.08, 0.789, DZ + 0.17], [-PI / 2, 0, 0], [0.54, 0.16, 1], [1.3, 1.3, 1.3], { mode: 1, tex: T7.kbd, noShadow: true }));
  objs.push(B([0.48, 0.766, DZ + 0.15], [0.36, 0.005, 0.3], C('#15151c')), B([0.48, 0.769, DZ + 0.15], [0.37, 0.003, 0.31], scl(RGB2, 1.2), { mode: 1, noShadow: true }), O('sph', [0.5, 0.785, DZ + 0.17], [0, 0, 0], [0.06, 0.035, 0.1], C('#1a1a1e')));
  objs.push(O('cyl', [0.72, 0.83, DZ - 0.12], [0, 0, 0], [0.065, 0.12, 0.065], C('#2ad06a')), O('cyl', [0.84, 0.83, DZ - 0.02], [0, 0, 0], [0.065, 0.12, 0.065], C('#1a1a1a')), O('cyl', [0.7, 0.8, DZ + 0.08], [0, 0.4, PI / 2], [0.065, 0.12, 0.065], C('#d83a6a')));
  objs.push(O('cyl', [-0.78, 0.95, DZ - 0.15], [0, 0, 0], [0.03, 0.4, 0.03], C('#222')), seg(M4.ident(), [-0.88, 1.08, DZ - 0.15], [-0.78, 1.17, DZ - 0.15], [0.03, 0.03], C('#222')), seg(M4.ident(), [-0.78, 1.17, DZ - 0.15], [-0.68, 1.08, DZ - 0.15], [0.03, 0.03], C('#222')));
  for (const sx of [-1, 1]) objs.push(O('sph', [-0.78 + sx * 0.1, 1.04, DZ - 0.15], [0, 0, 0], [0.06, 0.1, 0.09], C('#1a1a1e')), O('cyl', [-0.78 + sx * 0.13, 1.04, DZ - 0.15], [0, 0, PI / 2], [0.07, 0.005, 0.07], scl(RGB2, 2), { mode: 1, noShadow: true }));
  objs.push(B([-0.5, 0.82, DZ - 0.02], [0.24, 0.1, 0.08], C('#111')), O('plane', [-0.5, 0.82, DZ + 0.021], [0, 0, 0], [0.22, 0.085, 1], [1.4, 1.4, 1.4], { mode: 1, tex: t7Clock(o.clock || '03:12'), noShadow: true }));
  // window with the city asleep, moonlight; bed and shelf
  objs.push(O('plane', [-2.14, 1.55, -1.6], [0, PI / 2, 0], [1.5, 1.2, 1], [0.7, 0.7, 0.75], { mode: 1, tex: T.night, noShadow: true }));
  objs.push(B([-2.12, 1.55, -1.6], [0.05, 1.25, 0.06], C('#2a2a30')), B([-2.12, 2.17, -1.6], [0.06, 0.06, 1.6], C('#2a2a30')), B([-2.12, 0.93, -1.6], [0.12, 0.06, 1.6], C('#2a2a30')));
  objs.push(B([1.55, 0.25, -0.9], [1.1, 0.5, 2.1], C('#4a4a60'), { tex: T.fabric }), O('sph', [1.4, 0.55, -0.6], [0, 0.3, 0], [0.9, 0.25, 1.1], C('#5a5a78'), { tex: T.fabric }));
  objs.push(B([1.5, 1.7, -3.72], [0.9, 0.04, 0.25], C('#222')));
  for (let i = 0; i < 4; i++) objs.push(B([1.2 + i * 0.2, 1.8, -3.68], [0.08, 0.16, 0.08], C(['#d83a3a', '#3a8ad8', '#f0c030', '#3aa05a'][i])));
  objs.push(O('plane', [-1.3, 1.75, -3.73], [0, 0, 0], [0.55, 0.75, 1], [0.5, 0.5, 0.55], { tex: T5.poster }));
  // camera sits back in the chair, controller in both hands
  const cam = { pos: [0.02, 1.2 + Math.sin(t * 0.4) * 0.006, -1.3], target: [0.02, 1.02, -3.45], up: [0, 1, 0], fov: 64 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (o.controller !== false) {
    const j1 = Math.sin(t * 13) * 0.004, j2 = Math.sin(t * 17 + 1) * 0.004;
    const CP = M4.mul(CW, M4.trs([0, -0.235, -0.5], [0.9, 0, 0]));
    objs.push(G(CP, M4.trs([0, 0, 0], [0, 0, 0], [0.17, 0.035, 0.075]), 'box', C('#1c1c24')));
    for (const sx of [-1, 1]) objs.push(G(CP, M4.trs([sx * 0.07, -0.015, 0.035], [0.3, 0, 0], [0.055, 0.05, 0.1]), 'sph', C('#1c1c24')), G(CP, M4.trs([sx * 0.035, 0.02, 0.0], [0, 0, 0], [0.025, 0.01, 0.025]), 'cyl', C('#333')));
    objs.push(G(CP, M4.trs([0, 0.019, -0.034], [0, 0, 0], [0.06, 0.004, 0.008]), 'box', scl(RGB, 2), { mode: 1, noShadow: true }));
    objs.push(...povArm(CW, [-0.27, -0.68, 0.05], [-0.075, -0.245 + j1, -0.47], POV_SLEEVE(), POV_SKIN(), [0.4, 0.3, 0]), ...povArm(CW, [0.27, -0.68, 0.05], [0.075, -0.245 + j2, -0.47], POV_SLEEVE(), POV_SKIN(), [0.4, -0.3, 0]));
  }
  const scrCol = lerp3(C('#8a6aff'), C('#ff9a7a'), 0.5 + 0.5 * Math.sin(t * 0.7));
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C('#28284a', 0.22), gnd: C('#141018', 0.12) },
    pls: [{ p: [0, 1.25, -2.9], c: scl(scrCol, 1.4 + 1.5 * fx), r: 3.6 }, { p: [0, 1.4, -3.55], c: scl(RGB, 0.9), r: 2.6 }, { p: [0, 2.5, -1.5], c: scl(RGB2, 0.35), r: 3.5 }, { p: [-1.8, 1.6, -1.6], c: C('#7080c0', 0.45), r: 3 }, { p: [0, 1.0, -1.6], c: scl(scrCol, 0.5), r: 1.4 }],
    fog: { col: [0, 0, 0], d: 0 }, clear: [0, 0, 0],
    post: { exposure: 1.15, bloom: 0.95, th: 0.8, vig: 0.55, warm: -0.1, sat: 1.1, fade: fadeIO(t, dur) },
  };
}

// ---------- HIGHWAY AT DAWN (driving, trucks, gantry signs, sunrise) ----------
let HW7 = null;
function sceneHighway(t, dur, o) {
  ensureT7(); o = o || {}; const objs = []; const day = o.time === 'day'; const k = clamp(t / dur, 0, 1); const traffic = o.traffic !== false;
  if (!HW7) { const r = rnd(71); HW7 = { trees: [] }; for (let z = 30; z > -1600; z -= 7 + r() * 16) for (const sd of [-1, 1]) if (r() < 0.8) HW7.trees.push([sd * (13 + r() * 30), z + r() * 5, 0.8 + r() * 0.8, (r() * 3) | 0]); }
  const sp = 24, zc = -t * sp;
  const R = (p, s, c, e) => objs.push(B(p, s, c, e));
  R([0, -0.05, zc - 220], [10.6, 0.1, 560], C('#55565c'), { tex: T.asphalt, uvr: [0, 0, 4, 200] });
  R([-9.4, -0.05, zc - 220], [7.4, 0.1, 560], C('#55565c'), { tex: T.asphalt, uvr: [0, 0, 3, 200] });
  R([0, -0.09, zc - 220], [1400, 0.06, 1400], C(day ? '#8aa060' : '#6a7a50'), { tex: T5.grass, uvr: [0, 0, 300, 300] });
  for (const x of [3.6, -3.6, -6.0, -12.8]) R([x, 0.004, zc - 220], [0.16, 0.01, 560], C('#e8e8e8'));
  const base = Math.floor(zc / 12) * 12;
  for (let j = -1; j < 34; j++) { const zz = base - j * 12; R([0, 0.006, zz], [0.15, 0.01, 4.5], C('#f0f0f0')); R([-9.4, 0.006, zz], [0.15, 0.01, 4.5], C('#e0e0e0')); }
  // guardrails + posts
  for (const x of [5.3, -4.6]) { R([x, 0.62, zc - 220], [0.08, 0.32, 560], C('#c4c8cc')); const b4 = Math.floor(zc / 4) * 4; for (let j = -1; j < 40; j++) R([x, 0.35, b4 - j * 4], [0.1, 0.7, 0.1], C('#8a8e92')); }
  // lamp posts on the median (switching off at dawn)
  const lampOn = day ? 0 : 1 - sstep(0.35, 0.6, k);
  const b40 = Math.floor(zc / 40) * 40;
  for (let j = -1; j < 10; j++) { const zz = b40 - j * 40; R([-4.6, 5, zz], [0.14, 10, 0.14], C('#5a5e64')); for (const sx of [-1, 1]) { R([-4.6 + sx * 1.0, 9.9, zz], [2.0, 0.1, 0.15], C('#5a5e64')); R([-4.6 + sx * 1.9, 9.8, zz], [0.5, 0.1, 0.25], C('#ffd8a0', 0.4 + 5 * lampOn), { mode: 1 }); } }
  // gantry with a blue sign every 300 m
  const b300 = Math.floor(zc / 300) * 300;
  for (let j = 0; j < 2; j++) { const zz = b300 - 140 - j * 300; if (zz > zc + 5) continue; for (const x of [5.8, -4.9]) R([x, 3.5, zz], [0.3, 7, 0.3], C('#8a8e92')); R([0.45, 6.9, zz], [10.8, 0.3, 0.3], C('#8a8e92')); objs.push(O('plane', [1.8, 5.9, zz + 0.2], [0, 0, 0], [4.2, 2.1, 1], [0.95, 0.95, 0.95], { tex: T7.sign, em: C('#1a2a4a', 0.15) })); objs.push(O('plane', [-1.9, 5.9, zz + 0.2], [0, 0, 0], [3.0, 1.6, 1], [0.8, 0.8, 0.8], { tex: T7.sign, em: C('#1a2a4a', 0.15) })); }
  // trees + fields along the road
  for (const [x, z, s, kk] of HW7.trees) { if (z > zc + 15 || z < zc - 420) continue; objs.push(O('cyl', [x, 1.2 * s, z], [0, 0, 0], [0.3 * s, 2.4 * s, 0.3 * s], C('#5a4a3a')), O(kk === 2 ? 'cone' : 'sph', [x, (kk === 2 ? 4.2 : 3.4) * s, z], [0, 0, 0], kk === 2 ? [2.2 * s, 5 * s, 2.2 * s] : [3.4 * s, 3.0 * s, 3.4 * s], C(['#4a6a3a', '#5a7a40', '#3a5a3a'][kk]))); }
  for (let i = 0; i < 12; i++) objs.push(O('sph', [-300 + i * 55, -10, zc - 650 - (i % 3) * 40], [0, 0, 0], [120, 50 + (i % 4) * 14, 60], C(day ? '#7a9070' : '#5a5a70')));
  // traffic: truck ahead, cars overtaking on the left, oncoming headlights across the median
  const lit = !day;
  if (traffic) {
    t7Car(objs, 1.8, zc - 42 + t * (o.truckSpeed != null ? o.truckSpeed : 0.9), -1, '#f2f2f0', lit, true);  // truckSpeed: closing speed (m/s) of the truck ahead; lower it for segments > 35 s
    for (let i = 0; i < 3; i++) { const z = zc + 20 - mod(t * 9 + i * 70, 210); t7Car(objs, -1.8, z, -1, ['#3a4a6a', '#a82a2a', '#d8d8dc'][i], lit); }
    for (let i = 0; i < 5; i++) { const z = zc - 320 + mod(t * 52 + i * 64, 330); t7Car(objs, i % 2 ? -7.6 : -11.0, z, 1, ['#2a2a30', '#6a6a70', '#e0e0e0', '#3a5a3a', '#7a2a2a'][i], lit, i === 3); }
  }
  // sun rising ahead
  const sunY = day ? 0.35 : lerp(-0.015, 0.07, k), sunDir = norm([-0.3, sunY, -1]);
  // car interior
  const CM = M4.trs([1.8, 0, zc]); const P = (p, s, c, e) => G(CM, M4.trs(p, [0, 0, 0], s), 'box', c, e);
  objs.push(P([0, 0.88, -0.85], [1.7, 0.22, 0.6], C('#3a3b42')), P([0, 1.0, -0.62], [1.7, 0.06, 0.2], C('#2a2b30')), P([0, 1.66, -0.05], [1.7, 0.08, 0.9], C('#3a3a40')));
  for (const sx of [-0.83, 0.83]) objs.push(G(CM, M4.trs([sx, 1.3, -0.8], [0.45, 0, 0], [0.08, 0.75, 0.08]), 'box', C('#26262a')));
  objs.push(P([0, 1.5, -0.72], [0.26, 0.07, 0.03], C('#1a1a1e')), P([0, 1.5, -0.705], [0.24, 0.055, 0.005], C(day ? '#b8c8d8' : '#c89070', 0.9), { mode: 1 }));
  objs.push(P([-0.38, 0.98, -0.72], [0.34, 0.1, 0.02], C('#ffb070', 1.4), { mode: 1 }), P([0.12, 0.96, -0.66], [0.26, 0.15, 0.02], C('#5ab0ff', 0.9), { mode: 1 }));
  const wc = [-0.38, 0.93, -0.5]; const steer = Math.sin(t * 0.35) * 0.04;
  for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2 + steer; objs.push(G(CM, M4.trs([wc[0] + Math.cos(a) * 0.19, wc[1] + Math.sin(a) * 0.19 * 0.85, wc[2] + Math.sin(a) * 0.19 * 0.5], [0.55, 0, a], [0.06, 0.024, 0.026]), 'box', C('#2c2c32'))); }
  objs.push(G(CM, M4.trs(wc, [0.55 - PI / 2, 0, 0], [0.09, 0.03, 0.09]), 'cyl', C('#222226')));
  for (const sx of [-1, 1]) { const a = (sx < 0 ? PI * 0.85 : PI * 0.15) + steer; const hp = [wc[0] + Math.cos(a) * 0.19, wc[1] + Math.sin(a) * 0.19 * 0.85, wc[2] + Math.sin(a) * 0.19 * 0.5]; objs.push(seg(CM, [-0.38 + sx * 0.32, 0.62, 0.0], hp, [0.065, 0.07], C('#4a5568')), G(CM, M4.trs(hp, [0.5, 0, 0], [0.05, 0.07, 0.045]), 'box', POV_SKIN())); }
  const sway = Math.sin(t * 0.9) * 0.004;
  const cam = { pos: [1.8 - 0.38, 1.27 + sway, zc + 0.05], target: [1.8 - 0.15, 0.98, zc - 40], up: [Math.sin(t * 0.5) * 0.008, 1, 0], fov: 66, far: 1200 };
  objs.push(O('sph', add(cam.pos, scl(sunDir, 420)), [0, 0, 0], [16, 16, 16], C('#fff0c0', 6), { mode: 1, noShadow: true }), O('plane', add(cam.pos, scl(sunDir, 440)), dirRot(scl(sunDir, -1)), [220, 110, 1], C('#ffa060', day ? 0.15 : 0.35), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(skyDome(cam));
  const top = day ? C('#3a78c8') : lerp3(C('#1a2450'), C('#3a5a9a'), k), hor = day ? C('#d8e6ee') : lerp3(C('#f08a60'), C('#ffc890'), k);
  return {
    objs, cam, sun: { dir: scl(sunDir, -1), col: day ? C('#fff4e0', 2.4) : C('#ffb070', lerp(0.6, 1.8, k)), center: [1.8, 0, zc - 12], ext: 18 },
    hemi: { sky: C(day ? '#c8d8f0' : '#8a90c0', day ? 0.6 : 0.5), gnd: C('#504a40', 0.25) },
    pls: [{ p: [1.45, 1.35, zc - 0.25], c: C('#ffc890', day ? 0.5 : 0.9), r: 1.6 }],
    sky: { top, hor, gnd: hor }, fog: { col: hor, d: 0.0045, start: 40 }, clear: hor,
    post: { exposure: 1.05, bloom: 0.75, th: 0.95, vig: 0.42, warm: day ? 0.15 : 0.35, sat: 1.05, fade: fadeIO(t, dur) },
  };
}

// ---------- ATTIC (old trunk, light shaft from the skylight, an old photo) ----------
function sceneAttic(t, dur, o) {
  ensureT7(); o = o || {}; const objs = []; const eve = o.time === 'evening'; const k = clamp(t / dur, 0, 1);
  const wood = C('#8a6a4a');
  objs.push(B([0, -0.05, -2], [5.2, 0.1, 8.4], C('#a8865e'), { tex: T.wood, uvr: [0, 0, 3, 5] }));
  const ang = Math.atan2(2.4, 2.5), L = Math.hypot(2.5, 2.4);
  objs.push(O('box', [-1.25, 1.8, -2], [0, 0, ang], [L + 0.2, 0.08, 8.4], C('#9a7a56'), { tex: T.wood, uvr: [0, 0, 2, 5] }));
  objs.push(O('box', [1.25, 1.8, -2], [0, 0, -ang], [L + 0.2, 0.08, 8.4], C('#9a7a56'), { tex: T.wood, uvr: [0, 0, 2, 5] }));
  objs.push(B([0, 1.5, -6.1], [5.2, 3.1, 0.1], C('#c8b8a0'), { tex: T.plaster }), B([0, 1.5, 2.1], [5.2, 3.1, 0.1], C('#c8b8a0')));
  objs.push(B([0, 2.92, -2], [0.14, 0.14, 8.4], wood));
  for (let z = 1.6; z > -6; z -= 0.9) { for (const sx of [-1, 1]) objs.push(seg(M4.ident(), [sx * 2.4, 0.66, z], [sx * 0.05, 2.86, z], [0.1, 0.12], wood)); if (Math.round(z * 10) % 18 === 0) objs.push(B([0, 2.1, z], [1.85, 0.1, 0.1], wood)); }
  // round gable window (back wall)
  objs.push(O('cyl', [0, 2.0, -6.04], [PI / 2, 0, 0], [0.6, 0.04, 0.6], C(eve ? '#ffb070' : '#fff0d0', eve ? 2.2 : 2.6), { mode: 1, noShadow: true }), O('cyl', [0, 2.0, -6.03], [PI / 2, 0, 0], [0.7, 0.02, 0.7], C('#5a4030')));
  objs.push(B([0, 2.0, -6.01], [0.6, 0.04, 0.02], C('#5a4030')), B([0, 2.0, -6.01], [0.04, 0.6, 0.02], C('#5a4030')));
  // skylight in the right slope + light shaft + bright patch on the floor
  const SKY = [1.15, 1.83, -2.4];
  objs.push(O('box', SKY, [0, 0, -ang], [0.85, 0.03, 0.9], C(eve ? '#ffc890' : '#f4f0e0', eve ? 3 : 3.5), { mode: 1, noShadow: true }));
  objs.push(O('box', add(SKY, [0.01, 0.01, 0]), [0, 0, -ang], [0.95, 0.025, 1.0], C('#4a3424')));
  const sc = eve ? C('#ffb060') : C('#fff0c8'); const FL = eve ? [-0.9, 0.01, -2.3] : [-0.35, 0.01, -2.3];
  const sd = sub(SKY, FL), sl = Math.hypot(sd[0], sd[1]), rz = -Math.asin(sd[0] / sl);
  for (const dz of [-0.3, 0, 0.3]) objs.push(O('plane', [(SKY[0] + FL[0]) / 2, (SKY[1] + FL[1]) / 2, SKY[2] + dz], [0, 0, rz], [0.9, sl * 1.15, 1], scl(sc, 0.16), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(O('plane', FL, [-PI / 2, 0, 0], [1.4, 1.2, 1], scl(sc, 0.55), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  const r = rnd(19);
  for (let i = 0; i < 46; i++) { const u = r(), y = mod(u + t * 0.015 * (0.5 + r()), 1); const p = [lerp(FL[0], SKY[0], y) + (r() - 0.5) * 0.6 + Math.sin(t * 0.4 + i) * 0.05, lerp(FL[1], SKY[1], y), SKY[2] + (r() - 0.5) * 0.9]; objs.push(O('box', p, [0, 0, 0], [0.01, 0.01, 0.01], scl(sc, 3), { mode: 1, noShadow: true })); }
  // clutter: boxes, suitcase, sheet-covered furniture, rolled carpet, books, lamp
  for (const [x, y, z, s] of [[-1.55, 0.3, -2.6, 0.6], [-1.5, 0.85, -2.65, 0.5], [-1.9, 0.25, -3.4, 0.5], [1.6, 0.25, -3.8, 0.5], [1.75, 0.68, -3.7, 0.36]]) objs.push(B([x, y, z], [s * 1.1, s, s], [1, 1, 1], { tex: T7.box }));
  objs.push(B([1.55, 0.32, -1.9], [0.22, 0.64, 0.85], C('#6a3a2a')), B([1.43, 0.32, -1.9], [0.02, 0.66, 0.06], C('#2a1a10')), B([1.43, 0.66, -1.9], [0.06, 0.04, 0.2], C('#2a1a10')));
  objs.push(O('sph', [-0.6, 0.6, -4.6], [0, 0.4, 0], [1.3, 1.25, 0.9], C('#e8e4da'), { tex: T.fabric }), O('sph', [0.9, 0.45, -5.0], [0, 0, 0], [1.0, 0.95, 0.8], C('#ece8e0'), { tex: T.fabric }));
  objs.push(O('cyl', [-1.8, 0.15, -1.2], [PI / 2, 0, 0], [0.3, 1.6, 0.3], [1, 1, 1], { tex: T.rug }));
  for (let i = 0; i < 5; i++) objs.push(B([-0.95, 0.04 + i * 0.07, -2.0 + (i % 2) * 0.03], [0.32, 0.065, 0.24], C(['#6b2b2b', '#2b4a6b', '#3d5a3a', '#7a6233', '#4a3a5a'][i])));
  objs.push(O('cyl', [0.9, 0.7, -3.2], [0, 0, 0], [0.04, 1.4, 0.04], C('#3a3a3a')), O('cone', [0.9, 1.45, -3.2], [PI, 0, 0], [0.4, 0.3, 0.4], C('#d8c8a0')));
  // the trunk with a lid that opens
  const op = o.open != null ? o.open : 0.3; const TZ = -1.15;
  objs.push(B([0, 0.25, TZ], [0.95, 0.5, 0.55], C('#7a4a2a'), { tex: T.wood }));
  for (const sx of [-0.32, 0.32]) objs.push(B([sx, 0.25, TZ], [0.06, 0.51, 0.56], C('#3a3028')));
  objs.push(B([0, 0.42, TZ + 0.28], [0.08, 0.1, 0.02], C('#c8a040')));
  objs.push(B([0, 0.49, TZ], [0.87, 0.02, 0.47], C('#3a2416')));
  const la = sstep(op, op + 0.12, k) * 1.75;
  const LM = M4.trs([0, 0.5, TZ - 0.275], [-la, 0, 0]);
  objs.push(G(LM, M4.trs([0, 0.045, 0.275], [0, 0, 0], [0.97, 0.09, 0.57]), 'box', C('#7a4a2a'), { tex: T.wood }));
  for (const sx of [-0.32, 0.32]) objs.push(G(LM, M4.trs([sx, 0.045, 0.275], [0, 0, 0], [0.06, 0.095, 0.58]), 'box', C('#3a3028')));
  // contents: folded prayer rug, letters, prayer beads, the photo
  objs.push(B([-0.22, 0.52, TZ - 0.02], [0.36, 0.05, 0.36], [1, 1, 1], { tex: T.rug }));
  for (let i = 0; i < 3; i++) objs.push(O('box', [0.22 + i * 0.02, 0.51 + i * 0.008, TZ + 0.08 - i * 0.03], [0, 0.2 * i - 0.2, 0], [0.2, 0.004, 0.13], C('#f0e8d4')));
  for (let i = 0; i < 33; i++) { const a = i / 33 * PI * 2; objs.push(O('sph', [0.18 + Math.cos(a) * 0.07, 0.535, TZ - 0.12 + Math.sin(a) * 0.05], [0, 0, 0], [0.018, 0.018, 0.018], C('#2a6a5a'))); }
  const cam = { pos: [0, 1.08, 0.2], target: [0, 0.52, -1.7], up: [0, 1, 0], fov: 64 };
  const pk = op + 0.2, pu = sstep(pk, pk + 0.14, k);
  cam.target = [0, lerp(0.52, 0.7, pu), -1.7];
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  const fwd = norm(sub(cam.target, cam.pos));
  const P0 = [0.1, 0.53, TZ], P1 = add(add(cam.pos, scl(fwd, 0.5)), [0.02, -0.07, 0]);
  const PP = lerp3(P0, P1, pu);
  objs.push(O('box', PP, [lerp(-PI / 2, Math.atan2(fwd[1], -fwd[2]) * -1 + 0.15, pu), 0.1 * (1 - pu), 0], [0.13, 0.17, 0.004], C('#f2ead8')));
  objs.push(O('plane', add(PP, scl(lerp3([0, 1, 0], scl(fwd, -1), pu), 0.0035)), [lerp(-PI / 2, Math.atan2(fwd[1], -fwd[2]) * -1 + 0.15, pu), 0.1 * (1 - pu), 0], [0.12, 0.16, 1], [0.95, 0.95, 0.95], { tex: T7.photo, noShadow: true }));
  // POV hands: lift the lid, then take the photo
  if (o.hands !== false) {
    const reach = sstep(op - 0.06, op, k) * (1 - sstep(op + 0.1, op + 0.16, k));
    const lidFront = M4.xform(LM, [0.15, 0.1, 0.55]);
    const restR = [0.3, 0.35, TZ + 0.35];
    let hr = lerp3(restR, lidFront, reach);
    const take = sstep(pk - 0.06, pk, k);
    if (take > 0) hr = lerp3(lerp3(restR, add(P0, [0.02, 0.03, 0.05]), take), add(PP, [0.05, -0.06, 0.01]), pu);
    const hl = [-0.36, 0.52, TZ + 0.24];
    objs.push(...povArm(CW, [0.3, -0.62, 0.08], t7Local(CW, hr), POV_SLEEVE(), POV_SKIN()), ...povArm(CW, [-0.3, -0.62, 0.08], t7Local(CW, hl), POV_SLEEVE(), POV_SKIN()));
  }
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C(eve ? '#c09070' : '#c8b49a', 0.32), gnd: C('#5a4030', 0.18) },
    pls: [{ p: [0.3, 1.2, -2.3], c: scl(sc, 1.6), r: 4.5 }, { p: [0, 1.5, -5.4], c: scl(sc, 0.8), r: 3.5 }, { p: [0, 1.4, 0.4], c: C('#c8a888', 0.35), r: 3 }],
    fog: { col: [0, 0, 0], d: 0 }, clear: [0, 0, 0],
    post: { exposure: 1.1, bloom: 0.7, th: 0.95, vig: 0.5, warm: eve ? 0.45 : 0.3, sat: 0.95, fade: fadeIO(t, dur) },
  };
}

// ---------- VEGETABLE GARDEN (grandfather hoeing, planting a seedling) ----------
function sceneGarden(t, dur, o) {
  ensureT7(); o = o || {}; const objs = []; const eve = o.time === 'evening'; const k = clamp(t / dur, 0, 1);
  objs.push(B([0, -0.05, -20], [90, 0.1, 90], C('#8aa860'), { tex: T5.grass, uvr: [0, 0, 30, 30] }));
  objs.push(B([0, -0.03, -5], [0.7, 0.04, 12], C('#b89a70'), { tex: T.dirt, uvr: [0, 0, 1, 6] }));
  const r = rnd(29);
  const bedX = [-2.6, -1.3, 0.75, 2.05, 3.35];
  for (let bi = 0; bi < bedX.length; bi++) {
    const x = bedX[bi]; const z0 = bi === 2 ? 0.2 : -1.2;
    objs.push(B([x, 0.08, (z0 - 9) / 2], [0.95, 0.16, 9 - z0], [1, 1, 1], { tex: T7.soil, uvr: [0, 0, 1, 8] }));
    for (const sx of [-1, 1]) objs.push(B([x + sx * 0.5, 0.1, (z0 - 9) / 2], [0.05, 0.2, 9 - z0], C('#8a6a48'), { tex: T.wood }));
    for (let z = z0 - 0.4; z > -8.6; z -= bi === 2 ? 0.55 : 0.5) {
      const sw = Math.sin(t * 1.3 + z + x) * 0.03;
      if (bi === 0) for (let i = 0; i < 4; i++) objs.push(O('sph', [x + (i - 1.5) * 0.1, 0.24, z + (i % 2) * 0.08], [0, i, 0], [0.24, 0.16, 0.24], C(i % 2 ? '#7ac050' : '#5aa040')));
      if (bi === 1) { objs.push(O('cyl', [x, 0.75, z], [sw, 0, 0], [0.025, 1.3, 0.025], C('#a08a60'))); for (let i = 0; i < 4; i++) objs.push(O('sph', [x + Math.cos(i * 1.7) * 0.12, 0.45 + i * 0.22, z + Math.sin(i * 1.7) * 0.1], [0, 0, 0], [0.28, 0.2, 0.28], C('#3a7a32'))); for (let i = 0; i < 3; i++) objs.push(O('sph', [x + Math.cos(i * 2.3 + 1) * 0.13, 0.55 + i * 0.2, z + Math.sin(i * 2.3 + 1) * 0.13], [0, 0, 0], [0.09, 0.09, 0.09], C(i === 2 ? '#e8a030' : '#d8301e'))); }
      if (bi === 2 && z < -1.2) objs.push(O('cone', [x + Math.sin(z * 7) * 0.15, 0.24, z], [0, z, 0], [0.12, 0.14, 0.12], C('#6ab048')));
      if (bi === 3 && Math.round(z * 2) % 3 === 0) { for (let i = 0; i < 3; i++) { const a = i * 2.1; objs.push(seg(M4.ident(), [x + Math.cos(a) * 0.3, 0.1, z + Math.sin(a) * 0.3], [x, 2.0, z], [0.025, 0.025], C('#a0885a'))); } for (let i = 0; i < 8; i++) objs.push(O('sph', [x + Math.cos(i * 2.4) * (0.25 - i * 0.025), 0.35 + i * 0.2, z + Math.sin(i * 2.4) * (0.25 - i * 0.025)], [0, 0, 0], [0.18, 0.16, 0.18], C('#4a8a3a'))); }
      if (bi === 4) objs.push(O('sph', [x + sw, 0.28, z], [0, 0, 0], [0.42, 0.3, 0.42], C(r() < 0.5 ? '#6a9a8a' : '#5a8a7a')), O('sph', [x + sw, 0.36, z], [0, 0, 0], [0.24, 0.2, 0.24], C('#a8c8a0')));
    }
  }
  // fence with sunflowers, shed, watering can, wheelbarrow
  const FZ = -10;
  for (let x = -7; x <= 7; x += 0.35) objs.push(B([x, 0.55, FZ], [0.12, 1.1, 0.04], C('#e8e2d4')));
  for (const y of [0.35, 0.85]) objs.push(B([0, y, FZ - 0.04], [14, 0.08, 0.04], C('#d8d2c4')));
  for (let i = 0; i < 9; i++) { const x = -4 + i * 1.0 + (i % 2) * 0.2, sw = Math.sin(t * 0.9 + i) * 0.06, h = 2.0 + (i % 3) * 0.3; objs.push(O('cyl', [x, h / 2, FZ + 0.4], [0, 0, sw], [0.05, h, 0.05], C('#5a8a3a'))); const hp = [x - Math.sin(sw) * h, h, FZ + 0.45]; objs.push(O('cyl', hp, [PI / 2 - 0.25, 0, 0], [0.5, 0.05, 0.5], C('#f2c020')), O('cyl', add(hp, [0, -0.01, 0.03]), [PI / 2 - 0.25, 0, 0], [0.26, 0.06, 0.26], C('#5a3a1a'))); }
  objs.push(B([-4.6, 1.1, -7.5], [2.2, 2.2, 1.8], C('#8a6a4a'), { tex: T.wood }), O('box', [-4.6, 2.35, -7.5], [0.18, 0, 0], [2.5, 0.08, 2.2], C('#4a4a50')), B([-3.49, 0.9, -7.3], [0.02, 1.7, 0.75], C('#5a7a8a')));
  objs.push(O('cyl', [-3.2, 0.2, -6.6], [0, 0, 0], [0.32, 0.38, 0.32], C('#3a8a5a')), seg(M4.ident(), [-3.05, 0.2, -6.6], [-2.75, 0.45, -6.6], [0.04, 0.04], C('#3a8a5a')), seg(M4.ident(), [-3.2, 0.42, -6.72], [-3.2, 0.42, -6.48], [0.03, 0.12], C('#3a8a5a')));
  objs.push(B([4.6, 0.45, -5.5], [0.7, 0.3, 1.0], C('#c84a2a')), O('cyl', [4.6, 0.2, -6.05], [0, 0, PI / 2], [0.4, 0.08, 0.4], C('#222')));
  // grandfather hoeing on the right path
  const hoe = Math.sin(t * 1.6);
  const GM = M4.trs([1.4, 0, -4.8], [0, PI - 0.5, 0]);
  objs.push(...person(GM, { skin: '#8d5a3b', shirt: '#d8d0b8', pants: '#5a5040', hair: '#e8e8e8', armL: 1.0 + hoe * 0.35, armR: 1.1 + hoe * 0.35, face: 'flat' }));
  objs.push(G(GM, M4.trs([0, 1.86, 0], [0, 0, 0], [0.62, 0.03, 0.62]), 'cyl', C('#d8c890')), G(GM, M4.trs([0, 1.95, 0], [0, 0, 0], [0.36, 0.16, 0.36]), 'cyl', C('#d8c890')));
  const ha = M4.xform(GM, [0, 1.15 + hoe * 0.1, 0.45]), hb = M4.xform(GM, [0, 0.05 + Math.max(0, hoe) * 0.25, 1.25 - hoe * 0.15]);
  objs.push(seg(M4.ident(), ha, hb, [0.035, 0.035], C('#a08060')), O('box', hb, [0, PI - 0.5, 0], [0.22, 0.04, 0.12], C('#6a6a70')));
  // background: trees, roofs, a distant minaret
  for (let i = 0; i < 12; i++) { const x = -18 + i * 3.3, z = -14 - (i % 3) * 2; objs.push(O('cyl', [x, 1.2, z], [0, 0, 0], [0.3, 2.4, 0.3], C('#5a4a3a')), O('sph', [x, 3.4, z], [0, 0, 0], [3.0, 2.8, 3.0], C(['#4a7a3a', '#5a8a40', '#3a6a38'][i % 3]))); }
  for (let i = 0; i < 6; i++) { const x = -20 + i * 8, z = -24; objs.push(B([x, 2, z], [6, 4, 5], C(['#e8dcc4', '#d8c8b0', '#f0e4d0'][i % 3])), O('box', [x, 4.6, z], [0, 0, PI / 4], [3.6, 3.6, 5.2], C('#a85a3a'))); }
  objs.push(O('cyl', [-12, 7, -40], [0, 0, 0], [1.2, 14, 1.2], C('#f0e8d8')), O('cyl', [-12, 11, -40], [0, 0, 0], [1.8, 0.3, 1.8], C('#e0d8c8')), O('cone', [-12, 15.2, -40], [0, 0, 0], [1.2, 2.4, 1.2], C('#2f7a6a')));
  // butterflies + bees
  for (let i = 0; i < 3; i++) { const ph = t * 0.7 + i * 2.1; const BM = M4.trs([0.5 + Math.sin(ph) * 1.2 + i * 0.5, 0.7 + Math.sin(ph * 2.3) * 0.25 + i * 0.1, -2.2 - i * 0.9 + Math.cos(ph) * 0.6], [0, ph, 0]); const fl = Math.sin(t * 22 + i) * 0.9; const cc = C(['#f0a020', '#f4f4f0', '#3a8ad8'][i], 1.2); for (const sx of [-1, 1]) objs.push(G(BM, M4.mul(M4.trs([0, 0, 0], [0, 0, sx * fl]), M4.trs([sx * 0.045, 0, 0], [PI / 2, 0, 0], [0.09, 0.07, 1])), 'plane', cc, { noShadow: true })); }
  for (let i = 0; i < 4; i++) { const ph = t * 1.5 + i * 1.6; objs.push(O('sph', [-1.3 + Math.sin(ph) * 0.5, 0.9 + Math.sin(ph * 3) * 0.15, -3 - i + Math.cos(ph * 1.3) * 0.4], [0, 0, 0], [0.025, 0.025, 0.035], C('#e8b020'))); }
  for (let i = 0; i < 3; i++) t6Bird(objs, M4.trs([-12 + mod(t * 1.8 + i * 8, 26), 9 + Math.sin(t + i), -26], [0, PI / 2, 0]), Math.sin(t * 9 + i) * 0.6, C('#2a2a30'));
  // kneeling POV, planting a seedling in the bed in front
  const cam = { pos: [0.75, 1.02, 0.75], target: [0.85, 0.35, -4.2], up: [0, 1, 0], fov: 64, far: 400 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  const pl = o.plant != null ? o.plant : 0.3; const HP = [0.75, 0.16, -0.5];
  const down = sstep(pl, pl + 0.1, k), press = sstep(pl + 0.1, pl + 0.16, k) * (1 - sstep(pl + 0.32, pl + 0.42, k)), wd = sstep(pl + 0.32, pl + 0.42, k);
  const SP = [HP[0], lerp(0.36, HP[1], down), HP[2]];
  objs.push(O('cyl', [SP[0], SP[1] + 0.02, SP[2]], [0, 0, 0], [0.012, 0.09, 0.012], C('#5a9a3a')));
  for (let i = 0; i < 4; i++) objs.push(O('sph', [SP[0] + Math.cos(i * 1.6) * 0.035, SP[1] + 0.08, SP[2] + Math.sin(i * 1.6) * 0.035], [0, i, 0], [0.06, 0.012, 0.035], C('#6ac048')));
  if (down < 1) objs.push(O('sph', [SP[0], SP[1] - 0.04, SP[2]], [0, 0, 0], [0.07, 0.06, 0.07], C('#4a3020')));
  objs.push(O('sph', [HP[0], 0.15, HP[2]], [0, 0, 0], [0.2, 0.05 + press * 0.02, 0.2], C('#4a3020')));
  for (let i = 0; i < 5; i++) objs.push(O('cone', [HP[0] + (i - 2) * 0.03, 0.17, HP[2] - 0.42 - (i % 2) * 0.04], [0, i, 0], [0.04, 0.05, 0.04], C('#3a2416')));
  if (o.hands !== false) {
    const pr = Math.sin(t * 6) * 0.008 * press;
    const hl = lerp3(lerp3([0.62, 0.42, -0.25], [SP[0] - 0.035, SP[1] + 0.06, SP[2] + 0.02], sstep(pl - 0.08, pl, k)), [HP[0] - 0.12, 0.2 + pr, HP[2] + 0.02], press), hr = lerp3([0.95, 0.35, -0.3], [HP[0] + 0.12, 0.2 - pr, HP[2] + 0.02], Math.max(press, sstep(pl, pl + 0.1, k) * 0.6));
    const hlF = lerp3(hl, [0.55, 0.42, -0.1], wd), hrF = lerp3(hr, [1.0, 0.42, -0.1], wd);
    objs.push(...povArm(CW, [-0.28, -0.62, 0.08], t7Local(CW, hlF), C('#5a6a7a'), POV_SKIN()), ...povArm(CW, [0.28, -0.62, 0.08], t7Local(CW, hrF), C('#5a6a7a'), POV_SKIN()));
  }
  objs.push(skyDome(cam));
  return {
    objs, cam, sun: { dir: eve ? norm([-0.8, -0.32, 0.4]) : norm([0.6, -0.5, 0.55]), col: C(eve ? '#ffb070' : '#fff0d8', eve ? 2.0 : 2.5), center: [0.5, 0, -3.5], ext: 9 },
    hemi: { sky: C(eve ? '#c8a8a0' : '#c8d8f0', 0.6), gnd: C('#6a6040', 0.3) }, pls: [],
    sky: { top: C(eve ? '#4a5a9a' : '#4a88d0'), hor: C(eve ? '#ffb880' : '#dceaf0'), gnd: C('#8a9a60') }, fog: { col: C(eve ? '#e8b890' : '#d4e2ea'), d: 0.012, start: 14 }, clear: C('#d0e0e8'),
    post: { exposure: 1.0, bloom: 0.55, th: 1.05, vig: 0.4, warm: eve ? 0.45 : 0.18, sat: 1.05, fade: fadeIO(t, dur) },
  };
}

// ---------- SHEEP PASTURE AT DAWN (misty meadow, flock, shepherd, gate) ----------
function sheep(objs, x, z, yaw, s, t, i) {
  const M = M4.trs([x, 0, z], [0, yaw, 0]); const gr = Math.sin(t * 0.8 + i * 1.7); const headDown = gr > 0 ? 1 : 0.35;
  objs.push(G(M, M4.trs([0, 0.62 * s, 0], [0, 0, 0], [0.82 * s, 0.62 * s, 1.15 * s]), 'sph', C('#ece6d8'), { tex: T.fabric }));
  for (let j = 0; j < 3; j++) objs.push(G(M, M4.trs([0, 0.82 * s, (j - 1) * 0.3 * s], [0, 0, 0], [0.55 * s, 0.35 * s, 0.4 * s]), 'sph', C('#f2ede2'), { tex: T.fabric }));
  for (const [lx, lz] of [[-0.22, 0.35], [0.22, 0.35], [-0.22, -0.35], [0.22, -0.35]]) objs.push(G(M, M4.trs([lx * s, 0.2 * s, lz * s], [0, 0, 0], [0.08 * s, 0.4 * s, 0.08 * s]), 'box', C('#2a2420')));
  const HM = M4.mul(M, M4.trs([0, (0.72 - headDown * 0.38 + Math.sin(t * 5 + i) * 0.015 * headDown) * s, 0.6 * s], [0.25 + headDown * 0.7, 0, 0]));
  objs.push(G(HM, M4.trs([0, 0, 0.1 * s], [0, 0, 0], [0.22 * s, 0.24 * s, 0.34 * s]), 'box', C('#2a2420')));
  for (const sx of [-1, 1]) objs.push(G(HM, M4.trs([sx * 0.15 * s, 0.08 * s, 0.02 * s], [0, 0, sx * 0.5], [0.14 * s, 0.04 * s, 0.07 * s]), 'box', C('#2a2420')));
}
let FARM7 = null;
function sceneFarm(t, dur, o) {
  ensureT7(); o = o || {}; const objs = []; const day = o.time === 'day'; const k = clamp(t / dur, 0, 1);
  if (!FARM7) { const r = rnd(63); FARM7 = []; for (let i = 0; i < 26; i++) FARM7.push([(r() - 0.5) * 20, -7.5 - r() * 22, r() * PI * 2, r() < 0.2 ? 0.6 : 0.9 + r() * 0.25]); }
  objs.push(B([0, -0.05, -40], [300, 0.1, 300], C(day ? '#7aa850' : '#6a9058'), { tex: T5.grass, uvr: [0, 0, 100, 100] }));
  for (let i = 0; i < 10; i++) objs.push(O('sph', [-110 + i * 26, -8, -95 - (i % 3) * 18], [0, 0, 0], [50, 22 + (i % 4) * 6, 34], C(day ? '#6a9a5a' : '#5a7a68')));
  // fence with gate in front of the camera
  const FZ = -1.4;
  for (let x = -9; x <= 9.01; x += 1.8) if (Math.abs(x) > 1) objs.push(B([x, 0.6, FZ], [0.12, 1.2, 0.12], C('#7a5a3a'), { tex: T.wood }));
  for (const y of [0.4, 0.8, 1.1]) for (const sx of [-1, 1]) objs.push(B([sx * 5.05, y, FZ], [8.1, 0.08, 0.05], C('#8a6a48'), { tex: T.wood }));
  objs.push(B([-1.0, 0.65, FZ], [0.16, 1.3, 0.16], C('#6a4a30')), B([1.0, 0.65, FZ], [0.16, 1.3, 0.16], C('#6a4a30')));
  const g0 = o.gate === false ? 2 : (o.gate != null ? o.gate : 0.35);
  const ga = sstep(g0, g0 + 0.18, k) * 1.25;
  const GM = M4.trs([-0.92, 0, FZ], [0, ga, 0]);
  for (const y of [0.35, 0.65, 0.95, 1.15]) objs.push(G(GM, M4.trs([0.92, y, 0], [0, 0, 0], [1.84, 0.08, 0.05]), 'box', C('#a07a50'), { tex: T.wood }));
  objs.push(G(GM, M4.trs([0.92, 0.75, 0.03], [0, 0, Math.atan2(0.8, 1.7)], [1.9, 0.07, 0.04]), 'box', C('#a07a50')), G(GM, M4.trs([1.78, 0.75, 0], [0, 0, 0], [0.08, 0.9, 0.06]), 'box', C('#a07a50')));
  // the flock grazing, a lamb trotting, shepherd with staff + dog
  for (let i = 0; i < FARM7.length; i++) { const [x, z, yaw, s] = FARM7[i]; sheep(objs, x + Math.sin(t * 0.12 + i) * 0.4, z + Math.cos(t * 0.1 + i) * 0.3, yaw + Math.sin(t * 0.2 + i) * 0.3, s, t, i); }
  const SH = M4.trs([4.5 - t * 0.12, 0, -16], [0, -PI / 2 - 0.3, 0]);
  objs.push(...person(SH, { skin: '#8d5a3b', shirt: '#7a5a3a', pants: '#5a4a3a', hair: '#e8e2d4', walk: 0.5, phase: t * 2.4, armR: 2.6, face: 'flat' }));
  objs.push(G(SH, M4.trs([0.36, 1.0, 0.25], [0.12, 0, 0], [0.04, 2.0, 0.04]), 'cyl', C('#8a6a48')), G(SH, M4.trs([0, 1.65, 0], [0, 0, 0], [0.46, 0.3, 0.46]), 'sph', C('#e8e2d4')));
  const da = t * 0.7; const DM = M4.trs([3 + Math.cos(da) * 3.5, 0, -12 + Math.sin(da) * 2.5], [0, -da, 0]); const leg = Math.sin(t * 14) * 0.4;
  objs.push(G(DM, M4.trs([0, 0.4, 0], [0, 0, 0], [0.24, 0.24, 0.65]), 'box', C('#2a2420')), G(DM, M4.trs([0, 0.55, 0.38], [0, 0, 0], [0.2, 0.2, 0.26]), 'box', C('#f0ece4')), G(DM, M4.trs([0, 0.48, -0.38], [0.6, 0, 0], [0.05, 0.05, 0.3]), 'box', C('#2a2420')));
  for (const [lx, lz, ph] of [[-0.08, 0.22, 0], [0.08, 0.22, PI], [-0.08, -0.22, PI], [0.08, -0.22, 0]]) objs.push(G(DM, M4.trs([lx, 0.15, lz], [Math.sin(t * 14 + ph) * 0.5, 0, 0], [0.06, 0.32, 0.06]), 'box', C('#2a2420')));
  // barn, hay bales, trees
  const BX = -11, BZ = -22;
  objs.push(B([BX, 2.2, BZ], [7, 4.4, 9], C('#9a3a2a'), { tex: T.wood }), O('box', [BX - 1.9, 5.2, BZ], [0, 0, 0.75], [4.8, 0.2, 9.4], C('#4a4040')), O('box', [BX + 1.9, 5.2, BZ], [0, 0, -0.75], [4.8, 0.2, 9.4], C('#4a4040')));
  objs.push(B([BX + 3.52, 1.6, BZ + 1.5], [0.04, 3.0, 2.6], C('#f0ece4')), B([BX + 3.53, 1.6, BZ + 1.5], [0.04, 2.7, 2.3], C('#7a2a1e')));
  for (const [x, z] of [[-6.5, -17], [-5.2, -18.5], [-7.4, -19]]) objs.push(O('cyl', [x, 0.6, z], [0, 0.4, PI / 2], [1.3, 1.2, 1.3], C('#d8b868'), { tex: T.fabric }));
  for (const [x, z, s] of [[8, -24, 1.2], [12, -30, 1.4], [-18, -34, 1.6], [16, -18, 1.0]]) objs.push(O('cyl', [x, 1.5 * s, z], [0, 0, 0], [0.4 * s, 3 * s, 0.4 * s], C('#5a4a3a')), O('sph', [x, 4.2 * s, z], [0, 0, 0], [4 * s, 3.6 * s, 4 * s], C('#4a7a3a')));
  // low mist drifting over the meadow
  if (!day) for (let i = 0; i < 9; i++) objs.push(O('plane', [-14 + mod(i * 5 + t * 0.4, 30), 0.6 + (i % 3) * 0.3, -6 - i * 3], [0, 0, 0], [12, 2.2, 1], C('#fff0e8', 0.1), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // birds
  for (let i = 0; i < 4; i++) t6Bird(objs, M4.trs([-14 + mod(t * 2.2 + i * 7, 30), 10 + Math.sin(t + i) * 1.5, -30 - i * 3], [0, PI / 2, 0]), Math.sin(t * 8 + i) * 0.6, C('#2a2a30'));
  // camera: hand pushes the gate, then walks into the pasture
  const walk = sstep(g0 + 0.15, 1, k) * 2.6;
  const cam = { pos: [0.15, 1.62 + Math.sin(walk * 3) * 0.015, 0.25 - walk], target: [0.9, 0.95, -14 - walk], up: [0, 1, 0], fov: 66, far: 600 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (o.gate !== false) {
    const push = sstep(g0 - 0.08, g0, k) * (1 - sstep(g0 + 0.12, g0 + 0.2, k));
    const gp = M4.xform(GM, [1.65, 1.05, 0.08]);
    const hr = lerp3([0.55, 1.0, -0.5], gp, push);
    if (push > 0.01) objs.push(...povArm(CW, [0.3, -0.62, 0.08], t7Local(CW, hr), C('#5a4a3a'), POV_SKIN()));
  }
  const sunY = day ? 0.45 : lerp(0.02, 0.09, k), sunDir = norm([0.55, sunY, -1]);
  if (!day) objs.push(O('sph', add(cam.pos, scl(sunDir, 420)), [0, 0, 0], [18, 18, 18], C('#fff0c8', 6), { mode: 1, noShadow: true }), O('plane', add(cam.pos, scl(sunDir, 440)), dirRot(scl(sunDir, -1)), [220, 120, 1], C('#ffa868', 0.55), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(skyDome(cam));
  const top = day ? C('#3a78c8') : C('#5a7ab8'), hor = day ? C('#d8e6ee') : C('#ffc8a0');
  return {
    objs, cam, sun: { dir: scl(sunDir, -1), col: day ? C('#fff4e0', 2.5) : C('#ffc090', 1.9), center: [0, 0, cam.pos[2] - 8], ext: 14 },
    hemi: { sky: C(day ? '#c8d8f0' : '#c0b8d8', 0.6), gnd: C('#5a6a40', 0.3) }, pls: [],
    sky: { top, hor, gnd: hor }, fog: { col: day ? C('#d0dce6') : C('#f4d0b8'), d: day ? 0.006 : 0.014, start: 8 }, clear: hor,
    post: { exposure: 1.0, bloom: 0.7, th: 1.0, vig: 0.4, warm: day ? 0.15 : 0.35, sat: 1.0, fade: fadeIO(t, dur) },
  };
}

// ---------- MOVING DAY (empty flat, boxes, taping, keys) ----------
function sceneMoving(t, dur, o) {
  ensureT7(); o = o || {}; const objs = []; const eve = o.time === 'evening'; const k = clamp(t / dur, 0, 1);
  room(objs, 5, 6.5, 2.7, C('#ece8e0'), T.wood, C('#c8a880'));
  // back-wall window (no curtains), sunlight patch + dust
  const WZ = -5.44;
  objs.push(O('plane', [0.8, 1.45, WZ], [0, 0, 0], [1.7, 1.6, 1], [1.15, 1.15, 1.15], { mode: 1, tex: eve ? T6.winDawn : T6.winDay, noShadow: true }));
  objs.push(B([0.8, 1.45, WZ + 0.02], [0.05, 1.62, 0.06], C('#f4f4f0')), B([0.8, 1.45, WZ + 0.02], [1.72, 0.05, 0.06], C('#f4f4f0')), B([0.8, 0.62, WZ + 0.06], [1.9, 0.06, 0.16], C('#f4f4f0')));
  objs.push(B([0.8, 2.36, WZ + 0.05], [2.0, 0.03, 0.05], C('#888')));
  const sc = eve ? C('#ffb070') : C('#fff2d8');
  objs.push(O('plane', [0.5, 0.012, -3.4], [-PI / 2, 0, 0.15], [1.8, 2.6, 1], scl(sc, 0.4), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(O('plane', [0.65, 0.9, -4.5], [0.6, 0, 0.15], [1.6, 2.2, 1], scl(sc, 0.08), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  const r = rnd(31);
  for (let i = 0; i < 30; i++) { const p = [0.3 + r() * 1.2 + Math.sin(t * 0.3 + i) * 0.05, mod(r() * 2 + t * 0.03, 2) + 0.2, -3.2 - r() * 2]; objs.push(O('box', p, [0, 0, 0], [0.008, 0.008, 0.008], scl(sc, 3), { mode: 1, noShadow: true })); }
  // ghost rectangles where frames used to hang, nails
  for (const [z, w, h] of [[-1.6, 0.9, 0.6], [-3.2, 0.5, 0.7], [-3.9, 0.4, 0.5]]) objs.push(B([-2.44, 1.6, z], [0.01, h, w], C('#faf8f4')), B([-2.43, 1.6 + h / 2 - 0.05, z], [0.03, 0.015, 0.015], C('#555')));
  objs.push(B([2.44, 1.5, -3.2], [0.01, 1.0, 1.4], C('#faf8f4')));
  // doorway on the right wall
  objs.push(B([2.44, 1.05, -1.4], [0.02, 2.1, 0.95], C('#3a3632')), B([2.43, 2.12, -1.4], [0.06, 0.06, 1.05], C('#f4f4f0')));
  // bare bulb swinging slightly
  const bs = Math.sin(t * 0.9) * 0.05; const bulb = [bs, 2.2, -2.4];
  objs.push(seg(M4.ident(), [0, 2.7, -2.4], bulb, [0.012, 0.012], C('#222')), O('sph', bulb, [0, 0, 0], [0.09, 0.12, 0.09], C('#fff4d8', eve ? 5 : 2), { mode: 1, noShadow: true }));
  // boxes everywhere, rolled carpet, mattress, upside-down chair, plant, frame
  for (const [x, y, z, s, ry] of [[-1.7, 0.25, -4.5, 0.5, 0.1], [-1.7, 0.72, -4.5, 0.44, -0.1], [-1.15, 0.25, -4.7, 0.5, 0.3], [-1.8, 0.25, -3.6, 0.5, -0.2], [1.9, 0.25, -4.6, 0.5, 0.2], [1.85, 0.7, -4.55, 0.4, 0], [-1.8, 0.25, -2.0, 0.5, 0.1], [-1.75, 0.68, -2.05, 0.36, 0.4]]) objs.push(O('box', [x, y, z], [0, ry, 0], [s * 1.2, s, s], [1, 1, 1], { tex: T7.box }));
  objs.push(O('cyl', [2.1, 0.17, -2.6], [PI / 2, 0, 0], [0.34, 1.9, 0.34], [1, 1, 1], { tex: T.rug }));
  objs.push(O('box', [2.25, 0.95, -4.0], [0, 0, 0.12], [0.2, 1.9, 1.3], C('#e8e4ec'), { tex: T.fabric }));
  objs.push(B([-0.8, 0.25, -4.9], [0.5, 0.5, 0.5], [1, 1, 1], { tex: T7.box }), B([-0.8, 0.95, -4.9], [0.42, 0.04, 0.42], C('#6a4a34')));
  for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) objs.push(B([-0.8 + dx, 1.17, -4.9 + dz], [0.04, 0.42, 0.04], C('#6a4a34')));
  objs.push(O('cyl', [-0.1, 0.17, -5.1], [0, 0, 0], [0.32, 0.34, 0.32], C('#b05a3a')), O('sph', [-0.1, 0.6, -5.1], [0, 0, 0], [0.6, 0.7, 0.55], C('#3a7a3a')));
  objs.push(O('box', [-2.35, 0.45, -2.9], [0, 0, -0.15], [0.04, 0.85, 0.65], C('#6a4a30')));
  // a friend helping: carries a box to the door, comes back
  if (o.mover !== false) {
    const u = mod(t / 9, 1), go = u < 0.5, w = go ? sstep(0, 0.5, u) : 1 - sstep(0.5, 1, u);
    const mp = lerp3([-1.1, 0, -4.4], [2.1, 0, -1.9], w); const yaw = go ? Math.atan2(3.2, 2.5) : Math.atan2(-3.2, -2.5);
    const MM = M4.trs(mp, [0, yaw, 0]);
    objs.push(...person(MM, { skin: '#c68e62', shirt: '#3a5a7a', pants: '#2d2d33', hair: '#1a1a1a', walk: 1, phase: t * 5.5, armL: go ? 1.4 : null, armR: go ? 1.4 : null, face: 'flat' }));
    if (go) objs.push(G(MM, M4.trs([0, 1.2, 0.42], [0, 0, 0], [0.55, 0.42, 0.42]), 'box', [1, 1, 1], { tex: T7.box }));
  }
  // POV: kneeling at a box, taping it shut (or holding the keys)
  const cam = { pos: [0, 1.15, 0.35], target: [0.15, 0.55, -3.2], up: [0, 1, 0], fov: 64 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  const BZ = -0.75;
  objs.push(B([0, 0.24, BZ], [0.62, 0.48, 0.46], [1, 1, 1], { tex: T7.box }));
  if (o.keys) {
    objs.push(O('plane', [0, 0.483, BZ], [-PI / 2, 0, 0], [0.06, 0.46, 1], C('#d8c69c'), { noShadow: true }));
    const KP = [0.02, -0.1, -0.42], sw = Math.sin(t * 2.2) * 0.25;
    objs.push(...povArm(CW, [0.3, -0.62, 0.05], add(KP, [0.035, 0.0, 0.01]), POV_SLEEVE(), POV_SKIN(), [0, 0, 0.6]));
    const KM = M4.mul(CW, M4.trs(KP, [0, 0, sw]));
    for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; objs.push(G(KM, M4.trs([Math.cos(a) * 0.03, -0.04 + Math.sin(a) * 0.03, 0], [0, 0, a], [0.02, 0.005, 0.005]), 'box', C('#c8c8cc'))); }
    for (const [dx, rot, c] of [[-0.008, 0.15, '#d8b040'], [0.01, -0.2, '#c8c8cc']]) objs.push(G(KM, M4.trs([dx * 1.5, -0.11, 0], [0, 0, rot], [0.016, 0.07, 0.004]), 'box', C(c)), G(KM, M4.trs([dx, -0.07, 0], [0, 0, rot], [0.032, 0.028, 0.005]), 'box', C(c)));
  } else if (o.tape !== false) {
    const tp = sstep(0.12, 0.55, k), tp2 = sstep(0.6, 0.9, k);
    const zA = BZ + 0.24, zB = BZ - 0.24; const zt = lerp(zA, zB, tp);
    objs.push(O('plane', [0, 0.482, (zA + zt) / 2], [-PI / 2, 0, 0], [0.06, Math.max(0.001, zA - zt), 1], C('#e0d0a8'), { noShadow: true }));
    if (tp2 > 0) objs.push(O('plane', [0.31, lerp(0.48, 0.02, tp2) / 2 + 0.24, BZ], [0, PI / 2, 0], [0.06, Math.max(0.001, lerp(0.001, 0.46, tp2)), 1], C('#e0d0a8'), { noShadow: true }));
    const roll = tp2 > 0 ? [0.34, lerp(0.48, 0.05, tp2), BZ] : [0, 0.53, zt - 0.02];
    objs.push(O('cyl', roll, tp2 > 0 ? [0, 0, PI / 2] : [0, 0, PI / 2], [0.1, 0.05, 0.1], C('#c8b890')), O('cyl', roll, [0, 0, PI / 2], [0.05, 0.052, 0.05], C('#6a5a48')));
    objs.push(...povArm(CW, [0.3, -0.62, 0.08], t7Local(CW, add(roll, [0.04, 0.04, 0.04])), POV_SLEEVE(), POV_SKIN()));
    objs.push(...povArm(CW, [-0.3, -0.62, 0.08], t7Local(CW, [-0.2, 0.5, BZ + 0.12]), POV_SLEEVE(), POV_SKIN()));
  }
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C(eve ? '#d8c0a8' : '#e8ecf0', eve ? 0.45 : 0.6), gnd: C('#a08868', 0.3) },
    pls: [{ p: [0.8, 1.6, -4.6], c: scl(sc, 1.6), r: 5 }, { p: [0, 2.1, -2.4], c: C('#fff0d0', eve ? 1.0 : 0.4), r: 4 }, { p: [0, 1.6, 0.4], c: C('#e8e8f0', 0.4), r: 3 }],
    fog: { col: [0, 0, 0], d: 0 }, clear: [0, 0, 0],
    post: { exposure: 1.05, bloom: 0.6, th: 1.0, vig: 0.42, warm: eve ? 0.45 : 0.15, sat: 0.95, fade: fadeIO(t, dur) },
  };
}

// ---------- GAS STATION AT NIGHT (canopy lights, pump counter, rain) ----------
function sceneGasStation(t, dur, o) {
  ensureT7(); o = o || {}; const objs = []; const rain = o.rain !== false; const fill = o.fill !== false;
  objs.push(B([0, -0.05, -10], [90, 0.1, 90], C('#3a3a40'), { tex: T.asphalt, uvr: [0, 0, 22, 22] }));
  objs.push(B([0, -0.04, -4], [12, 0.1, 10], C('#8a8a90'), { tex: T3.tiles, uvr: [0, 0, 6, 5] }));
  // canopy
  const CY = 4.6;
  objs.push(B([0, CY, -4], [12, 0.6, 10], C('#e8e8ec')), B([0, CY + 0.15, 1.01], [12.02, 0.3, 0.04], C('#d82a2a')), B([0, CY + 0.15, -9.01], [12.02, 0.3, 0.04], C('#d82a2a')), B([6.01, CY + 0.15, -4], [0.04, 0.3, 10.02], C('#d82a2a')), B([-6.01, CY + 0.15, -4], [0.04, 0.3, 10.02], C('#d82a2a')));
  for (let x = -4.5; x <= 4.5; x += 1.5) for (let z = -0.5; z >= -7.5; z -= 1.75) objs.push(B([x, CY - 0.31, z], [0.9, 0.02, 0.5], C('#f4f8ff', 5), { mode: 1, noShadow: true }));
  for (const [x, z] of [[3.4, -1.0], [3.4, -7.0], [-2.2, -1.0], [-2.2, -7.0]]) objs.push(B([x, CY / 2, z], [0.35, CY, 0.35], C('#d8d8dc')));
  // pump islands: ours (x=0) and a second one (x=-4.4)
  const pump = (x, z, face) => {
    objs.push(B([x, 0.08, z], [1.0, 0.16, 3.4], C('#c8c8c8')), B([x, 0.95, z], [0.7, 1.7, 0.55], C('#f2f2f2')), B([x, 1.85, z], [0.72, 0.18, 0.57], C('#d82a2a')));
    objs.push(O('plane', [x, 1.5, z + 0.278], [0, 0, 0], [0.5, 0.34, 1], C('#101418'), { noShadow: true }));
    for (const dz of [-0.2, 0.2]) objs.push(B([x + face * 0.37, 0.95, z + dz], [0.06, 0.2, 0.08], C(dz < 0 ? '#2a8a3a' : '#1a1a1e')));
  };
  pump(0, -4, 1); pump(-4.4, -4, -1);
  // pump display (counting)
  const L = fill ? Math.min(Math.max(0, (t - 0.8) * 0.65), o.stopAt ? o.stopAt / 1.89 : 1e9) : 0, E = L * 1.89;
  const DM = M4.trs([0, 1.5, -4 + 0.281], [0, 0, 0]);
  const fmt = (v) => { const s = v.toFixed(2).replace('.', ','); return s.padStart(6, ' '); };
  t7Digits(objs, M4.mul(DM, M4.trs([0, 0, 0.002])), fmt(E), -0.15, 0.07, 0.1, C('#ffe080', 2.2));
  t7Digits(objs, M4.mul(DM, M4.trs([0, 0, 0.002])), fmt(L), -0.12, -0.07, 0.08, C('#80ffb0', 1.8));
  objs.push(O('plane', [0, 1.5, -3.7], [0, 0, 0], [0.8, 0.6, 1], C('#ffe0a0', 0.12), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // our car (fuel door on its left side) + second car with a driver refuelling
  t7Car(objs, 1.6, -3.4, -1, '#2a3a5a', false);
  objs.push(B([0.7, 0.92, -1.75], [0.02, 0.16, 0.16], C('#1a1a1e')));
  t7Car(objs, -5.8, -4.2, -1, '#d8d8dc', false);
  objs.push(...person(M4.trs([-5.0, 0, -2.4], [0, -PI / 2 + 0.4, 0]), { skin: '#c68e62', shirt: '#4a4a52', pants: '#2d2d33', hair: '#1a1a1a', armL: 1.1, armR: 0.9, headYaw: Math.sin(t * 0.4) * 0.4, face: 'flat' }));
  // shop with lit windows, price totem, road with passing cars
  objs.push(B([-1, 1.7, -15], [12, 3.4, 4], C('#e8e4dc')), B([-1, 3.5, -12.98], [12, 0.5, 0.04], C('#d82a2a')));
  for (const x of [-4.5, -1.5, 1.5]) objs.push(O('plane', [x, 1.5, -12.97], [0, 0, 0], [2.6, 1.9, 1], [1.4, 1.4, 1.4], { mode: 1, tex: T7.shop, noShadow: true }));
  objs.push(O('plane', [-1.5, 1.5, -12.6], [0, 0, 0], [9, 3, 1], C('#ffe8b0', 0.18), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(B([-8, 3, -9], [0.3, 6, 0.3], C('#888')), O('plane', [-8, 5.4, -8.83], [0, 0, 0], [1.3, 3.2, 1], [1.6, 1.6, 1.6], { mode: 1, tex: T7.totem, noShadow: true }), B([-8, 5.4, -9], [1.4, 3.3, 0.3], C('#333')));
  objs.push(B([0, -0.03, -22], [120, 0.08, 7], C('#2a2a30'), { tex: T.asphalt, uvr: [0, 0, 30, 2] }));
  for (let i = 0; i < 2; i++) { const x = -40 + mod(t * 14 + i * 40, 80); t7Car(objs, i ? -x : x, -21 + i * 2.2, 1, ['#6a6a70', '#8a2a2a'][i], true); }
  for (let i = 0; i < 8; i++) objs.push(B([-30 + i * 9, 5, -40], [7, 10, 4], [1, 1, 1], { tex: T2.nightFacade[i % 2], mode: 1, uvr: [0, 0, 1, 1] }));
  // moths under the lights
  for (let i = 0; i < 10; i++) { const a = t * (3 + i % 3) + i; objs.push(O('box', [-1.5 + (i % 4) * 1.5 + Math.cos(a) * 0.25, CY - 0.45 - Math.sin(a * 1.3) * 0.15, -0.5 - (i % 3) * 1.75 + Math.sin(a) * 0.25], [0, 0, 0], [0.012, 0.012, 0.012], C('#fff4e0', 3), { mode: 1, noShadow: true })); }
  // camera standing at the car's fuel door, nozzle in hand
  const cam = { pos: [0.85, 1.65 + Math.sin(t * 0.5) * 0.006, -0.55], target: [-0.25, 1.05, -4.6], up: [0, 1, 0], fov: 66, far: 400 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (fill) {
    const HP = [0.62, 1.0, -1.72];
    objs.push(...povArm(CW, [0.3, -0.62, 0.05], t7Local(CW, add(HP, [0.02, 0.06, 0.12])), POV_SLEEVE(), POV_SKIN(), [0.3, -0.4, 0]));
    objs.push(O('box', add(HP, [0.0, 0.03, 0.12]), [0.5, 0.3, 0], [0.07, 0.16, 0.2], C('#1a1a1e')), seg(M4.ident(), add(HP, [0, 0.0, 0.0]), [0.72, 0.93, -1.75], [0.035, 0.035], C('#2a8a3a')));
    const h0 = add(HP, [-0.02, 0.0, 0.25]), h1 = [0.36, 1.1, -3.85];
    let pv = h0; for (let i = 1; i <= 10; i++) { const u = i / 10; const p = [lerp(h0[0], h1[0], u), lerp(h0[1], h1[1], u) - Math.sin(u * PI) * 0.75, lerp(h0[2], h1[2], u)]; objs.push(seg(M4.ident(), pv, p, [0.035, 0.035], C('#141416'))); pv = p; }
  }
  // rain falling beyond the canopy + splashes
  if (rain) {
    const rr = rnd(91);
    for (let i = 0; i < 260; i++) { const x = (rr() - 0.5) * 22, z = -9.5 - rr() * 12, sp = 9 + rr() * 3; const y = 7 - mod(t * sp + rr() * 7, 7); objs.push(O('box', [x, y, z], [0, 0, 0], [0.012, 0.35, 0.012], C('#c8d8f0', 1.2), { mode: 1, noShadow: true })); }
    for (let i = 0; i < 110; i++) { const x = (rr() - 0.5) * 18, z = 1.5 + rr() * 2.5, sp = 9 + rr() * 3; const y = 7 - mod(t * sp + rr() * 7, 7); if (Math.abs(x) < 6.2 && y > CY - 0.3) continue; objs.push(O('box', [x, y, z], [0, 0, 0], [0.01, 0.3, 0.01], C('#c8d8f0', 1.2), { mode: 1, noShadow: true })); }
    objs.push(O('plane', [-1.5, 0.0, -11], [-PI / 2, 0, 0], [12, 5, 1], C('#ffe8b0', 0.1), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  }
  objs.push(skyDome(cam));
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C('#3a4060', 0.3), gnd: C('#2a2a30', 0.25) },
    pls: [{ p: [0, CY - 0.6, -1.5], c: C('#eef4ff', 2.2), r: 6 }, { p: [0, CY - 0.6, -5.5], c: C('#eef4ff', 2.0), r: 6 }, { p: [-4.4, CY - 0.6, -3.5], c: C('#eef4ff', 1.8), r: 6 }, { p: [-1.5, 1.6, -12.4], c: C('#ffe0a8', 1.4), r: 6 }, { p: [0, 1.5, -3.5], c: C('#ffe0a0', 0.25), r: 1.2 }],
    sky: { top: C('#05070f'), hor: C('#1c2034'), gnd: C('#101014') }, fog: { col: C('#141826'), d: 0.02, start: 14 }, clear: C('#0a0c14'),
    post: { exposure: 1.05, bloom: 0.85, th: 0.85, vig: 0.5, warm: -0.05, sat: 1.0, fade: fadeIO(t, dur) },
  };
}

Object.assign(SCENES, { gaming: sceneGaming, highway: sceneHighway, attic: sceneAttic, garden: sceneGarden, farm: sceneFarm, moving: sceneMoving, gas_station: sceneGasStation });
