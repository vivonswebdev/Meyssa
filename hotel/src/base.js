/* ───────── Outils de forme ─────────
   Tout est construit en formes simples fusionnées : un corps = quelques dessins pour le téléphone. */
const T = THREE;
const { PI, sin, cos, abs, min, max, random, hypot, exp, round, sign, atan2, sqrt, floor, ceil } = Math;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - exp(-k * dt));
const court = a => ((a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; // le plus petit angle équivalent
const dampA = (a, b, k, dt) => a + court(b - a) * (1 - exp(-k * dt));
const rnd = (a = 1, b) => b === undefined ? random() * a : a + random() * (b - a);
const pick = a => a[random() * a.length | 0];
/* hasard qui redonne toujours le même étage */
const graine = n => { let g = (abs(n | 0) * 7919 + 13) % 2147483646 + 1; const f = (a = 1, b) => { g = (g * 16807) % 2147483647; const r = g / 2147483647; return b === undefined ? r * a : a + r * (b - a); }; for (let i = 0; i < 5; i++) f(); f.ent = (a, b) => a + floor(f() * (b - a + 1)); f.pick = l => l[floor(f() * l.length)]; f.mele = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = floor(f() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }; return f; };

/* superellipsoïde : e=1 → boule, e petit → boîte arrondie (axe vertical = y) */
function sup(a, b, c, e1 = 1, e2 = 1, su = 24, sv = 16) {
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
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  if (N) g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); if (U) g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); if (C) g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
  g.setIndex(I); if (!N) g.computeVertexNormals(); return g;
}
/* surface f(direction, azimut, élévation) ; azimut 0 = devant (+z), couture derrière */
function peau(f, az0, az1, el0, el1, nu, nv, col) {
  const P = [], U = [], I = [], C = col && [], full = abs(az1 - az0 - 2 * PI) < 1e-6;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const az = lerp(az0, az1, i / nu), el = lerp(el0, el1, j / nv); P.push(...f([sin(az) * cos(el), sin(el), cos(az) * cos(el)], az, el)); U.push(i / nu, j / nv);
    if (col) { const c = col(az, el); C.push(c.r, c.g, c.b); } if (i < nu && j < nv) { const k = j * (nu + 1) + i; I.push(k, k + 1, k + nu + 2, k, k + nu + 2, k + nu + 1); }
  }
  const g = geo(P, null, I, U, C);
  if (full) { const n = g.attributes.normal; for (let j = 0; j <= nv; j++) { const a = j * (nu + 1), b = a + nu, v = [n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)], l = hypot(...v) || 1; n.setXYZ(a, v[0] / l, v[1] / l, v[2] / l); n.setXYZ(b, v[0] / l, v[1] / l, v[2] / l); } }
  return g;
}
/* tube de grosseur variable le long d'un chemin ; plat < 1 l'écrase (mèches de cheveux) */
function tuyau(pts, rad, nv = 14, nu = 12, plat = 1) {
  const cu = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), fr = cu.computeFrenetFrames(nv), P = [], I = [];
  for (let j = 0; j <= nv; j++) { const t = j / nv, c = cu.getPointAt(t), q = t * (rad.length - 1), i0 = min(rad.length - 2, q | 0), r = lerp(rad[i0], rad[i0 + 1], q - i0); for (let i = 0; i <= nu; i++) { const a = i / nu * 2 * PI, n = fr.normals[j], b = fr.binormals[j], ca = cos(a) * r, sa = sin(a) * r * plat; P.push(c.x + ca * n.x + sa * b.x, c.y + ca * n.y + sa * b.y, c.z + ca * n.z + sa * b.z); if (i < nu && j < nv) { const k = j * (nu + 1) + i; I.push(k, k + 1, k + nu + 2, k, k + nu + 2, k + nu + 1); } } }
  return geo(P, null, I);
}
const S = (r, w = 16, h = 11) => new T.SphereGeometry(r, w, h), CY = (rt, rb, h, s = 20, open = false) => new T.CylinderGeometry(rt, rb, h, s, 1, open), CO = (r, h, s = 14) => new T.ConeGeometry(r, h, s), K = (r, l, s = 12) => new T.CapsuleGeometry(r, l, 4, s), O = (R, r, a = 2 * PI, s = 24) => new T.TorusGeometry(R, r, 8, s, a), BX = (w, h, d) => new T.BoxGeometry(w, h, d), boite = (w, h, d, e = .22) => sup(w / 2, h / 2, d / 2, e, e, 16, 10);
const tour = (prof, s = 32) => new T.LatheGeometry(new T.SplineCurve(prof.map(p => new T.Vector2(...p))).getPoints(prof.length * 4), s);

/* fusion : [forme, couleur | [bas, haut], position, rotation, échelle] ; garde les uv quand toutes les formes en ont */
function fuse(parts) {
  const P = [], N = [], C = [], I = [], U = [], m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), nm = new T.Matrix3(), v = new T.Vector3(); let uvs = true; for (const [g] of parts) if (!g.attributes.uv) uvs = false;
  for (const [g, col, pos = [0, 0, 0], rot = [0, 0, 0], sca = 1] of parts) {
    const s = Array.isArray(sca) ? sca : [sca, sca, sca], cs = [].concat(col).map(c => new T.Color(c)); m.compose(new T.Vector3(...pos), q.setFromEuler(e.set(...rot)), new T.Vector3(...s)); nm.getNormalMatrix(m);
    const p = g.attributes.position, n = g.attributes.normal, base = P.length / 3, gc = g.attributes.color, uv = g.attributes.uv; g.computeBoundingBox(); const y0 = g.boundingBox.min.y, h = g.boundingBox.max.y - y0 || 1;
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const t = (v.y - y0) / h, a = cs[0], b = cs[1] || a; v.applyMatrix4(m); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z); if (uvs) U.push(uv.getX(i), uv.getY(i)); if (gc) C.push(gc.getX(i), gc.getY(i), gc.getZ(i)); else C.push(lerp(a.r, b.r, t), lerp(a.g, b.g, t), lerp(a.b, b.b, t)); }
    const ix = g.index, c = ix ? ix.count : p.count, flip = s[0] * s[1] * s[2] < 0; for (let j = 0; j < c; j += 3) { const t = [0, 1, 2].map(o => (ix ? ix.getX(j + o) : j + o) + base); I.push(t[0], ...(flip ? [t[2], t[1]] : [t[1], t[2]])); }
  }
  return geo(P, N, I, uvs ? U : null, C);
}
function toile(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; return t; }

/* ───────── Matières ─────────
   Vinyle de figurine : un reflet doux et un liseré de lumière sur les bords, pour que les personnages se détachent des tapis. */
const LISERE = { value: new T.Color('#ffb4e6') };
function liseré(m, f = 1) { m.onBeforeCompile = s => { s.uniforms.uLis = LISERE; s.uniforms.uF = { value: f }; s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 uLis; uniform float uF;\nvoid main() {').replace('#include <opaque_fragment>', 'float lis = pow(1. - clamp(dot(normalize(vViewPosition), normal), 0., 1.), 2.6) * (.55 + .45 * normal.y); outgoingLight += uLis * lis * uF * (.25 + diffuseColor.rgb * .8);\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'lis' + f; return m; }
const vinyle = (o = {}, f = .5) => liseré(new T.MeshPhongMaterial({ vertexColors: true, shininess: 46, specular: '#3a3036', ...o }), f);
const M = { jouet: vinyle(), tissu: vinyle({ shininess: 8, specular: '#1a1418' }, .6), cheveux: vinyle({ shininess: 34, specular: '#4a3530' }, .55), metal: vinyle({ shininess: 130, specular: '#fff0c0' }, .5), decor: new T.MeshLambertMaterial({ vertexColors: true }), lueur: new T.MeshBasicMaterial({ vertexColors: true }) };
const maille = (g, m = M.jouet, ombre = true) => { const o = new T.Mesh(g, m); o.castShadow = ombre; return o; };
const decal = (map, o = {}) => liseré(new T.MeshPhongMaterial({ map, transparent: true, depthWrite: false, shininess: 30, specular: '#2a2020', polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, ...o }), .4);
const propres = new Set(Object.values(M));
/* libère les formes (et les matières qui ne servent qu'à l'objet) */
function jette(o) { o?.traverse?.(x => { if (x.userData.garde) return; x.geometry && !x.geometry.userData.garde && x.geometry.dispose(); for (const m of [].concat(x.material || [])) if (!propres.has(m) && !m.userData.garde) { m.map && !m.map.userData?.garde && m.map.dispose(); m.dispose(); } }); o?.removeFromParent?.(); }
