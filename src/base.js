/* ───────── Outils de forme ─────────
   Deux matières seulement : du carton découpé et peint pour le monde, de la fourrure pour les Patatras (voir poil.js). */
const T = THREE;
const { PI, sin, cos, abs, min, max, random, hypot, exp, round, sign, atan2, sqrt, floor } = Math;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - exp(-k * dt));
const rnd = (a = 1, b) => b === undefined ? random() * a : a + random() * (b - a);
const pick = a => a[random() * a.length | 0];

/* superellipsoïde : e=1 → boule, e petit → boîte arrondie (axe vertical = y) */
function sup(a, b, c, e1 = 1, e2 = 1, su = 28, sv = 18) {
  const P = [], N = [], I = [], pw = (v, e) => Math.sign(v) * abs(v) ** e;
  for (let j = 0; j <= sv; j++) for (let i = 0; i <= su; i++) {
    const v = -PI / 2 + PI * j / sv, u = -PI + 2 * PI * i / su, cv = cos(v), sn = sin(v), cu = sin(u), su_ = cos(u);
    P.push(a * pw(cv, e1) * pw(cu, e2), b * pw(sn, e1), c * pw(cv, e1) * pw(su_, e2));
    const n = [pw(cv, 2 - e1) * pw(cu, 2 - e2) / a, pw(sn, 2 - e1) / b, pw(cv, 2 - e1) * pw(su_, 2 - e2) / c], l = hypot(...n) || 1;
    N.push(n[0] / l, n[1] / l, n[2] / l);
    if (i < su && j < sv) { const k = j * (su + 1) + i; I.push(k, k + 1, k + su + 2, k, k + su + 2, k + su + 1); }
  }
  return geo(P, N, I);
}
function geo(P, N, I, U, C) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  if (N) g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
  if (U) g.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
  if (C) g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
  g.setIndex(I); if (!N) g.computeVertexNormals();
  return g;
}
/* tube de grosseur variable le long d'un chemin (bonnets, queues) */
function tuyau(pts, rad, nv = 18, nu = 16) {
  const cu = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), fr = cu.computeFrenetFrames(nv), P = [], I = [];
  for (let j = 0; j <= nv; j++) { const t = j / nv, c = cu.getPointAt(t), q = t * (rad.length - 1), i0 = min(rad.length - 2, q | 0), r = lerp(rad[i0], rad[i0 + 1], q - i0); for (let i = 0; i <= nu; i++) { const a = i / nu * 2 * PI, n = fr.normals[j], b = fr.binormals[j]; P.push(c.x + r * (cos(a) * n.x + sin(a) * b.x), c.y + r * (cos(a) * n.y + sin(a) * b.y), c.z + r * (cos(a) * n.z + sin(a) * b.z)); if (i < nu && j < nv) { const k = j * (nu + 1) + i; I.push(k, k + 1, k + nu + 2, k, k + nu + 2, k + nu + 1); } } }
  return geo(P, null, I);
}
const S = (r, w = 18, h = 12) => new T.SphereGeometry(r, w, h);
const CY = (rt, rb, h, s = 24, open = false) => new T.CylinderGeometry(rt, rb, h, s, 1, open);
const CO = (r, h, s = 16) => new T.ConeGeometry(r, h, s);
const K = (r, l, s = 14) => new T.CapsuleGeometry(r, l, 5, s);
const O = (R, r, a = 2 * PI, s = 28) => new T.TorusGeometry(R, r, 9, s, a);

/* fusion : [forme, couleur | [bas, haut], position, rotation, échelle] ; garde les uv quand toutes les formes en ont */
function fuse(parts) {
  const P = [], N = [], C = [], I = [], U = [], m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), nm = new T.Matrix3(), v = new T.Vector3();
  for (const [g, col, pos = [0, 0, 0], rot = [0, 0, 0], sca = 1] of parts) {
    const s = Array.isArray(sca) ? sca : [sca, sca, sca], cs = [].concat(col).map(c => new T.Color(c)); m.compose(new T.Vector3(...pos), q.setFromEuler(e.set(...rot)), new T.Vector3(...s)); nm.getNormalMatrix(m);
    const p = g.attributes.position, n = g.attributes.normal, base = P.length / 3, gc = g.attributes.color, uv = g.attributes.uv; g.computeBoundingBox(); const y0 = g.boundingBox.min.y, h = g.boundingBox.max.y - y0 || 1;
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const t = (v.y - y0) / h, a = cs[0], b = cs[1] || a; v.applyMatrix4(m); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z); if (uv) U.push(uv.getX(i), uv.getY(i)); else U.push(0, 0); if (gc) C.push(gc.getX(i), gc.getY(i), gc.getZ(i)); else C.push(lerp(a.r, b.r, t), lerp(a.g, b.g, t), lerp(a.b, b.b, t)); }
    const ix = g.index, c = ix ? ix.count : p.count, flip = s[0] * s[1] * s[2] < 0; for (let j = 0; j < c; j += 3) { const t = [0, 1, 2].map(o => (ix ? ix.getX(j + o) : j + o) + base); I.push(t[0], ...(flip ? [t[2], t[1]] : [t[1], t[2]])); }
  }
  return geo(P, N, I, U, C);
}
function toile(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
const BX = (w, h, d) => new T.BoxGeometry(w, h, d);
const boite = (w, h, d, r = .12) => sup(w / 2, h / 2, d / 2, r, r, 24, 16);

/* ───────── Le carton ─────────
   Une pièce = une silhouette découpée, peinte devant, avec la tranche ondulée qui se voit sur les côtés. */
const KRAFT = '#c99558', ENCRE = '#2a1b3d';
const hz = (() => { let g = 1; const f = (a = 1, b) => { g = (g * 16807) % 2147483647; const r = g / 2147483647; return b === undefined ? r * a : a + r * (b - a); }; f.graine = n => { g = (n * 7919 + 13) % 2147483646 + 1; for (let i = 0; i < 4; i++) f(); return f; }; return f; })(); // hasard qui redonne toujours le même décor
const TX = {
  peint: toile(512, 512, (c, W, H) => { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); hz.graine(5); for (let i = 0; i < 620; i++) { const y = hz(H), x = hz(-80, W), l = hz(60, 260), v = hz() < .5 ? 255 : 205; c.strokeStyle = `rgba(${v},${v},${v},${hz(.05, .2)})`; c.lineWidth = hz(2, 15); c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + l * .3, y + hz(-7, 7), x + l * .6, y + hz(-7, 7), x + l, y + hz(-5, 5)); c.stroke(); } for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(120,80,40,${hz(.03, .11)})`; c.fillRect(hz(W), hz(H), hz(1, 3), hz(1, 3)); } }),
  tranche: toile(128, 32, (c, W, H) => { c.fillStyle = '#e0b47c'; c.fillRect(0, 0, W, H); c.fillStyle = '#7d5428'; c.fillRect(0, 7, W, H - 14); c.strokeStyle = '#e6bd88'; c.lineWidth = 5; c.beginPath(); for (let x = -4; x <= W + 4; x++) c.lineTo(x, H / 2 + sin(x / W * 8 * PI) * 7); c.stroke(); c.fillStyle = '#f0cc9c'; c.fillRect(0, 0, W, 4); c.fillRect(0, H - 4, W, 4); }),
  point: toile(64, 64, (c, W) => { const g = c.createRadialGradient(W / 2, W / 2, 2, W / 2, W / 2, W / 2); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(.6, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, W); }),
}; for (const k of ['peint', 'tranche']) { TX[k].wrapS = TX[k].wrapT = T.RepeatWrapping; }
const M = {
  peint: new T.MeshLambertMaterial({ vertexColors: true, map: TX.peint }), tranche: new T.MeshLambertMaterial({ map: TX.tranche }), lisse: new T.MeshLambertMaterial({ vertexColors: true }), brillant: new T.MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: '#666' }), lumiere: new T.MeshBasicMaterial({ vertexColors: true }),
};
const EP = .13; // épaisseur d'un carton
/* silhouette : liste de points [x, y] (ou [x, y, arrondi]) → faces peintes et tranche séparées */
function decoupe(pts, ep = EP, trous = []) {
  const f = Array.isArray(pts) ? new T.Shape(pts.map(p => new T.Vector2(p[0], p[1]))) : pts; for (const t of trous) f.holes.push(new T.Path(t.map(p => new T.Vector2(p[0], p[1]))));
  const s = f.extractPoints(8), c = s.shape, P = [], N = [], U = [], I = [], P2 = [], N2 = [], U2 = [], I2 = []; if (T.ShapeUtils.isClockWise(c)) c.reverse(); for (const h of s.holes) if (!T.ShapeUtils.isClockWise(h)) h.reverse();
  const tri = T.ShapeUtils.triangulateShape(c, s.holes), tout = [...c, ...s.holes.flat()]; for (const [z, n] of [[ep / 2, 1], [-ep / 2, -1]]) { const b = P.length / 3; for (const p of tout) { P.push(p.x, p.y, z); N.push(0, 0, n); U.push(p.x * .22, p.y * .22); } for (const t of tri) n > 0 ? I.push(b + t[0], b + t[1], b + t[2]) : I.push(b + t[0], b + t[2], b + t[1]); }
  for (const l of [c, ...s.holes]) { let d = 0; for (let i = 0; i < l.length; i++) { const a = l[i], b = l[(i + 1) % l.length], dx = b.x - a.x, dy = b.y - a.y, L = hypot(dx, dy) || 1e-4, k = P2.length / 3, n = [dy / L, -dx / L, 0]; P2.push(a.x, a.y, ep / 2, b.x, b.y, ep / 2, b.x, b.y, -ep / 2, a.x, a.y, -ep / 2); for (let q = 0; q < 4; q++) N2.push(...n); const u0 = d * 1.1, u1 = (d + L) * 1.1; d += L; U2.push(u0, 1, u1, 1, u1, 0, u0, 0); I2.push(k, k + 2, k + 1, k, k + 3, k + 2); } }
  return { face: geo(P, N, I, U), bord: geo(P2, N2, I2, U2) };
}
/* un décor : des pièces qu'on pose, réunies en deux dessins seulement */
function atelier() {
  const F = [], B = [], L = [], api = {
    pose(pts, coul, x = 0, y = 0, z = 0, r = [0, 0, 0], s = 1, ep, trous) { const d = decoupe(pts, ep, trous); F.push([d.face, coul, [x, y, z], r, s]); B.push([d.bord, '#ffffff', [x, y, z], r, s]); return api; },
    plein(g, coul, x = 0, y = 0, z = 0, r, s) { L.push([g, coul, [x, y, z], r, s]); return api; },
    fin(ombre = true) { const g = new T.Group(); for (const [l, m] of [[F, M.peint], [B, M.tranche], [L, M.lisse]]) if (l.length) { const o = new T.Mesh(fuse(l), m); o.castShadow = o.receiveShadow = ombre; g.add(o); } return g; } }; return api;
}
const jette = g => g?.traverse?.(o => { if (o.isMesh) { o.geometry.dispose(); for (const k of [].concat(o.material)) if (k.propre) { k.map?.dispose(); k.dispose(); } } });
/* silhouettes utiles */
const arrondi = (w, h, r = .2, x0 = -w / 2, y0 = 0) => { const s = new T.Shape(); r = min(r, w / 2, h / 2); s.moveTo(x0 + r, y0); s.lineTo(x0 + w - r, y0); s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r); s.lineTo(x0 + w, y0 + h - r); s.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h); s.lineTo(x0 + r, y0 + h); s.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0); return s; };
const rond = (r, n = 26, kx = 1, ky = 1) => Array.from({ length: n }, (_, i) => [sin(i / n * 2 * PI) * r * kx, cos(i / n * 2 * PI) * r * ky]);
const bosses = (r, n, d, pas = 7) => { const l = []; for (let i = 0; i < n * pas; i++) { const a = i / (n * pas) * 2 * PI, q = r + abs(sin(a * n / 2)) * d; l.push([sin(a) * q, cos(a) * q]); } return l; }; // nuage, arbre, buisson
const colline = (w, h, n = 24, g = 1) => { hz.graine(g); const a = hz(6), l = [[w / 2, -.6], [-w / 2, -.6]]; for (let i = 0; i <= n; i++) { const t = i / n; l.push([-w / 2 + w * t, h * (.55 * sin(t * PI) + .25 * sin(t * 5 + a) * sin(t * PI) + .2 * sin(t * 9 + a * 2) * sin(t * PI))]); } return l.reverse(); };
const astre = (R, r, n) => Array.from({ length: n * 2 }, (_, i) => { const a = i / n * PI, q = i % 2 ? r : R; return [sin(a) * q, cos(a) * q]; });
const poly = (...l) => l;
