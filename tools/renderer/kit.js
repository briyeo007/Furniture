import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
// ---------- procedural materials ----------
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
export function canvas(n, f) { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); return c }
export function tex(c, srgb = true) { const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; return t }
const N = 1024;
function wood(base, dark, seed, rough = .5) {
  const r = rng(seed);
  const c = canvas(N, (x, n) => {
    x.fillStyle = base; x.fillRect(0, 0, n, n);
    for (let i = 0; i < 520; i++) {
      const y = r() * n, p = r() * 6, am = 2 + r() * 7; x.strokeStyle = dark; x.globalAlpha = .03 + r() * .13; x.lineWidth = .5 + r() * 3.5;
      for (const o of [-n, 0, n]) { x.beginPath(); for (let k = 0; k <= n; k += 32) x.lineTo(k, y + o + Math.sin(k / n * Math.PI * 2 + p) * am); x.stroke() }
    }
    x.globalAlpha = .16; x.fillStyle = dark; for (let i = 0; i < 1500; i++) x.fillRect(r() * n, r() * n, 8 + r() * 34, 1);
  });
  const m = new T.MeshPhysicalMaterial({ map: tex(c), roughness: rough, clearcoat: .12, clearcoatRoughness: .5 }); m.userData.wood = true; return m;
}
function fabric(col, kind, seed = 3) {
  const r = rng(seed), h = new Float32Array(N * N);
  if (kind === 'boucle') {
    for (let i = 0; i < 9000; i++) {
      const cx = r() * N | 0, cy = r() * N | 0, R = 7 + r() * 9 | 0, H = .5 + r() * .5;
      for (let y = -R; y <= R; y++) for (let X = -R; X <= R; X++) { const d = (X * X + y * y) / (R * R); if (d < 1) { const k = ((cy + y + N) % N) * N + (cx + X + N) % N; h[k] = Math.max(h[k], H * Math.sqrt(1 - d)) } }
    }
  } else if (kind === 'weave') {
    for (let y = 0; y < N; y++) for (let X = 0; X < N; X++) { const u = X / 8, v = y / 8, a = ((u | 0) + (v | 0)) % 2; h[y * N + X] = (a ? Math.sin((u % 1) * Math.PI) : Math.sin((v % 1) * Math.PI)) * .6 + r() * .18 }
  } else for (let i = 0; i < N * N; i++) h[i] = r() * .16;
  const s = kind === 'boucle' ? 2.4 : kind === 'weave' ? 1.3 : .5;
  const nc = canvas(N, () => { }), nx = nc.getContext('2d'), im = nx.createImageData(N, N);
  const cc = canvas(N, () => { }), cx = cc.getContext('2d'), ci = cx.createImageData(N, N), C = new T.Color(col).convertLinearToSRGB();
  for (let y = 0; y < N; y++) for (let X = 0; X < N; X++) {
    const k = y * N + X, g = (h[y * N + (X + 1) % N] - h[y * N + (X + N - 1) % N]) * s, j = (h[((y + 1) % N) * N + X] - h[((y + N - 1) % N) * N + X]) * s, l = Math.hypot(g, j, 1);
    im.data.set([128 - 127 * g / l, 128 + 127 * j / l, 127 + 127 / l, 255], k * 4);
    const m = 255 * (kind === 'boucle' ? .87 + .13 * h[k] : kind === 'weave' ? .8 + .25 * h[k] : .95 + h[k] * .3);
    ci.data.set([C.r * m, C.g * m, C.b * m, 255], k * 4);
  }
  nx.putImageData(im, 0, 0); cx.putImageData(ci, 0, 0);
  return new T.MeshPhysicalMaterial({ map: tex(cc), normalMap: tex(nc, false), roughness: kind === 'velvet' ? .75 : .97, sheen: kind === 'velvet' ? .9 : .25, sheenRoughness: .45, sheenColor: new T.Color(col).lerp(new T.Color('#fff'), .35) });
}
function stone(base, vein, seed) {
  const r = rng(seed); return new T.MeshPhysicalMaterial({
    roughness: .42, map: tex(canvas(N, (x, n) => {
      x.fillStyle = base; x.fillRect(0, 0, n, n);
      for (let i = 0; i < 130; i++) { let Y = r() * n; x.globalAlpha = .05 + r() * .13; x.strokeStyle = r() > .4 ? vein : '#fff'; x.lineWidth = 2 + r() * 22; x.beginPath(); for (let k = 0; k <= n; k += 24) { Y += (r() - .5) * 9; x.lineTo(k, Y) } x.stroke() }
      for (let i = 0; i < 900; i++) { x.globalAlpha = .12 + r() * .25; x.fillStyle = vein; x.beginPath(); x.ellipse(r() * n, r() * n, 1 + r() * 7, .6 + r() * 2, 0, 0, 7); x.fill() }
    }))
  });
}
const phys = o => new T.MeshPhysicalMaterial(o);
const defs = {
  oak: () => wood('#c9a377', '#8a6238', 11), ash: () => wood('#dcc4a0', '#a58658', 12), walnut: () => wood('#80502f', '#3a1f10', 13, .42),
  ebony: () => wood('#2f2a27', '#0d0b0a', 14, .45), floor: () => wood('#b8936a', '#83603c', 15), darkfloor: () => wood('#7d5a3d', '#452c1a', 16, .45),
  ivory: () => fabric('#ece4d6', 'boucle'), ochre: () => fabric('#b57a1e', 'velvet'), charcoal: () => fabric('#4c4a48', 'weave'),
  linen: () => fabric('#ddd2bf', 'weave', 5), white: () => fabric('#f3efe7', 'plain'), sand: () => fabric('#c5b196', 'weave', 6),
  olive: () => fabric('#6e6a4b', 'weave', 7), rust: () => fabric('#9a5232', 'weave', 8), rush: () => fabric('#c8a66d', 'weave', 9),
  leather: () => phys({ color: '#8a4b26', roughness: .42, clearcoat: .15, clearcoatRoughness: .5 }), black: () => phys({ color: '#1b1a19', roughness: .38, metalness: .5 }),
  brass: () => phys({ color: '#b98d4b', roughness: .26, metalness: 1 }), travertine: () => stone('#d9c9b0', '#a58a67', 21),
  ceramic: () => phys({ color: '#cdbfa9', roughness: .62 }), clay: () => phys({ color: '#9c6a4a', roughness: .8 }), dark: () => phys({ color: '#383431', roughness: .6 }),
  paper: () => phys({ color: '#fff6e6', roughness: .9, emissive: '#ffdca8', emissiveIntensity: 1.15 }), shade: () => phys({ color: '#f4ead8', roughness: .95, emissive: '#ffd9a0', emissiveIntensity: .75, side: T.DoubleSide }),
  leaf: () => phys({ color: '#4d5c3a', roughness: .6, side: T.DoubleSide }), book1: () => phys({ color: '#e6ddcf', roughness: .8 }), book2: () => phys({ color: '#7b6a58', roughness: .8 }), book3: () => phys({ color: '#a9583a', roughness: .8 }),
};
const cache = {}; export const M = Object.fromEntries(Object.entries(defs).map(([k, f]) => [k, () => cache[k] ??= f()]));
export const wall = c => phys({ color: c, roughness: .95 });
// ---------- geometry ----------
function uv(g, ax, s) {
  g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, n = g.attributes.normal, u = new Float32Array(p.count * 2);
  const off = Math.abs(Math.sin(p.getX(0) * 91 + p.getY(0) * 37 + p.getZ(0) * 53 + p.count));
  for (let i = 0; i < p.count; i += 3) {
    const a = [0, 0, 0]; for (let k = 0; k < 3; k++) { a[0] += n.getX(i + k); a[1] += n.getY(i + k); a[2] += n.getZ(i + k) }
    const m = a.map(Math.abs), d = m.indexOf(Math.max(...m)); let o = [0, 1, 2].filter(q => q !== d); if (o[1] === ax) o = [o[1], o[0]];
    for (let k = 0; k < 3; k++) { const v = [p.getX(i + k), p.getY(i + k), p.getZ(i + k)]; u[(i + k) * 2] = v[o[0]] * s + off; u[(i + k) * 2 + 1] = v[o[1]] * s + off * 3 }
  }
  g.setAttribute('uv', new T.BufferAttribute(u, 2)); return g;
}
function weld(g) {
  const p = g.attributes.position, map = new Map(), ix = [], v = [];
  for (const i of g.index.array) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(a => Math.round(a * 1e5)).join(); if (!map.has(k)) { map.set(k, v.length / 3); v.push(p.getX(i), p.getY(i), p.getZ(i)) } ix.push(map.get(k)) }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(v, 3)); o.setIndex(ix); return o;
}
export function smooth(p) { return new T.SplineCurve(p.map(a => new T.Vector2(...a))).getPoints(60).map(v => [Math.max(0, v.x), v.y]) }
export const VASE = smooth([[0, 0], [.05, 0], [.075, .04], [.085, .1], [.07, .16], [.03, .2], [.028, .23], [.036, .25]]);
export class B {
  constructor() { this.g = new T.Group() }
  add(g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, ax = 0, s) { const e = new T.Mesh(uv(g, ax, s ?? (m.userData.wood ? 1.1 : 2.6)), m); e.position.set(x, y, z); e.rotation.set(rx, ry, rz); this.g.add(e); return e }
  box(w, h, d, m, x, y, z, r = .006, o = {}) { const ax = [w, h, d].indexOf(Math.max(w, h, d)); return this.add(new RoundedBoxGeometry(w, h, d, r > .02 ? 8 : 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z, o.rx, o.ry, o.rz, ax, o.s) }
  // Puffed cushion. o.ax: axis the crown bulges along (1 = seat, 2 = back).
  cush(w, h, d, m, x, y, z, o = {}) {
    const g = new T.BoxGeometry(w, h, d, 26, 12, 26), p = g.attributes.position, r = o.r ?? Math.min(w, h, d) * .42, puff = o.puff ?? .09, th = o.ax ?? 1;
    for (let i = 0; i < p.count; i++) {
      const v = new T.Vector3().fromBufferAttribute(p, i), u = v.x / (w / 2), t = v.y / (h / 2), q = v.z / (d / 2), cl = (a, l) => T.MathUtils.clamp(a, -l / 2 + r, l / 2 - r);
      const c = new T.Vector3(cl(v.x, w), cl(v.y, h), cl(v.z, d)), e = v.clone().sub(c); if (e.lengthSq() > 1e-12) v.copy(c).add(e.normalize().multiplyScalar(r));
      const b = th === 1 ? q : t, k = 1 + puff * 2 * (1 - u * u) * (1 - b * b); if (th === 1) v.y *= k; else v.z *= k; p.setXYZ(i, v.x, v.y, v.z);
    }
    const mg = weld(g); mg.computeVertexNormals(); return this.add(mg, m, x, y, z, o.rx, o.ry, o.rz, 0, o.s);
  }
  cyl(r1, r2, h, m, x, y, z, o = {}) { return this.add(new T.CylinderGeometry(r1, r2, h, o.n ?? 64, 1), m, x, y, z, o.rx, o.ry, o.rz, 1, o.s) }
  ball(r, m, x, y, z) { return this.add(new T.SphereGeometry(r, 32, 20), m, x, y, z) }
  disc(r, h, m, x, y, z, o = {}) {
    const e = Math.min(.012, h / 2.2), q = Math.PI / 12, pts = [[0, -h / 2]];
    for (let i = 0; i <= 6; i++) pts.push([r - e + e * Math.sin(i * q), -h / 2 + e - e * Math.cos(i * q)]);
    for (let i = 0; i <= 6; i++) pts.push([r - e + e * Math.cos(i * q), h / 2 - e + e * Math.sin(i * q)]);
    pts.push([0, h / 2]); return this.add(new T.LatheGeometry(pts.map(a => new T.Vector2(...a)), 96), m, x, y, z, o.rx, 0, 0, 0, o.s);
  }
  lathe(p, m, x, y, z) { return this.add(new T.LatheGeometry(p.map(a => new T.Vector2(...a)), 96), m, x, y, z, 0, 0, 0, 1) }
  leg(a, b, r1, r2, m) {
    const A = new T.Vector3(...a), E = new T.Vector3(...b), d = A.clone().sub(E), e = new T.Mesh(uv(new T.CylinderGeometry(r1, r2, d.length(), 40), 1, 1.1), m);
    e.position.copy(A.add(E).multiplyScalar(.5)); e.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); this.g.add(e);
  }
  tube(pts, r, m) { this.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), 100, r, 16), m) }
  // Curved band around y, for barrel backs and bent rails.
  band(R, t, h, a0, a1, m, x, y, z, r = .02) {
    const s = new T.Shape(), w = t / 2, H = h / 2, q = Math.min(r, w * .98, H * .98);
    s.moveTo(-w + q, -H); s.lineTo(w - q, -H); s.quadraticCurveTo(w, -H, w, -H + q); s.lineTo(w, H - q); s.quadraticCurveTo(w, H, w - q, H); s.lineTo(-w + q, H); s.quadraticCurveTo(-w, H, -w, H - q); s.lineTo(-w, -H + q); s.quadraticCurveTo(-w, -H, -w + q, -H);
    const P = s.getPoints(10), n = P.length, S = 72, v = [], ix = [];
    for (let i = 0; i <= S; i++) { const a = a0 + (a1 - a0) * i / S; for (const p of P) v.push(Math.cos(a) * (R + p.x), p.y, Math.sin(a) * (R + p.x)) }
    for (let i = 0; i < S; i++) for (let j = 0; j < n - 1; j++) { const k = i * n + j; ix.push(k, k + 1, k + n, k + 1, k + n + 1, k + n) }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals();
    const mm = m.clone(); mm.side = T.DoubleSide; const out = this.add(g, mm, x, y, z);
    for (const a of [a0, a1]) { const e = new T.Mesh(uv(new T.ShapeGeometry(s, 10), 0, 1.1), mm); e.position.set(x + Math.cos(a) * R, y, z + Math.sin(a) * R); e.rotation.y = -a; this.g.add(e) }
    return out;
  }
  put(o, x, z, ry = 0, y = 0, s = 1) { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); this.g.add(o); return o }
}
export const mk = f => (...a) => { const b = new B(); f(b, ...a); return b.g };
export function books(b, x, y, z, n, seed) { const r = rng(seed * 77), m = [M.book1(), M.book2(), M.book3(), M.linen(), M.dark()]; for (let i = 0; i < n; i++) { const w = .018 + r() * .022, h = .18 + r() * .1; b.box(w, h, .15 + r() * .05, m[r() * 5 | 0], x + w / 2, y + h / 2, z, .003); x += w + .002 } }
export function bedding(b, w, l, y, sheet, thr, accent) {
  b.cush(w, .22, l, sheet, 0, y + .11, 0, { r: .06, puff: .02 }); b.cush(w + .1, .1, l * .66, sheet, 0, y + .205, l * .16, { r: .045, puff: .15 }); b.cush(w + .12, .06, l * .26, thr, 0, y + .25, l * .28, { r: .028, puff: .2 });
  for (const s of [-1, 1]) { b.cush(.68, .16, .42, sheet, s * .39, y + .38, -l / 2 + .2, { rx: .85, r: .06, puff: .2 }); b.cush(.6, .15, .38, accent, s * .36, y + .38, -l / 2 + .42, { rx: .85, r: .06, puff: .2 }) }
}
