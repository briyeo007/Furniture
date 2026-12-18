import * as T from 'three';
import { B, M, wall } from './kit.js';
import { P, X } from './models.js';
const PI = Math.PI;
// Shell: back wall, left wall with a mullioned window, plank floor.
function shell(S, { w = 7, d = 5.5, h = 2.9, col = '#e4dacb', side = col, floor = 'floor', win = [-.4, 1.5, 2.0, 2.0], panel = false, mull = 3 } = {}) {
  const b = new B(), W = wall(col), L = wall(side), x0 = -w / 2, z0 = -d / 2;
  b.box(w + .4, h, .1, W, 0, h / 2, z0 - .05, .001);
  const [wz, wy, ww, wh] = win, zf = 4.5; // window centre z/y, width, height
  const a = wz - ww / 2, c = wz + ww / 2, lo = wy - wh / 2, hi = wy + wh / 2;
  b.box(.14, h, a - z0, L, x0 - .07, h / 2, (a + z0) / 2, .001); b.box(.14, h, zf - c, L, x0 - .07, h / 2, (zf + c) / 2, .001);
  b.box(.14, lo, ww, L, x0 - .07, lo / 2, wz, .001); b.box(.14, h - hi, ww, L, x0 - .07, (h + hi) / 2, wz, .001);
  const F = M.ebony(); for (let i = 0; i <= mull; i++) b.box(.04, wh, .035, F, x0 - .05, wy, a + ww * i / mull, .002); for (const y of [lo, wy + wh * .12, hi]) b.box(.04, .035, ww, F, x0 - .05, y, wz, .002);
  b.box(w + 1, .1, 9, wall('#f1ebe1'), 0, h + .05, z0 + 4.5 - .2, .001); // ceiling
  b.box(w + 2, .05, 12, wall('#2a1c12'), 0, -.05, 0, .001); const fl = M[floor](), pw = .16; let k = 0; for (let x = x0; x < w / 2 + .2; x += pw, k++) for (let z = z0 - (k * .77 % 1.8); z < 5; z += 1.8) b.box(pw - .003, .02, 1.797, fl, x + pw / 2, -.01, z + .9, .0015);
  b.box(w, .1, .016, W, 0, .05, z0 + .008, .003);
  if (panel) { const p = (x, y, pw2, ph) => { for (const s of [-1, 1]) { b.box(pw2, .022, .018, W, x, y + s * ph / 2, z0 + .008, .005); b.box(.022, ph, .018, W, x + s * pw2 / 2, y, z0 + .008, .005) } }; for (let i = -3; i <= 3; i++) { p(i * 1.3, 1.85, 1.08, 1.5); p(i * 1.3, .56, 1.08, .62) } b.box(w, .035, .03, W, 0, .95, z0 + .012, .008) }
  S.add(b.g); return Object.assign(b, { x0, z0 });
}
const day = { key: [-1, .62, .42], size: .16, pow: 95, fill: 1.25 }, soft = { key: [-1, .5, .35], size: .5, pow: 10, fill: 1.35 }, dusk = { key: [-1, .36, .4], size: .17, pow: 75, fill: .55, kc: [1, .72, .42], fc: [1, .9, .8] };
const put = (b, o, x, z, ry, y, s) => b.put(o, x, z, ry, y, s);
export const ROOMS = {
  'hero'(S) {
    const b = shell(S, { w: 9, d: 5, col: '#b9a68e', side: '#a8937a', floor: 'darkfloor', win: [.2, 1.45, 2.6, 2.3] });
    put(b, X.rug(4.6, 2.7, M.linen()), .2, -.3, 0); put(b, P['marlowe-sofa'](), -.95, -1.35, 0); put(b, P['marlowe-sofa'](), 1.85, -.75, -PI / 2 * .9, 0, .9); put(b, P['orsa-coffee-table'](), .1, -.1); put(b, X.stack(), .02, -.18, .3, .378); put(b, X.vase(M.dark(), .9), .25, .03, 0, .378);
    put(b, P['vela-arc-lamp'](), -2.45, -1.85, .15); put(b, X.art(1.0, 1.0, 3), 2.55, b.z0 + .02, 0, 1.75); put(b, P['ines-lounge-chair'](), -2.6, .35, 1.15); put(b, X.branch(5, 1.5), 3.55, -1.9);
    return { cam: [.2, 1.32, 5.1], look: [.2, 1.02, -1], fov: 31, env: dusk, exp: 1.25 };
  },
  'living-japandi'(S) {
    const b = shell(S, { col: '#e9e2d5' }); put(b, X.rug(3, 2, M.linen()), 0, -.5); put(b, P['sora-daybed'](), -.2, -1.75); put(b, P['nori-low-table'](), -.1, -.45); put(b, X.bowl(M.dark()), -.35, -.45, 0, .367); put(b, X.vase(M.ceramic(), .8), .2, -.5, 0, .367);
    put(b, P['tomo-lantern'](), 1.35, -2.05); put(b, P['kiri-slatted-cabinet'](), 2.4, -2.45); put(b, X.branch(3, 1), 2.4, -2.42, 0, 1.0); put(b, X.art(.7, .95, 1), -.2, b.z0 + .02, 0, 1.62); put(b, P['kumo-armchair'](), 1.75, -.35, -1.1);
    return { cam: [.5, 1.3, 4.6], look: [.45, .98, -1.5], fov: 30, env: day, exp: 1 };
  },
  'living-midcentury'(S) {
    const b = shell(S, { col: '#d8c3a5', floor: 'floor' }); put(b, X.rug(2.9, 2, M.rust()), -.1, -.2); put(b, P['fenn-sideboard'](), -.2, -2.45); put(b, X.branch(8, .95), -.75, -2.45, 0, .753); put(b, P['dune-table-lamp'](), .42, -2.45, 0, .753); put(b, X.stack(), -.2, -2.4, .2, .753);
    put(b, X.art(1.0, .8, 2), -.2, b.z0 + .02, 0, 1.7); put(b, P['ines-lounge-chair'](), 1.5, -.95, -.65); put(b, P['ines-lounge-chair'](), -1.75, -.75, .75); put(b, P['orsa-coffee-table'](), 0, -.25, 0, 0, .8); put(b, X.bowl(M.clay()), .03, -.25, 0, .302); put(b, P['vela-arc-lamp'](), 2.35, -2.1, PI);
    return { cam: [.1, 1.25, 4.4], look: [.05, .95, -1.5], fov: 30, env: day, exp: 1 };
  },
  'living-traditional'(S) {
    const b = shell(S, { col: '#8d8b7c', side: '#8d8b7c', panel: true, floor: 'darkfloor' }); put(b, X.rug(3.1, 2.1, M.linen()), 0, -.4); put(b, P['wren-loveseat'](), -.3, -1.75); put(b, P['nori-low-table'](), -.25, -.45, 0, 0, .95); put(b, X.stack(), -.5, -.45, .2, .35); put(b, X.branch(4, .7), .05, -.5, 0, .35);
    put(b, P['colby-bookcase'](), 1.85, -2.5); put(b, P['sol-nightstand'](), -1.55, -1.95); put(b, P['dune-table-lamp'](), -1.55, -1.95, 0, .515); put(b, X.art(.8, 1.05, 0), -.3, b.z0 + .03, 0, 1.75); put(b, P['kumo-armchair'](), 1.65, -.6, -1.0);
    return { cam: [.25, 1.3, 4.5], look: [.2, 1.02, -1.5], fov: 30, env: day, exp: 1.15 };
  },
  'living-soft'(S) {
    const b = shell(S, { col: '#eee8de', win: [-.2, 1.55, 2.4, 2.2] }); put(b, X.rug(3.4, 2.3, M.ivory()), .1, -.5); put(b, P['halden-sofa'](), -.1, -1.7); put(b, P['orsa-coffee-table'](), -.05, -.4); put(b, X.vase(M.clay(), .9), .1, -.45, 0, .378); put(b, X.bowl(M.ceramic()), -.2, -.3, 0, .378);
    put(b, P['arlo-open-shelf'](), 2.25, -2.45); put(b, P['kumo-armchair'](), 1.7, -.4, -1.1); put(b, X.art(1.1, 1.1, 3), -.5, b.z0 + .02, 0, 1.72); put(b, X.branch(6, 1.3), -1.75, -2.2);
    return { cam: [.3, 1.3, 4.5], look: [.25, .98, -1.5], fov: 30, env: day, exp: .95 };
  },
  'bedroom-japandi'(S) {
    const b = shell(S, { col: '#ddd2c1' }); put(b, X.rug(3.2, 2.2, M.linen()), 0, -.5); put(b, P['mori-platform-bed'](), 0, -1.6); put(b, P['sol-nightstand'](), -1.45, -2.35); put(b, P['sol-nightstand'](), 1.45, -2.35); put(b, X.branch(7, .7), 1.45, -2.35, 0, .514); put(b, P['tomo-lantern'](), -2.15, -2.15, 0, 0, .95); put(b, X.art(.95, .65, 1), 0, b.z0 + .02, 0, 1.6); put(b, X.stack(), -1.45, -2.3, 0, .514);
    return { cam: [.9, 1.45, 4.3], look: [.1, .75, -1.6], fov: 30, env: day, exp: 1 };
  },
  'bedroom-traditional'(S) {
    const b = shell(S, { col: '#b7a996', side: '#b7a996', panel: true, floor: 'darkfloor' }); put(b, X.rug(3.4, 2.2, M.ivory()), 0, -.3); put(b, P['elden-upholstered-bed'](), 0, -1.5); for (const s of [-1, 1]) { put(b, P['sol-nightstand'](), s * 1.3, -2.35); put(b, P['dune-table-lamp'](), s * 1.3, -2.35, 0, .514) }
    put(b, X.art(.6, .8, 0), -1.3, b.z0 + .03, 0, 1.75); put(b, X.art(.6, .8, 3), 1.3, b.z0 + .03, 0, 1.75); 
    return { cam: [-1.1, 1.6, 4.5], look: [-.05, .85, -1.6], fov: 30, env: soft, exp: 1.05 };
  },
  'bedroom-midcentury'(S) {
    const b = shell(S, { col: '#c9b394' }); put(b, X.rug(3.2, 2.1, M.olive()), 0, -.3); put(b, P['palmer-bed'](), 0, -1.5); put(b, P['sol-nightstand'](), -1.35, -2.3); put(b, P['dune-table-lamp'](), -1.35, -2.3, 0, .514); put(b, P['ines-lounge-chair'](), 2.05, -1.2, -.7); put(b, X.art(1.2, .7, 2), 0, b.z0 + .02, 0, 1.65); put(b, X.branch(9, 1.35), 1.75, -2.35);
    return { cam: [.7, 1.45, 4.3], look: [.2, .8, -1.5], fov: 30, env: day, exp: 1 };
  },
  'dining-traditional'(S) {
    const b = shell(S, { w: 9, col: '#d9d0c1', side: '#d9d0c1', panel: true, win: [.2, 1.5, 2.6, 2.2] }); put(b, X.rug(3.2, 2.4, M.linen()), 0, -.7); put(b, P['harrow-dining-table'](), 0, -.7); for (const x of [-.62, 0, .62]) { put(b, P['ashby-dining-chair'](), x, -1.35); put(b, P['ashby-dining-chair'](), x, -.02, PI); for (const z of [-1, 1]) put(b, X.plate(M.ceramic()), x, -.7 + z * .3, 0, .758) }
    put(b, X.branch(12, .85), 0, -.7, 0, .758); put(b, P['colby-bookcase'](), 2.4, -2.5); put(b, X.art(1.1, .85, 0), -.2, b.z0 + .03, 0, 1.85);
    return { cam: [-1.5, 1.5, 4.2], look: [.15, .88, -.9], fov: 32, env: day, exp: 1.05 };
  },
  'dining-japandi'(S) {
    const b = shell(S, { col: '#e6ddcd' }); put(b, P['linden-dining-table'](), 0, -.8, 0, 0, 1); for (const x of [-.42, .42]) { put(b, P['tala-dining-chair'](), x, -1.45); put(b, P['tala-dining-chair'](), x, -.12, PI) } put(b, P['tala-dining-chair'](), 1.2, -.8, -PI / 2); put(b, P['tala-dining-chair'](), -1.2, -.8, PI / 2);
    put(b, P['pim-pendant'](), 0, -.8, 0, .85, 1); put(b, X.bowl(M.dark()), -.2, -.8, 0, .752); put(b, X.vase(M.clay(), .9), .22, -.85, 0, .752); put(b, P['kiri-slatted-cabinet'](), 2.2, -2.5); put(b, X.branch(3, .9), 2.2, -2.5, 0, 1.0);
    return { cam: [.4, 1.35, 4.4], look: [.35, 1.12, -1], fov: 31, env: day, exp: 1 };
  },
  'reading-corner'(S) {
    const b = shell(S, { w: 5.2, col: '#c2ab8c', floor: 'floor', win: [-1, 1.55, 2, 2.1] }); put(b, X.rug(2, 1.6, M.ivory()), -.3, -1.4); put(b, P['kumo-armchair'](), -.35, -1.65, .35); put(b, P['arlo-open-shelf'](), 1.15, -2.5); put(b, P['tomo-lantern'](), -1.35, -2.25); put(b, P['sol-nightstand'](), .42, -1.35, 0, 0, .85); put(b, X.stack(), .42, -1.35, .3, .438);
    return { cam: [.35, 1.2, 2.8], look: [.1, .88, -2], fov: 33, env: day, exp: 1 };
  },
  'entry'(S) {
    const b = shell(S, { w: 5.2, col: '#dcd1bf', win: [-.9, 1.55, 1.9, 2.1] }); put(b, P['fenn-sideboard'](), 0, -2.45); put(b, X.art(.8, 1.05, 1), .25, b.z0 + .02, 0, 1.55); put(b, P['dune-table-lamp'](), -.6, -2.45, 0, .753); put(b, X.branch(5, .8), .62, -2.45, 0, .753); put(b, X.bowl(M.clay()), .05, -2.4, 0, .753); put(b, P['ashby-dining-chair'](), 1.45, -2.35, -.25); put(b, X.rug(2.4, .85, M.rust()), .1, -1.5);
    return { cam: [0, 1.25, 2.6], look: [.1, 1.02, -2.5], fov: 32, env: day, exp: 1 };
  },
  'empty'(S) {
    const b = shell(S, { w: 7, col: '#ddd2c1', win: [-.5, 1.5, 2.4, 2.1] }); put(b, P['ashby-dining-chair'](), .75, -1.5, -.5); put(b, P['pim-pendant'](), -.9, -1.6, 0, .85);
    return { cam: [.1, 1.3, 4.2], look: [0, 1.05, -1.5], fov: 31, env: day, exp: 1 };
  },
  'materials'(S) { // Flat-lay of swatches for the design-service pages
    const b = new B(); b.box(4, .04, 3, wall('#e6ddcf'), 0, -.02, 0, .001); let i = 0;
    for (const [m, x, z, w, d, r] of [['ivory', -.52, -.22, .34, .3, .08], ['sand', -.2, -.3, .3, .26, -.06], ['rust', -.42, .1, .28, .24, -.12], ['charcoal', -.12, .04, .32, .28, .1], ['olive', .14, -.24, .24, .24, .14], ['ochre', .16, .16, .28, .22, -.08]]) b.box(w, .014, d, M[m](), x, .008 + (i++ % 3) * .013, z, .006, { ry: r, s: 3.4 });
    for (const [m, x, z, r] of [['oak', .44, -.26, .03], ['walnut', .56, -.24, .03], ['ash', .68, -.22, .03], ['ebony', .8, -.2, .03]]) b.box(.095, .018, .34, M[m](), x, .01, z, .003, { ry: r, s: 2 });
    b.box(.24, .02, .24, M.travertine(), .52, .011, .18, .004, { ry: -.1, s: 2.4 }); b.disc(.055, .03, M.brass(), .76, .016, .12); b.disc(.04, .05, M.dark(), .8, .026, .26); put(b, X.vase(M.clay(), .55), -.78, .2); put(b, X.branch(3, .33), -.82, -.2); S.add(b.g);
    return { cam: [.02, 1.95, .95], look: [.02, 0, -.0], fov: 31, env: { key: [-1, .7, -.3], size: .3, pow: 26, fill: .7 }, exp: .95 };
  },
  'studio'(S) { // Designer's table, used on About / Contact
    const b = shell(S, { w: 7.4, col: '#d3c7b5', win: [-.6, 1.55, 2.4, 2.1] }); put(b, P['harrow-dining-table'](), 0, -1.55, 0, 0, .95); put(b, P['tala-dining-chair'](), .2, -.8, PI + .35); put(b, P['dune-table-lamp'](), -.72, -1.7, 0, .72); put(b, X.stack(), .62, -1.6, .3, .72); put(b, X.branch(5, .75), .85, -1.75, 0, .72);
    let i = 0; for (const m of ['rust', 'ivory', 'ochre', 'olive', 'charcoal']) b.box(.16, .01, .16, M[m](), -.36 + i * .12, .727 + i * .004, -1.42 + (i % 2) * .05, .004, { ry: i++ * .3 });
    b.box(.5, .002, .36, wall('#f7f3ea'), .18, .722, -1.35, .0008, { ry: -.1 }); put(b, X.art(.6, .8, 1), -.55, b.z0 + .02, 0, 1.65); put(b, X.art(.6, .8, 2), .15, b.z0 + .02, 0, 1.65); put(b, P['arlo-open-shelf'](), 1.75, -2.5);
    return { cam: [-.3, 1.5, 2.6], look: [.2, .95, -2], fov: 34, env: day, exp: 1 };
  },
};
