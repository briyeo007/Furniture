import * as T from 'three';
import { WebGLPathTracer, PhysicalCamera, DenoiseMaterial } from 'three-gpu-pathtracer';
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import { P } from './models.js'; import { ROOMS } from './rooms.js';
const R = new T.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); document.body.append(R.domElement); R.toneMapping = T.ACESFilmicToneMapping;
window.gpu = (() => { const g = R.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return g.getParameter(e.UNMASKED_RENDERER_WEBGL) })();
window.P = Object.keys(P); window.ROOMS = Object.keys(ROOMS);
const pt = new WebGLPathTracer(R); pt.tiles.set(2, 2); pt.bounces = 7; pt.filterGlossyFactor = .6; pt.renderToCanvas = false; pt.dynamicLowRes = false; pt.renderDelay = 0; pt.fadeDuration = 0; pt.minSamples = 1; pt.rasterizeScene = false;
function env(o) {
  const w = 512, h = 256, d = new Float32Array(w * h * 4), dir = new T.Vector3(...o.key).normalize(), K = o.kc ?? [1, .93, .84], F = o.fc ?? [1, .98, .95];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    // inverse of three's equirectUv(): u = atan(z,x)/2pi+.5, v = asin(y)/pi+.5
    const lat = ((y + .5) / h - .5) * Math.PI, lon = ((x + .5) / w - .5) * 2 * Math.PI, v = new T.Vector3(Math.cos(lon) * Math.cos(lat), Math.sin(lat), Math.sin(lon) * Math.cos(lat));
    const k = T.MathUtils.smoothstep(v.dot(dir), Math.cos(o.size * 1.25), Math.cos(o.size)), a = o.fill * (.75 + .35 * v.y), i = (y * w + x) * 4; for (let q = 0; q < 3; q++) d[i + q] = a * F[q] + k * o.pow * K[q]; d[i + 3] = 1;
  }
  const t = new T.DataTexture(d, w, h, T.RGBAFormat, T.FloatType); t.mapping = T.EquirectangularReflectionMapping; t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t;
}
function cyc(col) {
  const n = 24, pts = [[14, 0]]; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; pts.push([-3 - 2 * Math.sin(a), 2 - 2 * Math.cos(a)]) } pts.push([-5, 14]);
  const v = [], ix = []; pts.forEach(([z, y]) => v.push(-20, y, z, 20, y, z)); for (let i = 0; i < pts.length - 1; i++) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(v.length / 3 * 2), 2)); g.setIndex(ix); g.computeVertexNormals();
  return new T.Mesh(g, new T.MeshPhysicalMaterial({ color: col, roughness: 1, side: T.DoubleSide }));
}
window.shot = async o => {
  const S = new T.Scene(), asp = o.w / o.h; let cam;
  if (o.product) {
    const g = P[o.product](); S.add(g); g.updateMatrixWorld(true); const b = new T.Box3().setFromObject(g), c = b.getCenter(new T.Vector3()), z = b.getSize(new T.Vector3()); S.add(cyc(o.bg ?? '#d9cfc0'));
    const az = o.az ?? .62, el = o.el ?? .2, fov = o.fov ?? 22, dir = new T.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)); cam = new PhysicalCamera(fov, asp, .05, 100);
    if (o.at) { const t = new T.Vector3(b.min.x + z.x * o.at[0], b.min.y + z.y * o.at[1], b.min.z + z.z * o.at[2]); cam.position.copy(t).addScaledVector(dir, o.zoom); cam.lookAt(t) }
    else {
      let D = 6; const tgt = c.clone();
      for (let it = 0; it < 40; it++) {
        cam.position.copy(tgt).addScaledVector(dir, D); cam.lookAt(tgt); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
        for (let i = 0; i < 8; i++) { const p = new T.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(cam); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y) }
        const up = new T.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), rt = new T.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), hh = Math.tan(fov * Math.PI / 360) * D;
        tgt.addScaledVector(up, (y0 + y1) / 2 * hh * .7).addScaledVector(rt, (x0 + x1) / 2 * hh * asp * .7); D *= 1 + (Math.max((x1 - x0) / 2, (y1 - y0) / 2) / (o.fit ?? .78) - 1) * .7;
      }
    }
    S.environment = env({ key: [-.75, .95, .75], size: .5, pow: 5.6, fill: .4 }); R.toneMappingExposure = o.exp ?? 1;
  } else { const r = ROOMS[o.room](S); cam = new PhysicalCamera(r.fov, asp, .05, 100); cam.position.set(...r.cam); cam.lookAt(...r.look); S.environment = env(r.env); R.toneMappingExposure = r.exp }
  S.background = S.environment; cam.fStop = 1e6; cam.bokehSize = 0; R.setPixelRatio(1); R.setSize(o.w, o.h); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); S.updateMatrixWorld(true); pt.setScene(S, cam); pt.reset(); const t0 = performance.now();
  const gl = R.getContext(), px = new Uint8Array(4); let n = 0; while (pt.samples < o.spp) { pt.renderSample(); if (++n % 8 === 0) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); await new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0) }); if (performance.now() - t0 > (o.max ?? 600000)) break }
  const q = new FullScreenQuad(new DenoiseMaterial({ map: pt.target.texture, sigma: 3, kSigma: 1.5, threshold: .045, blending: T.NoBlending, transparent: false }));
  R.setRenderTarget(null); q.render(R); return { ms: performance.now() - t0, spp: pt.samples, png: R.domElement.toDataURL('image/png') };
};
window.meta = () => {
  const dims = {}, spots = {}; for (const k in P) { const g = P[k](); g.updateMatrixWorld(true); dims[k] = new T.Box3().setFromObject(g, true).getSize(new T.Vector3()).toArray().map(v => Math.round(v * 100)) }
  for (const k in ROOMS) { const S = new T.Scene(), r = ROOMS[k](S), c = new T.PerspectiveCamera(r.fov, k === 'hero' ? 2 : 1.5, .05, 100); c.position.set(...r.cam); c.lookAt(...r.look); c.updateMatrixWorld(); S.updateMatrixWorld(true); spots[k] = {};
    S.traverse(o => { if (P[o.name]) { const p = new T.Box3().setFromObject(o).getCenter(new T.Vector3()).project(c); if (Math.abs(p.x) < .92 && Math.abs(p.y) < .92 && !spots[k][o.name]) spots[k][o.name] = [Math.round((p.x + 1) * 50), Math.round((1 - p.y) * 50)] } }) }
  return { dims, spots };
};
window.ready = 1;
