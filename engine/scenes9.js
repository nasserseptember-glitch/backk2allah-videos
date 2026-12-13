'use strict';
// Week 2026-12-14 scenes: newyear, mall, playground, pier, halaqa, janaza, factory
let T9 = null;
const T9C = {};
function t9Cached(key, w, h, fn) { if (!T9C[key]) T9C[key] = texFromCanvas(mkCanvas(w, h, fn)); return T9C[key]; }
function ensureT9() {
  ensureT8(); if (T9) return; T9 = {};
  // shop fronts for the mall (sale signs, lit window displays)
  T9.shops = texFromCanvas(mkCanvas(512, 128, (g, w, h) => {
    const S = [['SOLDES', '-50%', '#d8262a', '#fff4e8'], ['MODE', 'NEW', '#1a1a1e', '#f4e8d8'], ['TECH', '-30%', '#1a4ad0', '#e8f0ff'], ['SHOES', '-70%', '#e8a020', '#fff8e8']];
    S.forEach(([a, b, c, bg], i) => {
      const x = i * 128; g.fillStyle = bg; g.fillRect(x, 0, 128, h); g.fillStyle = c; g.fillRect(x, 0, 128, 30); txt(g, a, x + 64, 16, 20, '#ffffff', 'center', 700);
      g.fillStyle = 'rgba(40,40,50,0.15)'; g.fillRect(x + 8, 38, 112, 84);
      const r = rnd(i + 3); for (let k = 0; k < 4; k++) { g.fillStyle = ['#c84a4a', '#3a3a44', '#e8c8a0', '#4a7ac8', '#2a8a5a'][(r() * 5) | 0]; g.fillRect(x + 14 + k * 27, 60 + r() * 20, 18, 50); g.fillStyle = '#e0b090'; g.beginPath(); g.arc(x + 23 + k * 27, 54 + r() * 10, 6, 0, 7); g.fill(); }
      g.fillStyle = c; g.fillRect(x + 80, 40, 44, 26); txt(g, b, x + 102, 53, 16, '#ffffff', 'center', 700);
      g.fillStyle = '#2a2a30'; g.fillRect(x, 0, 3, h); g.fillRect(x + 125, 0, 3, h);
    });
  }), true);
  T9.banner = texFromCanvas(mkCanvas(64, 256, (g, w, h) => { g.fillStyle = '#d8262a'; g.fillRect(0, 0, w, h); g.save(); g.translate(w / 2, h / 2); g.rotate(-PI / 2); txt(g, 'BLACK SALE', 0, -10, 26, '#ffffff', 'center', 700); txt(g, '-70%', 0, 18, 26, '#ffe04a', 'center', 700); g.restore(); }));
  T9.ring = texFromCanvas(mkCanvas(128, 128, (g, w, h) => { g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 5; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3; g.beginPath(); g.arc(64, 64, 40, 0, 7); g.stroke(); }));
  // open mushaf (abstract lines, no readable text), double page
  T9.mushaf = texFromCanvas(mkCanvas(256, 160, (g, w, h) => {
    g.fillStyle = '#f6ecd2'; g.fillRect(0, 0, w, h); g.fillStyle = '#e0d0a8'; g.fillRect(w / 2 - 3, 0, 6, h);
    for (const x0 of [10, w / 2 + 10]) {
      g.strokeStyle = '#c8a040'; g.lineWidth = 3; g.strokeRect(x0, 8, w / 2 - 20, h - 16);
      g.strokeStyle = '#2a2018'; g.lineWidth = 1.6; const r = rnd(x0 | 0);
      for (let y = 22; y < h - 16; y += 11) { g.beginPath(); let x = x0 + 8; g.moveTo(x, y); while (x < x0 + w / 2 - 28) { const s = 3 + r() * 6; g.quadraticCurveTo(x + s / 2, y - 3 - r() * 4, x + s, y); x += s; if (r() < 0.12) { x += 4; g.moveTo(x, y); } } g.stroke(); if (r() < 0.5) { g.fillStyle = '#2a2018'; g.beginPath(); g.arc(x0 + 10 + r() * 90, y - 5, 1, 0, 7); g.fill(); } }
    }
  }));
  T9.carpet = texFromCanvas(mkCanvas(128, 128, (g, w, h) => {
    g.fillStyle = '#7a1e22'; g.fillRect(0, 0, w, h); g.fillStyle = '#a8343a'; g.beginPath(); g.moveTo(14, h); g.lineTo(14, 40); g.quadraticCurveTo(64, -10, 114, 40); g.lineTo(114, h); g.fill();
    g.strokeStyle = '#e0b860'; g.lineWidth = 3; g.beginPath(); g.moveTo(14, h); g.lineTo(14, 40); g.quadraticCurveTo(64, -10, 114, 40); g.lineTo(114, h); g.stroke();
    g.fillStyle = '#2a5a4a'; g.beginPath(); g.arc(64, 70, 14, 0, 7); g.fill(); noiseFillOver(g, w, h, 0.08, 5);
  }), true);
  T9.green = texFromCanvas(mkCanvas(256, 128, (g, w, h) => {
    g.fillStyle = '#1e5a3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#d8b050'; g.fillRect(0, 50, w, 28); g.fillStyle = '#1e5a3a'; g.fillRect(0, 54, w, 20);
    g.strokeStyle = '#e8c060'; g.lineWidth = 2; for (let x = 6; x < w; x += 20) { g.beginPath(); g.moveTo(x, 70); g.quadraticCurveTo(x + 5, 52, x + 10, 64); g.quadraticCurveTo(x + 14, 72, x + 18, 58); g.stroke(); }
    g.fillStyle = '#d8b050'; g.fillRect(0, 0, w, 5); g.fillRect(0, h - 5, w, 5); noiseFillOver(g, w, h, 0.06, 3);
  }), true);
  T9.hazard = texFromCanvas(mkCanvas(64, 16, (g, w, h) => { g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f0c020'; for (let x = -16; x < w + 16; x += 16) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 8, 0); g.lineTo(x + 16, 0); g.lineTo(x + 8, h); g.fill(); } }), true);
  T9.belt = texFromCanvas(mkCanvas(64, 64, (g, w, h) => { g.fillStyle = '#2a2c30'; g.fillRect(0, 0, w, h); g.fillStyle = '#3c3e44'; for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 3, h); }), true);
  T9.rack = texFromCanvas(mkCanvas(256, 256, (g, w, h) => {
    g.fillStyle = '#20242a'; g.fillRect(0, 0, w, h); const r = rnd(7);
    for (let j = 0; j < 4; j++) { for (let i = 0; i < 8; i++) { if (r() < 0.85) { g.fillStyle = ['#b88a5a', '#a87a4a', '#c89a6a', '#3a6ab0'][(r() * 4) | 0]; const bh = 30 + r() * 26; g.fillRect(i * 32 + 3, j * 64 + 60 - bh, 26, bh); } } g.fillStyle = '#e07a20'; g.fillRect(0, j * 64 + 60, w, 4); }
    g.fillStyle = '#2a6ad0'; for (let i = 0; i <= 4; i++) g.fillRect(i * 64 - 3, 0, 6, h);
  }), true);
}
function t9Led(s, col, bg) { return t9Cached('led:' + s + col, 512, 256, (g, w, h) => { g.fillStyle = bg || '#05060a'; g.fillRect(0, 0, w, h); g.shadowColor = col; g.shadowBlur = 24; txt(g, s, w / 2, h / 2 + 6, s.length > 5 ? 120 : 190, col, 'center', 700); g.shadowBlur = 0; }); }
function t9Clock(s) { return t9Cached('clk:' + s, 256, 96, (g, w, h) => { g.fillStyle = '#0a0a0c'; g.fillRect(0, 0, w, h); g.shadowColor = '#ff3a2a'; g.shadowBlur = 12; txt(g, s, w / 2, h / 2 + 3, 62, '#ff4a3a', 'center', 600); g.shadowBlur = 0; }); }
function t9Rec(s) { return t9Cached('rec:' + s, 128, 256, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a0c1a'); gr.addColorStop(1, '#1a1a2a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const r = rnd(s.length + 2); for (let i = 0; i < 4; i++) { const cx = 20 + r() * 90, cy = 50 + r() * 90, c = ['#ffd04a', '#ff5a7a', '#5ad0ff', '#9aff6a'][i]; g.strokeStyle = c; g.lineWidth = 2; for (let a = 0; a < 14; a++) { const an = a / 14 * PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(an) * 4, cy + Math.sin(an) * 4); g.lineTo(cx + Math.cos(an) * 20, cy + Math.sin(an) * 20); g.stroke(); } }
  g.fillStyle = '#0a0a10'; for (let x = 0; x < w; x += 14) g.fillRect(x, h - 40 - (x * 7 % 30), 12, 60);
  g.fillStyle = '#ff2a2a'; g.beginPath(); g.arc(16, 16, 6, 0, 7); g.fill(); txt(g, s, 28, 17, 15, '#ffffff', 'left', 600);
}); }

// fireworks burst: rocket trail before t0, sphere of sparks after
const T9DIRS = (() => { const r = rnd(17), a = []; for (let i = 0; i < 44; i++) { const z = r() * 2 - 1, an = r() * PI * 2, s = Math.sqrt(1 - z * z); a.push([s * Math.cos(an), z, s * Math.sin(an)]); } return a; })();
function t9Burst(objs, p, t0, t, col, size) {
  const age = t - t0;
  if (age < -1.3 || age > 3.2) return 0;
  if (age < 0) { const u = 1 + age / 1.3; const q = [p[0], lerp(2, p[1], 1 - (1 - u) * (1 - u)), p[2]]; objs.push(O('box', q, [0, 0, 0], [0.3, 0.9, 0.3], C('#ffd8a0', 5), { mode: 1, noShadow: true })); return 0; }
  const R = size * (1 - Math.exp(-age * 2.4)), fade = Math.exp(-age * 1.25), c = C(col);
  for (let j = 0; j < T9DIRS.length; j++) {
    const d = T9DIRS[j], fl = 0.75 + 0.25 * Math.sin(t * 30 + j * 2.1);
    const q = [p[0] + d[0] * R, p[1] + d[1] * R - 1.6 * age * age, p[2] + d[2] * R];
    objs.push(O('box', q, [0, 0, 0], [0.55, 0.55, 0.55], scl(c, 9 * fade * fl), { mode: 1, noShadow: true }));
    if (age < 1.6) { const q2 = [p[0] + d[0] * R * 0.8, p[1] + d[1] * R * 0.8 - 1.6 * age * age * 0.8, p[2] + d[2] * R * 0.8]; objs.push(O('box', q2, [0, 0, 0], [0.3, 0.3, 0.3], scl(c, 4 * fade), { mode: 1, noShadow: true })); }
  }
  objs.push(O('plane', p, [0, 0, 0], [size * 4, size * 4, 1], scl(c, 0.35 * Math.exp(-age * 2.2)), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  return Math.exp(-age * 2.0);
}

// ---------- NEW YEAR'S EVE (city square at midnight, countdown screen, fireworks, crowd with phones) ----------
function sceneNewYear(t, dur, o) {
  ensureT9(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1);
  const tm = (o.midnight != null ? o.midnight : 0.35) * dur; const rem = tm - t; const after = rem <= 0;
  const year = String(o.year || 2027);
  // square + surrounding buildings
  objs.push(B([0, -0.05, -40], [80, 0.1, 110], C('#4a4a52'), { tex: T.asphalt, uvr: [0, 0, 20, 30] }));
  const r = rnd(91);
  for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = 4 - i * 14, hgt = 14 + r() * 14, x = sx * (18 + r() * 3);
    objs.push(B([x, hgt / 2, z], [8, hgt, 12.5], [0.9, 0.9, 0.95], { tex: T2.nightFacade[i % 2], uvr: [0, 0, 2, hgt / 7] }));
    objs.push(B([x - sx * 4.05, 1.6, z], [0.1, 3, 10], C(['#ffd8a0', '#a0d0ff', '#ffb0c0'][i % 3], 1.6), { mode: 1 }));
  }
  // clock tower with the big LED screen at the end of the square
  const TZ = -62;
  objs.push(B([0, 16, TZ], [22, 32, 6], C('#3a3a44'), { tex: T.facade[1], uvr: [0, 0, 4, 6] }));
  objs.push(B([0, 34, TZ], [8, 6, 5], C('#3a3a44')), O('cone', [0, 40, TZ], [0, 0, 0], [7, 6, 5], C('#2a2a34')));
  let scr;
  if (after) scr = t9Led(year, '#ffd04a');
  else if (rem <= 10) scr = t9Led(String(Math.ceil(rem)), '#ffffff');
  else { const s = clamp(60 - Math.ceil(rem), 0, 59); scr = t9Led('23:59:' + String(s).padStart(2, '0'), '#ffffff'); }
  const pulse = after ? 1 + 0.25 * Math.max(0, Math.sin(t * 5)) : (rem <= 10 ? 1 + 0.4 * (1 - mod(rem, 1)) : 1);
  objs.push(B([0, 18, TZ + 3.05], [17, 8.6, 0.2], C('#111')), O('plane', [0, 18, TZ + 3.2], [0, 0, 0], [16, 8, 1], [1.4 * pulse, 1.4 * pulse, 1.4 * pulse], { mode: 1, tex: scr, noShadow: true }));
  objs.push(O('plane', [0, 18, TZ + 3.4], [0, 0, 0], [30, 18, 1], C(after ? '#ffc040' : '#a0c0ff', 0.12 * pulse), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // string lights across the square + lamp posts
  for (let i = 0; i < 5; i++) { const z = -4 - i * 11; t6Bulbs(objs, [-14, 7, z], [14, 7, z - 3], 22, 1.4, t, 0.9); }
  for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) { const z = 2 - i * 11; objs.push(B([sx * 12, 2.5, z], [0.15, 5, 0.15], C('#1a1a20')), O('sph', [sx * 12, 5.2, z], [0, 0, 0], [0.4, 0.4, 0.4], C('#fff0d0', 5), { mode: 1 })); }
  // crowd, many filming with phones raised (more after midnight)
  const rc = rnd(23);
  for (let i = 0; i < 70; i++) {
    const x = (rc() - 0.5) * 24, z = -2.5 - rc() * 30, raise = rc() < (after ? 0.6 : 0.35);
    const hop = after ? Math.max(0, Math.sin(t * 6 + i)) * 0.12 * (rc() < 0.5 ? 1 : 0) : 0;
    const base = M4.trs([x, hop, z], [0, PI + (rc() - 0.5) * 0.4, 0]);
    const cl = ['#2a2a34', '#4a2a2a', '#1e3a5a', '#3a3a2a', '#5a4a3a', '#2a4a3a'][(rc() * 6) | 0];
    objs.push(...person(base, { skin: ['#c68e62', '#8d5a3b', '#e0b090', '#a8714c'][(rc() * 4) | 0], shirt: cl, pants: '#1a1a20', armR: raise ? 2.6 : null, hair: '#1a1410', hijab: rc() < 0.3 ? ['#3a2a3a', '#1a1a2a', '#5a3a2a'][(rc() * 3) | 0] : null, face: 'flat' }));
    if (raise) objs.push(G(base, M4.trs([0.33, 2.0, 0.27], [-0.3, 0, 0], [0.09, 0.17, 0.02]), 'box', C('#cfe0ff', 3), { mode: 1 }));
  }
  // fireworks after midnight (a few small ones far away before)
  let flash = 0; const pal = ['#ffd04a', '#ff5a7a', '#5ad0ff', '#9aff6a', '#ffffff', '#ff9a3a', '#c07aff'];
  const rf = rnd(5);
  for (let i = 0; i < 40; i++) {
    const t0 = tm + 0.25 + i * 0.42 + rf() * 0.3, p = [(rf() - 0.5) * 56, 34 + rf() * 20, -58 - rf() * 30];
    flash = Math.max(flash, t9Burst(objs, p, t0, t, pal[i % pal.length], 11 + rf() * 7));
  }
  for (let i = 0; i < 3; i++) t9Burst(objs, [-40 + i * 40, 26, -150], 1.5 + i * 3.1, mod(t, 9.5), pal[i + 2], 9);
  // camera: standing in the crowd, POV hand filming with the phone
  const cam = { pos: [0.6, 1.72 + Math.sin(t * 0.8) * 0.01, 1.5], target: [0, 15 + 4 * sstep(tm - 1, tm + 2, t), TZ], up: [0, 1, 0], fov: 64, far: 600 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (o.phone !== false) {
    const sec = Math.max(0, Math.floor(t + 31)); const rs = '00:' + String(sec % 60).padStart(2, '0');
    objs.push(...phone(CW, [0.1, -0.21, -0.5], [0.05, -0.12, 0.04], t9Rec(rs), null, 1.2), ...povArm(CW, [0.32, -0.7, 0.05], [0.11, -0.31, -0.5], C('#2a2a30'), POV_SKIN(), [0.4, -0.3, 0]));
  }
  objs.push(skyDome(cam)); skyStars(objs, cam, t, 0.6);
  const fc = C('#ffc080', 1.5 * flash);
  return {
    objs, cam, sun: { dir: [0.3, -1, -0.2], col: [0, 0, 0], on: false },
    hemi: { sky: add(C('#2a3050', 0.5), scl(fc, 0.3)), gnd: C('#1a1a20', 0.25) },
    pls: [{ p: [0, 7, -6], c: C('#ffc880', 1.4), r: 16 }, { p: [0, 18, TZ + 6], c: C(after ? '#ffc040' : '#a0c0ff', 2.5 * pulse), r: 30 }, { p: [0, 30, -50], c: fc, r: 70 }, { p: [0.6, 1.6, 0.5], c: C('#bcd0ff', 0.4), r: 2 }],
    sky: { top: add(C('#04060f'), scl(fc, 0.02)), hor: add(C('#1a1e34'), scl(fc, 0.05)) }, fog: { col: C('#141826'), d: 0.008, start: 40 }, clear: C('#0a0c18'),
    post: { exposure: 1.15, bloom: 1.0, th: 0.9, vig: 0.5, warm: 0.05, sat: 1.1, fade: fadeIO(t, dur) },
  };
}

// ---------- SHOPPING MALL (atrium, escalator ride, sale banners, shoppers with bags) ----------
function sceneMall(t, dur, o) {
  ensureT9(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1); const ride = o.ride !== false;
  const floorC = C('#e8e4dc');
  objs.push(B([0, -0.05, -14], [26, 0.1, 50], [1, 1, 1], { tex: T3.tiles, uvr: [0, 0, 13, 25] }));
  // galleries (levels 1 and 2) on both sides with glass rails, shop fronts behind
  for (const lv of [0, 1, 2]) {
    const y = lv * 5;
    for (const sx of [-1, 1]) {
      if (lv > 0) {
        objs.push(B([sx * 9.5, y - 0.2, -14], [7, 0.4, 50], floorC, { tex: T3.tiles, uvr: [0, 0, 3, 25] }));
        objs.push(B([sx * 6.0, y + 0.55, -14], [0.06, 1.1, 50], C('#a8c8d8', 0.12), { additive: true, mode: 3, noShadow: true }), B([sx * 6.0, y + 1.1, -14], [0.1, 0.08, 50], C('#c8c8cc')));
        for (let z = 8; z > -38; z -= 6) objs.push(O('cyl', [sx * 6.6, y - 2.6, z], [0, 0, 0], [0.5, 5, 0.5], C('#f2f0ea')));
      }
      objs.push(O('plane', [sx * 12.9, y + 1.9, -14], [0, -sx * PI / 2, 0], [50, 3.8, 1], [1.25, 1.25, 1.25], { tex: T9.shops, uvr: [0, 0, 12.5, 1], em: C('#ffffff', 0.25) }));
      objs.push(B([sx * 13, y + 4.3, -14], [0.1, 1.2, 50], C('#f4f2ee')));
      for (let z = 8; z > -38; z -= 4.8) objs.push(B([sx * 12.3, y + 3.95, z], [1.2, 0.06, 0.6], C('#fff8e8', 4), { mode: 1 }));
    }
  }
  objs.push(B([0, 14.2, -14], [26, 0.3, 50], C('#e8e4dc')));
  objs.push(O('plane', [0, 14.0, -14], [PI / 2, 0, 0], [11, 48, 1], C('#cfe4ff', 1.6), { mode: 1, noShadow: true }));
  for (let z = 8; z > -38; z -= 3) objs.push(B([0, 13.9, z], [11.5, 0.12, 0.12], C('#d0d0d4')));
  objs.push(B([0, 7.5, -40], [26, 15, 0.2], C('#e4e0d8'), { tex: T.plaster }));
  // hanging sale banners + central fountain planter
  for (let i = 0; i < 4; i++) { const z = -6 - i * 8, sw = Math.sin(t * 0.6 + i) * 0.03; objs.push(O('plane', [i % 2 ? 2.5 : -2.5, 10.5, z], [0, (i % 2 ? -0.3 : 0.3), sw], [1.4, 5.5, 1], [1.2, 1.2, 1.2], { tex: T9.banner, em: C('#ffffff', 0.2) })); }
  objs.push(O('cyl', [0, 0.35, -26], [0, 0, 0], [6, 0.7, 6], C('#d8d4cc')), O('cyl', [0, 0.72, -26], [0, 0, 0], [5.4, 0.05, 5.4], C('#6aa0c0', 0.9), { tex: T5.water, uvr: [t * 0.02, 0, 2, 2] }));
  for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; objs.push(O('cone', [Math.cos(a) * 1.8, 1.6, -26 + Math.sin(a) * 1.8], [0, 0, 0], [1.2, 2.2, 1.2], C('#2a6a3a'))); }
  // escalator: slope from (z=6,y=0) to (z=-4,y=5)
  const EZ0 = 6, EZ1 = -4, EY = 5, ex = -0.3;
  const sl = Math.atan2(EY, EZ0 - EZ1), L = Math.hypot(EY, EZ0 - EZ1);
  const along = (u) => [ex, lerp(0, EY, u), lerp(EZ0, EZ1, u)];
  objs.push(O('box', add(along(0.5), [0, -0.35, 0]), [sl, 0, 0], [1.4, 0.5, L + 1], C('#5a5e66')));
  for (const sx of [-1, 1]) { objs.push(O('box', add(along(0.5), [sx * 0.78, 0.5, 0]), [sl, 0, 0], [0.04, 1.0, L + 1.6], C('#a8c8d8', 0.1), { additive: true, mode: 3, noShadow: true }), O('box', add(along(0.5), [sx * 0.8, 0.95, 0]), [sl, 0, 0], [0.07, 0.06, L + 1.8], C('#1a1a1e'))); }
  for (let i = 0; i < 26; i++) { const u = mod(i / 26 + t * 0.045, 1); objs.push(O('box', add(along(u), [0, 0, 0.0]), [0, 0, 0], [1.3, 0.06, 0.38], C('#7a7e86'))); }
  // second escalator (down) on the right with people
  for (let i = 0; i < 3; i++) { const u = mod(0.2 + i * 0.33 - t * 0.045, 1); const p = add(along(u), [3.2, 0, 0]); objs.push(...person(M4.trs([p[0], p[1], p[2]], [0, 0, 0]), { skin: ['#c68e62', '#e0b090', '#8d5a3b'][i], shirt: ['#c84a4a', '#3a4a6a', '#e8e0c8'][i], pants: '#2a2a30', armR: 0.3, hijab: i === 1 ? '#5a4a6a' : null, face: 'flat' })); objs.push(B([p[0] + 0.45, p[1] + 0.75, p[2] + 0.1], [0.12, 0.4, 0.32], C(['#e8c8a0', '#c82a2a', '#1a1a1a'][i]))); }
  objs.push(O('box', add(along(0.5), [3.2, -0.35, 0]), [sl, 0, 0], [1.4, 0.5, L + 1], C('#5a5e66')));
  // shoppers walking on all levels, carrying bags
  const r = rnd(33);
  for (let i = 0; i < 22; i++) {
    const lv = i % 3, side = r() < 0.5 ? -1 : 1, x = lv ? side * (8 + r() * 3) : (r() - 0.5) * 9 + side * 4, dir = r() < 0.5 ? 1 : -1, sp = 0.8 + r() * 0.4;
    const z = 6 - mod(r() * 44 + t * sp * dir, 44);
    const base = M4.trs([x, lv * 5, z], [0, dir > 0 ? PI : 0, 0]);
    objs.push(...person(base, { skin: ['#c68e62', '#8d5a3b', '#e0b090', '#a8714c'][(r() * 4) | 0], shirt: ['#2a2a34', '#c84a4a', '#3a6a8a', '#e8e0c8', '#6a4a2a'][(r() * 5) | 0], pants: '#2a2a34', walk: 1, phase: t * 4.4 * sp + i, armR: 0.15, hair: '#1a1410', hijab: r() < 0.3 ? '#3a2a3a' : null, face: 'flat' }));
    objs.push(G(base, M4.trs([0.36, 0.62, 0.05], [0, 0, 0], [0.12, 0.42, 0.34]), 'box', C(['#e8c8a0', '#c82a2a', '#1a1a1a', '#f4f4f0'][i % 4])));
  }
  // camera: rides the escalator up (or stands at its foot)
  const u = ride ? clamp(k * 0.92, 0, 1) : 0; const p0 = along(u);
  const cam = { pos: [ex - 0.15, p0[1] + 1.68 + (ride ? 0 : 0.0), p0[2] + (ride ? 0.05 : 2.5)], target: [2.2, p0[1] + 2.4 + (ride ? 0.8 : 0), p0[2] - 14], up: [0, 1, 0], fov: 66 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  objs.push(...povArm(CW, [-0.4, -0.7, 0.05], [-0.26, -0.2, -0.52], POV_SLEEVE(), POV_SKIN(), [0.1, 0, 0]));
  if (o.bags !== false) {
    const sw = Math.sin(t * 1.3) * 0.03;
    objs.push(...povArm(CW, [0.4, -0.7, 0.05], [0.18, -0.16, -0.5], POV_SLEEVE(), POV_SKIN(), [0.4, -0.2, 0]));
    const BM = M4.mul(CW, M4.trs([0.2 + sw, -0.29, -0.52], [0.1, -0.3, sw]));
    objs.push(G(BM, M4.trs([0, 0, 0], [0, 0, 0], [0.2, 0.26, 0.08]), 'box', C('#d8262a')), G(BM, M4.trs([0.06, 0.02, -0.06], [0, 0.2, 0], [0.18, 0.24, 0.07]), 'box', C('#f4f0e8')), G(BM, M4.trs([0, 0.15, 0], [0, 0, 0], [0.1, 0.02, 0.02]), 'box', C('#1a1a1a')));
  }
  return {
    objs, cam, sun: { dir: [0.2, -1, -0.3], col: C('#fff8f0', 1.2), center: [0, 4, cam.pos[2] - 8], ext: 16 },
    hemi: { sky: C('#f0f0f4', 0.75), gnd: C('#c8c0b4', 0.4) },
    pls: [{ p: [0, 6, cam.pos[2] - 6], c: C('#fff4e0', 1.4), r: 20 }, { p: [-11, 3, cam.pos[2] - 10], c: C('#fff0d8', 1.2), r: 10 }, { p: [11, 8, cam.pos[2] - 10], c: C('#fff0d8', 1.2), r: 10 }],
    fog: { col: C('#e8e8ec'), d: 0.006, start: 25 }, clear: C('#e8e8ec'),
    post: { exposure: 0.88, bloom: 0.45, th: 1.1, vig: 0.5, warm: 0.06, sat: 1.15, fade: fadeIO(t, dur) },
  };
}

// ---------- PLAYGROUND (pushing a child on the swing, slide, parents on phones) ----------
function scenePlayground(t, dur, o) {
  ensureT9(); o = o || {}; const objs = []; const dusk = o.time === 'dusk'; const push = o.push !== false;
  objs.push(B([0, -0.05, -20], [80, 0.1, 80], C('#5a8a3a'), { tex: T5.grass, uvr: [0, 0, 30, 30] }));
  objs.push(O('cyl', [1, 0.0, -5], [0, 0, 0], [16, 0.06, 13], C('#d8c090'), { tex: T2.sand, uvr: [0, 0, 6, 6] }));
  // swing set in front of the camera
  const PZ = -1.6, PY = 2.55;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) objs.push(seg(M4.ident(), [sx * 1.6, PY, PZ], [sx * 2.0, 0, PZ + sz * 0.9], [0.1, 0.1], C('#c83a2a')));
  objs.push(O('cyl', [0, PY, PZ], [0, 0, PI / 2], [0.12, 3.4, 0.12], C('#c83a2a')));
  const A = push ? 0.55 : 0.32, th = A * Math.sin(t * 1.9 + 0.6);
  const SL = 1.85, seatP = [-0.55, PY - Math.cos(th) * SL, PZ - Math.sin(th) * SL];
  for (const sx of [-0.22, 0.22]) objs.push(seg(M4.ident(), [seatP[0] + sx, PY, PZ], [seatP[0] + sx, seatP[1] + 0.05, seatP[2]], [0.02, 0.02], C('#9a9aa0')));
  const SM = M4.trs(seatP, [-th, 0, 0]);
  objs.push(G(SM, M4.trs([0, 0, 0], [0, 0, 0], [0.5, 0.05, 0.22]), 'box', C('#1a1a1e')));
  objs.push(...person(M4.mul(SM, M4.trs([0, -0.28, 0.05], [0, PI, 0], [0.6, 0.6, 0.6])), { skin: '#c68e62', shirt: '#e8b020', pants: '#3a5a8a', sit: true, armL: 2.6, armR: 2.6, hair: '#2a1a10', face: 'smile' }));
  // empty second swing, slowly drifting
  const th2 = 0.08 * Math.sin(t * 1.5);
  const s2 = [0.8, PY - Math.cos(th2) * SL, PZ - Math.sin(th2) * SL];
  for (const sx of [-0.22, 0.22]) objs.push(seg(M4.ident(), [s2[0] + sx, PY, PZ], [s2[0] + sx, s2[1] + 0.05, s2[2]], [0.02, 0.02], C('#9a9aa0')));
  objs.push(B(s2, [0.5, 0.05, 0.22], C('#1a1a1e')));
  // slide + climbing frame
  objs.push(B([-5, 1.2, -9], [1.8, 0.12, 1.8], C('#2a7ad0')));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) objs.push(B([-5 + sx * 0.8, 0.6, -9 + sz * 0.8], [0.12, 1.2, 0.12], C('#e8c020')));
  objs.push(O('box', [-3.4, 0.62, -9], [0, 0, -0.62], [3.4, 0.08, 0.8], C('#e83a2a')), B([-5, 2.1, -9], [1.9, 0.12, 1.9], C('#2a7ad0')), O('cone', [-5, 2.7, -9], [0, PI / 4, 0], [2.0, 1.0, 2.0], C('#e83a2a')));
  for (let i = 0; i < 4; i++) objs.push(B([-6.1, 0.3 + i * 0.3, -9.5], [0.4, 0.05, 0.5], C('#e8c020')));
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) objs.push(B([4 + i * 0.6, 0.6 + j * 0.6, -10], [0.06, 0.06, 1.2], C('#3aa060')));
  for (let i = 0; i < 6; i++) objs.push(B([4 + i * 0.6 - 0.3, 0.9, -10.6], [0.07, 1.8, 0.07], C('#3aa060')), B([4 + i * 0.6 - 0.3, 0.9, -9.4], [0.07, 1.8, 0.07], C('#3aa060')));
  // kids running, a child going down the slide, parents on a bench looking at phones
  for (let i = 0; i < 3; i++) { const a = t * (0.55 + i * 0.1) + i * 2.1, x = 1.5 + Math.cos(a) * (3 + i), z = -10 + Math.sin(a) * 2.2; objs.push(...person(M4.trs([x, 0, z], [0, -a + (i % 2 ? PI : 0), 0], [0.55, 0.55, 0.55]), { skin: ['#8d5a3b', '#e0b090', '#a8714c'][i], shirt: ['#3a8ad0', '#e85a8a', '#5aa03a'][i], pants: '#2a2a40', walk: 1.4, phase: t * 8 + i, face: 'smile', hair: '#1a1410' })); }
  const sl2 = mod(t * 0.35, 1), slX = lerp(-4.6, -2.0, sl2), slY = lerp(1.3, 0.1, sl2);
  objs.push(...person(M4.trs([slX, slY - 0.25, -9], [0, PI / 2, -0.4], [0.5, 0.5, 0.5]), { skin: '#c68e62', shirt: '#9a4ad0', pants: '#2a2a40', sit: true, armL: 1.6, armR: 1.6, face: 'o', hair: '#2a1a10' }));
  objs.push(B([6.5, 0.45, -4], [0.5, 0.08, 2.4], C('#6a4a2a'), { tex: T.wood }), B([6.75, 0.75, -4], [0.08, 0.6, 2.4], C('#6a4a2a'), { tex: T.wood }));
  for (let i = 0; i < 2; i++) { const z = -4.6 + i * 1.1; objs.push(...person(M4.trs([6.45, 0, z], [0, -PI / 2, 0]), { skin: ['#a8714c', '#e0b090'][i], shirt: ['#2a3a4a', '#6a2a3a'][i], pants: '#1a1a24', sit: true, armL: 1.1, armR: 1.1, hijab: i ? '#3a3a4a' : null, face: 'flat', headYaw: 0, hair: '#1a1410' })); objs.push(O('box', [6.05, 1.02, z + 0.02], [0.5, -PI / 2, 0], [0.09, 0.16, 0.02], C('#cfe0ff', 3), { mode: 1 })); }
  // trees, fence, apartment blocks behind
  const r = rnd(12);
  for (let i = 0; i < 14; i++) { const x = -20 + i * 3 + r() * 1.5, z = -18 - r() * 6; objs.push(O('cyl', [x, 1.2, z], [0, 0, 0], [0.3, 2.4, 0.3], C('#4a3424')), O('sph', [x, 3.4 + r(), z], [0, 0, 0], [2.4 + r(), 2.6, 2.4], C(r() < 0.5 ? '#c8862a' : '#a8542a'))); }
  for (let x = -14; x <= 14; x += 0.5) objs.push(B([x, 0.45, -14], [0.05, 0.9, 0.05], C('#2a5a3a')));
  objs.push(B([0, 0.88, -14], [28, 0.06, 0.06], C('#2a5a3a')));
  for (let i = 0; i < 5; i++) objs.push(B([-36 + i * 18, 11, -60], [13, 22, 8], C(['#a8785a', '#7a8490', '#b89870'][i % 3], 0.7), { tex: T.facade[i % 3], uvr: [0, 0, 3, 5] }));
  // falling leaves
  for (let i = 0; i < 18; i++) { const y = 5 - mod(t * 0.5 + r() * 5, 5); objs.push(O('box', [-6 + r() * 14 + Math.sin(t + i) * 0.4, y, -3 - r() * 9], [t + i, i, 0], [0.09, 0.01, 0.07], C(['#d8862a', '#c84a2a', '#e8b03a'][i % 3]))); }
  // camera standing behind the swing, POV hands pushing when the swing comes back
  const cam = { pos: [-0.55, 1.66, 0.25], target: [-0.3, 1.05, -8], up: [0, 1, 0], fov: 66, far: 500 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (push) {
    const back = sstep(-0.15, -0.5, th); const reach = lerp(-0.42, -0.72, back);
    for (const sx of [-1, 1]) objs.push(...povArm(CW, [sx * 0.36, -0.7, 0.05], [sx * 0.15, -0.2 + 0.05 * back, reach], C('#5a4a3a'), POV_SKIN(), [-0.3, 0, 0]));
  }
  const sunDir = dusk ? norm([0.8, 0.12, -1]) : norm([0.7, 0.35, -1]);
  objs.push(O('sph', add(cam.pos, scl(sunDir, 420)), [0, 0, 0], [16, 16, 16], C('#fff0c0', 6), { mode: 1, noShadow: true }), O('plane', add(cam.pos, scl(sunDir, 440)), dirRot(scl(sunDir, -1)), [200, 100, 1], C('#ffa060', dusk ? 0.4 : 0.15), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(skyDome(cam));
  const top = dusk ? C('#3a4a8a') : C('#4a80c8'), hor = dusk ? C('#ffb080') : C('#cfe0ec');
  return {
    objs, cam, sun: { dir: scl(sunDir, -1), col: dusk ? C('#ffb070', 1.8) : C('#fff0d8', 2.2), center: [0, 0, -5], ext: 14 },
    hemi: { sky: C(dusk ? '#b0a0c8' : '#c8d8f0', 0.6), gnd: C('#6a6a3a', 0.35) },
    pls: [], sky: { top, hor, gnd: hor }, fog: { col: hor, d: 0.01, start: 25 }, clear: hor,
    post: { exposure: 1.05, bloom: 0.6, th: 1.0, vig: 0.42, warm: dusk ? 0.3 : 0.12, sat: 1.12, fade: fadeIO(t, dur) },
  };
}

// ---------- PIER (fishing at a misty lake at dawn, bobber, ripples, heron) ----------
function scenePier(t, dur, o) {
  ensureT9(); o = o || {}; const objs = []; const k = clamp(t / dur, 0, 1); const dusk = o.time === 'dusk';
  const bite = o.bite === false ? -1 : (o.bite != null ? o.bite : 0.65) * dur;
  objs.push(B([0, -0.6, -100], [400, 0.2, 300], C('#101820')));
  objs.push(B([0, -0.02, -100], [400, 0.02, 300], C(dusk ? '#8a6a8a' : '#7a8aa0', 0.9), { tex: T5.water, uvr: [t * 0.004, t * 0.01, 60, 40] }));
  // pier planks + posts
  for (let i = 0; i < 18; i++) objs.push(B([0, 0.5, 4 - i * 0.42], [2.2, 0.08, 0.38], C(i % 3 ? '#7a5a3a' : '#6a4a30'), { tex: T.wood }));
  for (const sx of [-1, 1]) for (let z = 4; z > -4; z -= 2.2) objs.push(O('cyl', [sx * 1.05, 0.1, z], [0, 0, 0], [0.18, 1.4, 0.18], C('#4a3424')));
  // reeds on both sides
  const r = rnd(44);
  for (let i = 0; i < 60; i++) { const sx = r() < 0.5 ? -1 : 1, x = sx * (2.5 + r() * 6), z = 2 - r() * 14, h = 0.8 + r() * 1.2, sw = Math.sin(t * 0.8 + i) * 0.05; objs.push(O('box', [x, h / 2 - 0.05, z], [sw, 0, sw * 0.6], [0.03, h, 0.03], C('#5a6a3a'))); if (r() < 0.3) objs.push(O('box', [x + sw * h / 2, h - 0.05, z], [sw, 0, 0], [0.07, 0.25, 0.07], C('#5a3a24'))); }
  // far shore: forest + hills
  for (let i = 0; i < 70; i++) { const x = -150 + i * 4.4 + r() * 2, z = -140 - r() * 10, h = 6 + r() * 8; objs.push(O('cone', [x, h / 2, z], [0, 0, 0], [3.2, h, 3.2], C(dusk ? '#2a2a3a' : '#2a3a3a'))); objs.push(O('cone', [x, -h / 2 + 0.02, z], [PI, 0, 0], [3.2, h, 3.2], C(dusk ? '#4a3a4a' : '#3a4a52', 0.8))); }
  objs.push(O('sph', [-40, -10, -260], [0, 0, 0], [180, 50, 40], C(dusk ? '#5a4a6a' : '#5a6a7a')), O('sph', [120, -14, -280], [0, 0, 0], [160, 60, 40], C(dusk ? '#6a5070' : '#6a7a88')));
  // mist layers drifting
  for (let i = 0; i < 9; i++) objs.push(O('plane', [mod(i * 37 + t * 0.6, 160) - 80, 1.2 + i * 0.25, -20 - i * 13], [0, 0, 0], [70, 5, 1], C(dusk ? '#ffd0c0' : '#e8eef4', 0.07), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  // heron standing in the shallows
  const HX = 7, HZ = -12; objs.push(O('sph', [HX, 1.25, HZ], [0, 0, 0.3], [0.32, 0.22, 0.55], C('#9aa0a8')), O('box', [HX, 1.65, HZ - 0.3], [0.5, 0, 0], [0.05, 0.6, 0.05], C('#9aa0a8')), O('sph', [HX, 1.95, HZ - 0.42], [0, 0, 0], [0.1, 0.1, 0.12], C('#c8ccd0')), O('box', [HX, 1.93, HZ - 0.62], [0.1, 0, 0], [0.025, 0.025, 0.3], C('#d8a030')));
  for (const sx of [-0.06, 0.06]) objs.push(B([HX + sx, 0.55, HZ], [0.025, 1.1, 0.025], C('#3a3a30')));
  // birds flying over the lake
  for (let i = 0; i < 5; i++) { const x = -30 + mod(t * 2.2 + i * 4, 70), PM = M4.trs([x, 14 + Math.sin(i) * 2, -60 - i * 3], [0, -PI / 2, 0]); t6Bird(objs, PM, Math.sin(t * 8 + i) * 0.5, C('#1a1a24'), 2); }
  // camera sitting at the end of the pier
  const cam = { pos: [0.1, 1.5, 0.6], target: [0.5, 0.2, -16], up: [0, 1, 0], fov: 62, far: 700 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  // bobber with ripples, dip at the bite
  const BP = [1.3, 0, -10.5]; const dip = bite >= 0 ? sstep(bite, bite + 0.25, t) * (1 - sstep(bite + 1.4, bite + 2.2, t)) : 0;
  const bob = Math.sin(t * 2.1) * 0.03 - dip * 0.2 + (bite >= 0 ? Math.sin(t * 25) * 0.02 * sstep(bite - 0.8, bite, t) * (1 - sstep(bite, bite + 0.2, t)) : 0);
  objs.push(O('sph', [BP[0], 0.05 + bob, BP[2]], [0, 0, 0], [0.12, 0.12, 0.12], C('#e83a2a')), O('sph', [BP[0], 0.14 + bob, BP[2]], [0, 0, 0], [0.08, 0.08, 0.08], C('#f4f4f0')));
  for (let i = 0; i < 3; i++) { const a = mod(t * 0.5 + i / 3, 1); objs.push(O('plane', [BP[0], 0.01, BP[2]], [-PI / 2, 0, 0], [0.4 + a * 2.4, 0.4 + a * 2.4, 1], C('#ffffff', 0.25 * (1 - a)), { additive: true, mode: 3, tex: T9.ring, noShadow: true })); }
  if (dip > 0) for (let i = 0; i < 2; i++) { const a = mod((t - bite) * 1.2 + i / 2, 1); objs.push(O('plane', [BP[0], 0.012, BP[2]], [-PI / 2, 0, 0], [0.3 + a * 1.6, 0.3 + a * 1.6, 1], C('#ffffff', 0.5 * (1 - a) * dip), { additive: true, mode: 3, tex: T9.ring, noShadow: true })); }
  if (o.rod !== false) {
    const bend = dip * 0.25;
    const grip = M4.xform(CW, [0.16, -0.24, -0.5]), tip = [2.0, 2.9 - bend * 2, -6.5 + bend];
    objs.push(seg(M4.ident(), grip, tip, [0.014, 0.014], C('#2a2a2e')), seg(M4.ident(), M4.xform(CW, [0.1, -0.31, -0.42]), grip, [0.035, 0.035], C('#6a3a24')));
    objs.push(O('cyl', M4.xform(CW, [0.2, -0.23, -0.56]), [0, 0, PI / 2], [0.06, 0.03, 0.06], C('#c8c8cc')));
    const mid = lerp3(tip, [BP[0], 0.1, BP[2]], 0.5); mid[1] -= 0.4 * (1 - dip);
    objs.push(seg(M4.ident(), tip, mid, [0.006, 0.006], C('#e8e8e8', 1.5), { mode: 1 }), seg(M4.ident(), mid, [BP[0], 0.12 + bob, BP[2]], [0.006, 0.006], C('#e8e8e8', 1.5), { mode: 1 }));
    objs.push(...povArm(CW, [0.38, -0.7, 0.05], [0.16, -0.25, -0.5], C('#4a5a3a'), POV_SKIN(), [0.3, -0.4, 0]), ...povArm(CW, [-0.3, -0.7, 0.05], [0.1, -0.29, -0.46], C('#4a5a3a'), POV_SKIN(), [0.3, 0.6, 0]));
  }
  // rising sun (or setting) with its reflection
  const sunDir = dusk ? norm([-0.3, lerp(0.06, 0.02, k), -1]) : norm([-0.3, lerp(0.02, 0.07, k), -1]);
  objs.push(O('sph', add(cam.pos, scl(sunDir, 420)), [0, 0, 0], [16, 16, 16], C('#fff0c0', 6), { mode: 1, noShadow: true }), O('plane', add(cam.pos, scl(sunDir, 440)), dirRot(scl(sunDir, -1)), [240, 120, 1], C('#ffa070', 0.35), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(O('plane', [cam.pos[0] + sunDir[0] * 120, 0.03, cam.pos[2] - 120], [-PI / 2, 0, -Math.atan2(sunDir[0], -sunDir[2]) * 0], [8, 220, 1], C('#ffb080', 0.35), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  objs.push(skyDome(cam));
  const top = dusk ? C('#3a3a7a') : lerp3(C('#3a4a80'), C('#6a8ac0'), k), hor = dusk ? C('#ff9a70') : lerp3(C('#f0a890'), C('#ffd8b0'), k);
  return {
    objs, cam, sun: { dir: scl(sunDir, -1), col: C('#ffb880', 1.4), center: [0, 0, -4], ext: 10 },
    hemi: { sky: C(dusk ? '#b090c0' : '#a8b8d8', 0.6), gnd: C('#3a3a40', 0.3) },
    pls: [], sky: { top, hor, gnd: hor }, fog: { col: hor, d: 0.012, start: 20 }, clear: hor,
    post: { exposure: 1.05, bloom: 0.7, th: 0.95, vig: 0.45, warm: 0.2, sat: 1.05, fade: fadeIO(t, dur) },
  };
}

// ---------- HALAQA (Quran circle: children at low desks with open mushafs, teacher, sunbeams) ----------
function sceneHalaqa(t, dur, o) {
  ensureT9(); o = o || {}; const objs = []; const eve = o.time === 'evening';
  const wallC = C('#efe6d4');
  objs.push(B([0, -0.05, -3.5], [10, 0.1, 10], [1, 1, 1], { tex: T9.carpet, uvr: [0, 0, 8, 8] }));
  objs.push(B([0, 3.65, -3.5], [10, 0.1, 10], C('#e8e0d0')));
  objs.push(B([0, 1.8, -8.5], [10, 3.6, 0.1], wallC, { tex: T.plaster }), B([4.95, 1.8, -3.5], [0.1, 3.6, 10], wallC, { tex: T.plaster }), B([-4.95, 1.8, -3.5], [0.1, 3.6, 10], wallC, { tex: T.plaster }), B([0, 1.8, 1.5], [10, 3.6, 0.1], wallC));
  for (const [p, s] of [[[0, 0.45, -8.44], [10, 0.9, 0.02]], [[4.89, 0.45, -3.5], [0.02, 0.9, 10]], [[-4.89, 0.45, -3.5], [0.02, 0.9, 10]]]) objs.push(B(p, s, C('#2a7a6a'), { tex: T5.lattice, uvr: [0, 0, 30, 2] }));
  // arched windows on the left wall with light beams
  for (let i = 0; i < 3; i++) {
    const z = -1.5 - i * 2.4;
    objs.push(O('plane', [-4.88, 2.0, z], [0, PI / 2, 0], [1.1, 1.6, 1], eve ? C('#3a4a8a', 1.2) : C('#fff4d8', 2.6), { mode: 1, noShadow: true }), O('sph', [-4.88, 2.8, z], [0, 0, 0], [0.05, 0.55, 0.55], eve ? C('#3a4a8a', 1.2) : C('#fff4d8', 2.6), { mode: 1, noShadow: true }));
    objs.push(B([-4.86, 2.0, z], [0.04, 1.6, 0.06], C('#5a3a24')), B([-4.86, 2.0, z], [0.04, 0.06, 1.1], C('#5a3a24')));
    if (!eve) for (let j = 0; j < 4; j++) objs.push(O('plane', [-3.2 + j * 0.05, 1.2, z + 0.6 - j * 0.1], [0, PI / 2 + 0.35, 0.75], [0.9, 4.2, 1], C('#ffe0a0', 0.05), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  }
  // dust in the light
  const r = rnd(66);
  for (let i = 0; i < 50; i++) objs.push(O('box', [-3.8 + r() * 2.6 + Math.sin(t * 0.3 + i) * 0.1, 0.4 + mod(r() * 2.6 + t * 0.04, 2.6), -0.5 - r() * 6], [0, 0, 0], [0.012, 0.012, 0.012], C('#fff0c0', eve ? 0.4 : 2.5), { mode: 1, noShadow: true }));
  // bookshelf with mushafs behind the teacher, wall clock, lanterns
  objs.push(B([1.8, 1.4, -8.25], [3.2, 2.2, 0.4], C('#5a3a24'), { tex: T.wood }));
  for (let j = 0; j < 4; j++) { objs.push(O('plane', [1.8, 0.62 + j * 0.52, -8.04], [0, 0, 0], [3.0, 0.4, 1], [1, 1, 1], { tex: T3.spines, uvr: [j * 0.25, 0, 1, 1] })); objs.push(B([1.8, 0.4 + j * 0.52, -8.05], [3.1, 0.04, 0.38], C('#4a2e1c'))); }
  objs.push(O('cyl', [-1.6, 2.7, -8.43], [PI / 2, 0, 0], [0.5, 0.04, 0.5], C('#f4f2ea')), O('box', [-1.6, 2.7, -8.39], [0, 0, -PI * 2 * mod(t / 60, 1)], [0.015, 0.2, 0.01], C('#111')), O('box', [-1.6, 2.7, -8.39], [0, 0, -0.9], [0.02, 0.13, 0.01], C('#111')));
  for (const [x, z] of [[-1.5, -2.5], [1.8, -4.5], [-1.2, -6.2]]) { objs.push(B([x, 3.25, z], [0.02, 0.8, 0.02], C('#3a2a1a')), O('cyl', [x, 2.75, z], [0, 0, 0], [0.26, 0.36, 0.26], C('#ffd890', eve ? 6 : 2), { mode: 1 }), O('plane', [x, 2.75, z], [0, 0, 0], [1.4, 1.4, 1], C('#ffc070', eve ? 0.3 : 0.08), { additive: true, mode: 3, tex: T.glow, noShadow: true })); }
  // teacher sitting against the wall, facing the circle
  const TB = M4.trs([0.2, -0.28, -6.6], [0, Math.sin(t * 0.25) * 0.12, 0]);
  objs.push(...person(TB, { skin: '#b07a52', shirt: '#f2efe6', pants: '#f2efe6', sit: true, armL: 0.9, armR: 0.8 + Math.max(0, Math.sin(t * 0.7)) * 0.4, hair: '#d8d8d8', face: 'flat' }));
  objs.push(G(TB, M4.trs([0, 1.46, 0.12], [0.15, 0, 0], [0.34, 0.22, 0.16]), 'box', C('#d8d8d8')), G(TB, M4.trs([0, 1.95, 0], [0, 0, 0], [0.42, 0.12, 0.4]), 'cyl', C('#ffffff')));
  objs.push(B([0.2, 0.17, -6.0], [0.7, 0.34, 0.45], C('#6a4428'), { tex: T.wood }), O('plane', [0.2, 0.36, -6.0], [-PI / 2 + 0.25, 0, 0], [0.5, 0.32, 1], [1.05, 1.05, 1.05], { tex: T9.mushaf }));
  // children in a half circle at low desks, rocking gently while reading
  const kids = [['#c68e62', '#3a6a9a', null], ['#8d5a3b', '#e8e4d8', null], ['#e0b090', '#7a4a8a', '#f4f0f8'], ['#a8714c', '#2a8a6a', null], ['#c68e62', '#d0a030', '#2a3a5a'], ['#8d5a3b', '#c84a4a', null]];
  for (let i = 0; i < 6; i++) {
    const a = -1.15 + i * 0.46, x = Math.sin(a) * 2.6, z = -4.1 + Math.cos(a) * 1.6, yaw = PI + a * 0.8;
    const KB = M4.trs([x, -0.17, z], [0, yaw, 0]); const [sk, sh, hj] = kids[i];
    objs.push(...person(M4.mul(KB, M4.trs([0, 0, 0], [0, 0, 0], [0.62, 0.62, 0.62])), { skin: sk, shirt: sh, pants: sh, sit: true, armL: 1.0, armR: 1.0, hair: '#1a1410', hijab: hj, face: 'flat', bow: 0.12 + 0.1 * Math.sin(t * 2.4 + i * 1.3) }));
    objs.push(G(KB, M4.trs([0, 0.37, 0.62], [0, 0, 0], [0.55, 0.06, 0.34]), 'box', C('#7a4e2e'), { tex: T.wood }), G(KB, M4.trs([0, 0.25, 0.62], [0, 0, 0], [0.5, 0.2, 0.06]), 'box', C('#6a4428')));
    objs.push(G(KB, M4.trs([0, 0.47, 0.62], [-PI / 2 - 0.45, 0, PI], [0.42, 0.26, 1]), 'plane', [1, 1, 1], { tex: T9.mushaf }));
  }
  // camera sitting at your own desk; finger follows the line right-to-left
  const cam = { pos: [0.05, 1.05 + Math.sin(t * 2.4) * 0.008, 0.7], target: [0.1, 0.3, -6], up: [0, 1, 0], fov: 64 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  objs.push(B([0.05, 0.27, -0.12], [0.8, 0.06, 0.5], C('#7a4e2e'), { tex: T.wood }), B([0.05, 0.13, -0.12], [0.74, 0.26, 0.42], C('#6a4428')));
  objs.push(O('plane', [0.05, 0.42, -0.12], [-PI / 2 + 0.55, 0, 0], [0.5, 0.31, 1], [1.15, 1.15, 1.15], { tex: T9.mushaf, em: C('#f6ecd2', eve ? 0.15 : 0.05) }));
  objs.push(B([0.05, 0.33, -0.05], [0.52, 0.1, 0.03], C('#6a4428')));
  if (o.hands !== false) {
    const line = Math.floor(t / 3.2) % 6, u = mod(t / 3.2, 1);
    const fx = lerp(0.2, -0.02, u), fy = 0.48 - line * 0.022, fz = -0.2 + line * 0.012;
    const toCam = (p) => { const inv = M4.camWorld(cam.pos, cam.target, cam.up); const d = sub(p, cam.pos); const R = [inv[0], inv[1], inv[2]], U = [inv[4], inv[5], inv[6]], F = [inv[8], inv[9], inv[10]]; return [dot(d, R), dot(d, U), dot(d, F)]; };
    objs.push(...povArm(CW, [0.36, -0.7, 0.1], toCam([fx + 0.04, fy + 0.03, fz + 0.06]), C('#e8e4d8'), POV_SKIN(), [0.6, 0.3, 0]));
    objs.push(seg(M4.ident(), [fx + 0.03, fy + 0.03, fz + 0.04], [fx, fy + 0.012, fz], [0.016, 0.016], POV_SKIN()));
    objs.push(...povArm(CW, [-0.38, -0.7, 0.1], toCam([-0.22, 0.42, -0.02]), C('#e8e4d8'), POV_SKIN(), [0.3, 0.5, 0]));
  }
  return {
    objs, cam, sun: eve ? { dir: [0, -1, 0], col: [0, 0, 0], on: false } : { dir: norm([0.8, -0.55, -0.2]), col: C('#fff0d0', 2.0), center: [0, 0.5, -3], ext: 8 },
    hemi: { sky: C(eve ? '#c89a6a' : '#f0e8d8', eve ? 0.35 : 0.55), gnd: C('#7a3a2a', 0.25) },
    pls: [{ p: [-1.5, 2.6, -2.5], c: C('#ffd090', eve ? 1.6 : 0.4), r: 6 }, { p: [1.8, 2.6, -4.5], c: C('#ffd090', eve ? 1.6 : 0.4), r: 6 }, { p: [0, 1.6, -0.3], c: C('#fff0d8', eve ? 0.6 : 0.3), r: 2.5 }],
    fog: { col: [0, 0, 0], d: 0 }, clear: [0, 0, 0],
    post: { exposure: 1.05, bloom: 0.6, th: 1.0, vig: 0.5, warm: eve ? 0.25 : 0.15, sat: 1.05, fade: fadeIO(t, dur) },
  };
}

// ---------- JANAZA (funeral prayer in an open courtyard: bier under green cloth, rows, takbir) ----------
function sceneJanaza(t, dur, o) {
  ensureT9(); o = o || {}; const objs = []; const dusk = o.time === 'dusk';
  const tk = o.takbir === false ? [] : (Array.isArray(o.takbir) ? o.takbir : [0.12, 0.36, 0.6, 0.84]).map(f => f * dur);
  let raise = 0; for (const a of tk) raise = Math.max(raise, sstep(a, a + 0.45, t) * (1 - sstep(a + 1.1, a + 1.6, t)));
  objs.push(B([0, -0.05, -8], [30, 0.1, 34], [1, 1, 1], { tex: T5.marble, uvr: [0, 0, 15, 17] }));
  // bier with the shrouded body under a green embroidered cloth
  const BZ = -6.9;
  objs.push(B([0, 0.55, BZ], [2.2, 0.08, 0.8], C('#6a4428'), { tex: T.wood }));
  for (const sx of [-1, 1]) { objs.push(B([sx * 1.4, 0.55, BZ - 0.32], [0.9, 0.06, 0.06], C('#6a4428')), B([sx * 1.4, 0.55, BZ + 0.32], [0.9, 0.06, 0.06], C('#6a4428'))); for (const sz of [-1, 1]) objs.push(B([sx * 0.95, 0.27, BZ + sz * 0.32], [0.07, 0.55, 0.07], C('#5a3a20'))); }
  objs.push(O('sph', [0, 0.78, BZ], [0, 0, 0], [1.9, 0.42, 0.56], C('#f4f2ec')));
  objs.push(O('box', [0, 0.84, BZ], [0, 0, 0], [2.05, 0.36, 0.66], [1, 1, 1], { tex: T9.green, uvr: [0, 0, 2, 1] }), O('box', [0, 0.55, BZ], [0, 0, 0], [2.08, 0.3, 0.7], [1, 1, 1], { tex: T9.green, uvr: [0, 0, 2, 0.5] }));
  // imam + rows of men standing, backs to us
  const r = rnd(81); const cols = ['#f2efe6', '#e8e2d4', '#d8d4cc', '#c8c0b0', '#8a8278', '#4a4a50', '#f4f4f0', '#a89a80'];
  const arm = lerp(0.62, 2.75, raise);
  const man = (x, z, i) => {
    const c = cols[i % cols.length]; const base = M4.trs([x, 0, z], [0, PI + (r() - 0.5) * 0.06, 0]);
    const lag = clamp(raise + (r() - 0.5) * 0.25, 0, 1);
    objs.push(...person(base, { skin: ['#c68e62', '#8d5a3b', '#a8714c', '#e0b090', '#6a4430'][(r() * 5) | 0], shirt: c, pants: c, armL: lerp(0.62, 2.75, lag), armR: lerp(0.62, 2.75, lag), hair: '#1a1410', face: 'flat' }));
    const hat = r(); if (hat < 0.45) objs.push(G(base, M4.trs([0, 1.94, 0], [0, 0, 0], [0.42, 0.12, 0.4]), 'cyl', C('#ffffff'))); else if (hat < 0.6) objs.push(G(base, M4.trs([0, 1.86, -0.04], [0, 0, 0], [0.48, 0.26, 0.48]), 'box', C('#e8e4dc')), G(base, M4.trs([0, 1.62, -0.2], [0, 0, 0], [0.4, 0.5, 0.06]), 'box', C('#c83a3a')));
  };
  objs.push(...person(M4.trs([0.35, 0, -5.6], [0, PI, 0]), { skin: '#b07a52', shirt: '#f4f2ec', pants: '#f4f2ec', armL: arm, armR: arm, hair: '#2a1f1a', face: 'flat' }));
  objs.push(O('cyl', [0.35, 1.94, -5.6], [0, 0, 0], [0.44, 0.14, 0.42], C('#ffffff')), O('box', [0.35, 1.5, -5.48], [0, 0, 0], [0.62, 0.7, 0.04], C('#8a6a3a')));
  let n = 0;
  for (let row = 0; row < 4; row++) { const z = -4.1 + row * 1.3; for (let s = -6; s <= 6; s++) { if (s === 0) continue; if (row === 3 && Math.abs(s) > 4) continue; man(s * 0.78 + (s > 0 ? 0.12 : -0.12), z, n++); } }
  // courtyard: arcade behind the bier, minaret, cypresses, low wall
  const stone = C('#e6dcc6'), stoneD = C('#cfc0a0');
  for (let i = -4; i <= 4; i++) t5Arch(objs, M4.trs([i * 3.2, 0, -12.5], [0, 0, 0]), 3.2, 3.2, stone, stoneD);
  objs.push(B([0, 3.5, -13.4], [30, 7, 1.0], stone, { tex: T.plaster }), B([0, 7.2, -13], [30, 0.4, 2], stoneD));
  objs.push(O('cyl', [8, 11, -16], [0, 0, 0], [1.6, 22, 1.6], stone), O('cyl', [8, 18, -16], [0, 0, 0], [2.4, 0.5, 2.4], stoneD), O('cyl', [8, 23, -16], [0, 0, 0], [1.2, 3, 1.2], stone), O('cone', [8, 26, -16], [0, 0, 0], [1.6, 3, 1.6], C('#3a8a6a')));
  objs.push(O('sph', [-4, 7.5, -18], [0, 0, 0], [7, 6, 7], C('#3a8a6a')));
  for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const x = sx * (11 + i * 0.3), z = -10 + i * 4; objs.push(O('cyl', [x, 0.8, z], [0, 0, 0], [0.25, 1.6, 0.25], C('#4a3424')), O('cone', [x, 3.6, z], [0, 0, 0], [1.3, 5.4, 1.3], C('#2a4a2a'))); }
  for (const sx of [-1, 1]) objs.push(B([sx * 13, 1.0, -2], [0.6, 2.0, 22], stone, { tex: T.plaster }));
  // pigeons on the ground and in the sky
  for (let i = 0; i < 8; i++) { const x = -8 + r() * 16, z = -9.5 - r() * 2; const hop = Math.max(0, Math.sin(t * 3 + i * 2)) * 0.04; objs.push(O('sph', [x + Math.sin(t * 0.4 + i) * 0.3, 0.12 + hop, z], [0, i, 0], [0.13, 0.12, 0.22], C('#8a8a94')), O('sph', [x + Math.sin(t * 0.4 + i) * 0.3, 0.22 + hop, z + 0.08], [0, 0, 0], [0.07, 0.07, 0.07], C('#5a6a7a'))); }
  for (let i = 0; i < 6; i++) { const a = t * 0.3 + i * 1.05; t6Bird(objs, M4.trs([Math.cos(a) * 9, 14 + i * 0.6, -16 + Math.sin(a) * 4], [0, -a, 0]), Math.sin(t * 9 + i) * 0.5, C('#3a3a44'), 1.2); }
  // camera standing in the last row; hands rise at each takbir
  const cam = { pos: [0.02, 1.74 + Math.sin(t * 0.5) * 0.004, 0.1], target: [0, 0.75, -9], up: [0, 1, 0], fov: 62, far: 600 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  for (const sx of [-1, 1]) objs.push(...povArm(CW, [sx * 0.36, -0.72, 0.05], lerp3([sx * 0.12, -0.5, -0.4], [sx * 0.2, -0.1, -0.42], raise), C('#c8c0b0'), POV_SKIN(), [lerp(0.6, -0.3, raise), sx * -0.4, 0]));
  objs.push(skyDome(cam));
  const sunDir = dusk ? norm([-0.6, 0.12, -1]) : norm([0.3, 0.7, -0.5]);
  if (dusk) objs.push(O('plane', add(cam.pos, scl(sunDir, 440)), dirRot(scl(sunDir, -1)), [220, 100, 1], C('#ff9a60', 0.35), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  for (let i = 0; i < 8; i++) objs.push(O('sph', [-120 + mod(i * 37 + t * 1.2, 240), 60 + (i % 3) * 12, -220 - (i % 4) * 20], [0, 0, 0], [40, 7, 16], C(dusk ? '#c8a0a0' : '#e8eaee', dusk ? 0.9 : 1.05)));
  const top = dusk ? C('#4a4a7a') : C('#8a98aa'), hor = dusk ? C('#e8a888') : C('#d8dce2');
  return {
    objs, cam, sun: { dir: scl(sunDir, -1), col: dusk ? C('#ffb080', 1.2) : C('#f4f4f8', 0.9), center: [0, 0, -5], ext: 13 },
    hemi: { sky: C(dusk ? '#b0a0c0' : '#e0e4ec', dusk ? 0.6 : 0.9), gnd: C('#a89a80', 0.4) },
    pls: [], sky: { top, hor, gnd: hor }, fog: { col: hor, d: 0.012, start: 18 }, clear: hor,
    post: { exposure: 1.0, bloom: 0.45, th: 1.1, vig: 0.5, warm: dusk ? 0.25 : 0.0, sat: dusk ? 1.0 : 0.85, fade: fadeIO(t, dur) },
  };
}

// ---------- FACTORY (night shift: conveyor with boxes, robot arm, beacons, forklift, wall clock) ----------
function sceneFactory(t, dur, o) {
  ensureT9(); o = o || {}; const objs = [];
  objs.push(B([0, -0.05, -10], [34, 0.1, 40], C('#5a5e62'), { tex: T.asphalt, uvr: [0, 0, 10, 12] }));
  for (const x of [-4, 4]) objs.push(B([x, 0.005, -10], [0.15, 0.01, 40], C('#e8c020')));
  objs.push(B([0, 10.05, -10], [34, 0.1, 40], C('#2a2e34')), B([0, 5, -30], [34, 10, 0.2], C('#4a4e56'), { tex: T.plaster }), B([-17, 5, -10], [0.2, 10, 40], C('#4a4e56'), { tex: T.plaster }), B([17, 5, -10], [0.2, 10, 40], C('#4a4e56'), { tex: T.plaster }));
  for (let z = 0; z > -30; z -= 5) objs.push(B([0, 9.6, z], [34, 0.5, 0.3], C('#3a3e44')));
  for (let z = 2; z > -28; z -= 5) for (const x of [-8, 0, 8]) objs.push(B([x, 9.2, z], [3.4, 0.1, 0.4], C('#e8f4ff', 3.5), { mode: 1 }));
  for (let i = 0; i < 6; i++) objs.push(O('plane', [-16.88, 7.5, -2 - i * 5], [0, PI / 2, 0], [3.2, 1.6, 1], C('#1a2a4a', 0.9), { mode: 1, noShadow: true }));
  // pallet racks along the back wall + digital clock
  objs.push(O('plane', [0, 3.2, -29.8], [0, 0, 0], [30, 6.4, 1], [1, 1, 1], { tex: T9.rack, uvr: [0, 0, 4, 1] }));
  objs.push(B([0, 7.6, -29.85], [3.2, 1.2, 0.1], C('#111')), O('plane', [0, 7.6, -29.75], [0, 0, 0], [3.0, 1.1, 1], [1.6, 1.6, 1.6], { mode: 1, tex: t9Clock(o.clock || '03:40'), noShadow: true }));
  // main conveyor in front of you, boxes sliding by
  const CZ = -1.5;
  objs.push(B([0, 0.86, CZ], [14, 0.06, 0.9], [1, 1, 1], { tex: T9.belt, uvr: [-t * 0.6, 0, 14, 1] }), B([0, 0.8, CZ], [14, 0.12, 1.0], C('#3a5a8a')));
  for (const sz of [-1, 1]) objs.push(B([0, 0.95, CZ + sz * 0.5], [14, 0.12, 0.05], C('#c8ccd0')));
  for (let x = -6; x <= 6; x += 2) for (const sz of [-1, 1]) objs.push(B([x, 0.4, CZ + sz * 0.42], [0.08, 0.8, 0.08], C('#3a5a8a')));
  objs.push(O('box', [0, 0.02, CZ + 0.75], [0, 0, 0], [14, 0.02, 0.18], [1, 1, 1], { tex: T9.hazard, uvr: [0, 0, 40, 1] }));
  for (let i = 0; i < 9; i++) { const x = 7 - mod(i * 1.7 + t * 0.6, 15.3), s = 0.22 + (i % 3) * 0.05; objs.push(B([x, 0.89 + s / 2, CZ], [s * 1.2, s, s], C('#b88a5a'), { tex: T7.box })); }
  // robot arm picking from the line
  const RX = -3.0, RZ = -4.6, yaw = Math.sin(t * 0.9) * 1.1, lift = 0.5 + 0.5 * Math.sin(t * 1.8);
  const RB = M4.trs([RX, 0, RZ], [0, yaw, 0]);
  objs.push(O('cyl', [RX, 0.35, RZ], [0, 0, 0], [0.9, 0.7, 0.9], C('#2a2a2e')));
  objs.push(G(RB, M4.trs([0, 0.9, 0], [0, 0, 0], [0.6, 0.5, 0.6]), 'cyl', C('#e87a20')));
  const sh = [0, 1.1, 0], el = [0, 2.2 + lift * 0.2, 0.7], wr = [0, 1.6 + lift * 0.5, 1.6];
  objs.push(seg(RB, sh, el, [0.3, 0.3], C('#e87a20')), seg(RB, el, wr, [0.22, 0.22], C('#e87a20')), G(RB, M4.trs(wr, [0, 0, 0], [0.3, 0.3, 0.3]), 'sph', C('#2a2a2e')), G(RB, M4.trs(add(wr, [0, -0.3, 0]), [0, 0, 0], [0.4, 0.2, 0.15]), 'box', C('#3a3a40')));
  // other lines with workers in hi-vis vests
  const r = rnd(29);
  for (const lz of [-8, -15]) {
    objs.push(B([2, 0.86, lz], [20, 0.08, 0.9], [1, 1, 1], { tex: T9.belt, uvr: [-t * 0.5, 0, 20, 1] }), B([2, 0.42, lz], [20, 0.8, 1.0], C('#3a5a8a')));
    for (let i = 0; i < 10; i++) { const x = 12 - mod(i * 2.1 + t * 0.5, 21); objs.push(B([x, 1.1, lz], [0.5, 0.4, 0.4], C('#a87a4a'), { tex: T7.box })); }
    for (let i = 0; i < 4; i++) { const x = -6 + i * 4.5 + r(), side = i % 2 ? 1 : -1; const reach = Math.sin(t * 2 + i) * 0.4;
      objs.push(...person(M4.trs([x, 0, lz + side * 0.9], [0, side > 0 ? PI : 0, 0]), { skin: ['#c68e62', '#8d5a3b', '#e0b090', '#a8714c'][i], shirt: '#d8f020', pants: '#2a2e3a', armL: 1.2 + reach, armR: 1.2 - reach, face: 'flat', hair: '#1a1410' }));
      objs.push(B([x, 1.36, lz + side * 0.9], [0.5, 0.05, 0.29], C('#e8e8e8', 1.5)));
      t5Helmet(objs, x, lz + side * 0.9, side > 0 ? PI : 0, i % 2 ? '#f0c020' : '#f4f4f4');
    }
  }
  // forklift crossing
  const fx = 14 - mod(t * 2.2, 30), FZ = -11.6;
  objs.push(B([fx, 0.8, FZ], [2.2, 1.0, 1.3], C('#e8a020')), B([fx + 0.3, 1.8, FZ], [1.2, 0.08, 1.2], C('#2a2a2e')), B([fx - 1.2, 1.5, FZ], [0.12, 2.6, 1.0], C('#2a2a2e')));
  for (const sz of [-0.3, 0.3]) objs.push(B([fx - 1.8, 0.3, FZ + sz], [1.2, 0.06, 0.12], C('#2a2a2e')));
  objs.push(B([fx - 1.8, 0.6, FZ], [1.2, 0.5, 1.0], C('#b88a5a'), { tex: T7.box }), ...person(M4.trs([fx + 0.2, 0.55, FZ], [0, -PI / 2, 0]), { skin: '#8d5a3b', shirt: '#d8f020', pants: '#2a2e3a', sit: true, armL: 1.3, armR: 1.3, face: 'flat' }));
  for (const sx of [-0.4, 0.4]) objs.push(O('cyl', [fx + sx * 2, 0.3, FZ + 0.66], [PI / 2, 0, 0], [0.6, 0.2, 0.6], C('#111')), O('cyl', [fx + sx * 2, 0.3, FZ - 0.66], [PI / 2, 0, 0], [0.6, 0.2, 0.6], C('#111')));
  const fb = Math.max(0, Math.sin(t * 6)); objs.push(O('sph', [fx + 0.3, 1.95, FZ], [0, 0, 0], [0.16, 0.16, 0.16], C('#ffa020', 1 + 6 * fb), { mode: 1 }));
  // rotating orange beacons on pillars
  const beacons = [[-6, -5], [6, -5], [-6, -19], [6, -19]];
  for (const [bx, bz] of beacons) {
    objs.push(B([bx, 5, bz], [0.6, 10, 0.6], C('#5a5e66')), O('cyl', [bx, 3.3, bz + 0.4], [0, 0, 0], [0.22, 0.3, 0.22], C('#ff8a20', 4), { mode: 1 }));
    const a = t * 4 + bx; objs.push(O('plane', [bx + Math.sin(a) * 1.5, 3.3, bz + 0.4 + Math.cos(a) * 1.5], [0, a, 0], [3.2, 1.2, 1], C('#ff8a20', 0.22), { additive: true, mode: 3, tex: T.glow, noShadow: true }));
  }
  // camera at the line; gloved hands lift a box every few seconds
  const cam = { pos: [0.1, 1.72 + Math.sin(t * 0.6) * 0.006, 0.35], target: [-0.4, 1.0, -12], up: [0, 1, 0], fov: 64 };
  const CW = M4.camWorld(cam.pos, cam.target, cam.up);
  if (o.hands !== false) {
    const ph = mod(t / 4.5, 1), up = sstep(0.2, 0.4, ph) * (1 - sstep(0.75, 0.95, ph));
    const glove = C('#c89a50');
    const BX = [0, lerp(-0.5, -0.22, up), lerp(-0.9, -0.6, up)];
    if (up > 0.02) objs.push(G(CW, M4.trs(BX, [0.15, 0, 0], [0.2, 0.14, 0.16]), 'box', C('#b88a5a'), { tex: T7.box }));
    for (const sx of [-1, 1]) objs.push(...povArm(CW, [sx * 0.4, -0.72, 0.05], [sx * 0.15, lerp(-0.3, BX[1], up), lerp(-0.55, BX[2], up)], C('#2a3a5a'), glove, [0, sx * 0.6, sx * 0.3]));
  }
  return {
    objs, cam, sun: { dir: [0, -1, 0], col: [0, 0, 0], on: false },
    hemi: { sky: C('#c8d8e8', 0.45), gnd: C('#3a3a40', 0.25) },
    pls: [{ p: [0, 8, -2], c: C('#e8f4ff', 1.4), r: 14 }, { p: [0, 8, -12], c: C('#e8f4ff', 1.4), r: 14 }, { p: [-6, 3.3, -4.6], c: C('#ff8a20', 0.8 + 0.6 * Math.max(0, Math.sin(t * 4 - 6))), r: 5 }, { p: [6, 3.3, -4.6], c: C('#ff8a20', 0.8 + 0.6 * Math.max(0, Math.sin(t * 4 + 6))), r: 5 }, { p: [0, 2, 0], c: C('#f0f4ff', 0.6), r: 4 }],
    fog: { col: C('#1a1e26'), d: 0.02, start: 10 }, clear: C('#1a1e26'),
    post: { exposure: 1.1, bloom: 0.7, th: 0.95, vig: 0.55, warm: -0.05, sat: 1.0, fade: fadeIO(t, dur) },
  };
}

Object.assign(SCENES, { newyear: sceneNewYear, mall: sceneMall, playground: scenePlayground, pier: scenePier, halaqa: sceneHalaqa, janaza: sceneJanaza, factory: sceneFactory });
