import * as T from 'three';
import { B, M, mk, books, bedding, VASE, smooth, rng, canvas, tex } from './kit.js';
const PI = Math.PI, two = [-1, 1], vs = (a, b = a) => VASE.map(([x, y]) => [x * a, y * b]);
const corners = f => { for (const x of two) for (const z of two) f(x, z) };
// 24 original designs, dimensions in metres.
export const P = {
  'halden-sofa': mk(b => {
    const f = M.ivory(); b.box(2.3, .2, .96, f, 0, .17, 0, .07); for (const s of two) b.box(.26, .5, .96, f, s * 1.05, .33, 0, .12); b.box(2.0, .56, .26, f, 0, .42, -.35, .12);
    for (const s of two) { b.cush(.92, .2, .72, f, s * .46, .36, .11); b.cush(.9, .42, .2, f, s * .455, .6, -.16, { ax: 2, rx: -.16 }) } b.box(2.1, .07, .8, M.dark(), 0, .035, 0, .01);
  }),
  'marlowe-sofa': mk(b => {
    const f = M.ochre(), w = M.walnut(); b.box(2.16, .07, .84, w, 0, .2, 0, .02); corners((x, z) => b.leg([x * .93, .18, z * .32], [x, 0, z * .37], .026, .013, w));
    for (const i of [-1, 0, 1]) { b.cush(.64, .17, .74, f, i * .645, .32, .04, { r: .05, puff: .06 }); b.cush(.64, .44, .17, f, i * .645, .6, -.31, { ax: 2, rx: -.2, r: .05, puff: .07 }); for (const u of [-.16, .16]) for (const v of [-.07, .08]) b.ball(.013, f, i * .645 + u, .6 + v, -.212 - v * .2) }
    for (const s of two) b.box(.1, .36, .8, f, s * 1.03, .41, 0, .045);
  }),
  'wren-loveseat': mk(b => {
    const f = M.charcoal(), w = M.ebony(); b.box(1.5, .24, .82, f, 0, .26, 0, .03);
    for (const s of two) { b.box(.13, .34, .82, f, s * .75, .4, 0, .03); b.cyl(.105, .105, .84, f, s * .785, .6, 0, { rx: PI / 2 }); b.disc(.1, .012, f, s * .785, .6, .422, { rx: PI / 2 }); for (const z of two) { b.cyl(.032, .022, .08, w, s * .72, .1, z * .34); b.ball(.032, w, s * .72, .032, z * .34) } }
    b.box(1.42, .56, .18, f, 0, .62, -.33, .08, { rx: -.1 }); for (const s of two) { b.cush(.68, .17, .68, f, s * .345, .45, .07); b.cush(.64, .4, .17, f, s * .34, .7, -.18, { ax: 2, rx: -.18 }) }
    b.cush(.4, .4, .14, M.linen(), -.46, .72, .02, { ax: 2, rx: -.3, ry: .3, puff: .25, r: .04 });
  }),
  'sora-daybed': mk(b => {
    const w = M.oak(), f = M.linen(); for (const z of two) b.box(2.05, .06, .05, w, 0, .27, z * .42, .008); for (let i = 0; i < 15; i++) b.box(.08, .025, .8, w, -.95 + i * .1357, .285, 0, .005);
    corners((x, z) => b.box(.055, .3, .055, w, x * .95, .15, z * .42, .008)); b.cush(1.92, .16, .84, f, 0, .375, 0, { r: .05, puff: .03 }); b.box(2.05, .05, .04, w, 0, .75, -.43, .01);
    for (let i = 0; i < 13; i++) b.cyl(.009, .009, .46, w, -.95 + i * .158, .51, -.43); b.cyl(.1, .1, .74, f, -.82, .55, 0, { rx: PI / 2 });
    b.cush(.5, .42, .15, M.sand(), .3, .63, -.29, { ax: 2, rx: -.22, r: .04, puff: .22 }); b.cush(.5, .42, .15, f, .74, .63, -.29, { ax: 2, rx: -.22, r: .04, puff: .22 });
  }),
  'ines-lounge-chair': mk(b => {
    const w = M.walnut(), l = M.leather();
    for (const s of two) { b.leg([s * .34, .57, .3], [s * .36, 0, .37], .02, .014, w); b.leg([s * .34, .6, -.2], [s * .36, 0, -.42], .022, .014, w); b.box(.055, .028, .66, w, s * .345, .585, .02, .013, { rx: .05 }); b.leg([s * .33, .33, .33], [s * .33, .24, -.36], .017, .017, w); b.leg([s * .31, .97, -.52], [s * .33, .45, -.32], .016, .016, w) }
    b.leg([-.33, .31, .3], [.33, .31, .3], .016, .016, w); b.leg([-.33, .24, -.34], [.33, .24, -.34], .016, .016, w); b.leg([-.31, .97, -.52], [.31, .97, -.52], .017, .017, w); b.leg([-.33, .45, -.32], [.33, .45, -.32], .014, .014, w);
    b.cush(.6, .12, .62, l, 0, .39, .02, { rx: .13, r: .045, puff: .06 }); b.cush(.6, .62, .12, l, 0, .69, -.34, { ax: 2, rx: -.36, r: .045, puff: .06 }); for (const x of [-.2, 0, .2]) b.leg([x, .97, -.52], [x, .45, -.32], .011, .011, w);
  }),
  'kumo-armchair': mk(b => { const f = M.ivory(); b.band(.34, .17, .44, PI * .84, PI * 2.16, f, 0, .42, 0, .08); b.disc(.37, .2, f, 0, .2, .02); b.cush(.54, .18, .6, f, 0, .38, .06, { r: .085 }); b.cyl(.27, .27, .1, M.dark(), 0, .05, 0) }),
  'tala-dining-chair': mk(b => {
    const w = M.ash(); b.disc(.225, .032, w, 0, .44, 0); b.disc(.195, .03, M.rush(), 0, .465, 0); for (const s of two) { b.leg([s * .17, .43, .16], [s * .204, 0, .195], .016, .012, w); b.leg([s * .2, .74, -.14], [s * .21, 0, -.24], .016, .012, w); b.leg([s * .19, .25, .18], [s * .205, .25, -.2], .009, .009, w) }
    b.band(.235, .024, .085, PI * 1.03, PI * 1.97, w, 0, .74, -.04, .01); b.leg([-.19, .2, .18], [.19, .2, .18], .009, .009, w);
  }),
  'ashby-dining-chair': mk(b => {
    const w = M.ebony(); b.box(.46, .045, .42, w, 0, .43, 0, .01); b.cush(.42, .05, .38, M.rush(), 0, .462, 0, { r: .02, puff: .1 });
    for (const s of two) { b.box(.036, .43, .036, w, s * .205, .215, .185, .006); b.leg([s * .19, .95, -.27], [s * .2, .43, -.19], .018, .02, w); b.leg([s * .2, .45, -.19], [s * .205, 0, -.235], .02, .015, w); b.box(.02, .03, .36, w, s * .203, .2, -.01, .005) }
    for (let i = 0; i < 3; i++) b.box(.37, .06, .018, w, 0, .62 + i * .13, -.222 - i * .02, .008, { rx: -.15 }); b.box(.38, .03, .02, w, 0, .27, .185, .005);
  }),
  'orsa-coffee-table': mk(b => { const s = M.travertine(); b.disc(.48, .055, s, 0, .35, 0, { s: .9 }); for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + .5; b.cyl(.105, .105, .322, s, Math.cos(a) * .26, .161, Math.sin(a) * .26, { s: .9 }) } }),
  'nori-low-table': mk(b => { const w = M.oak(); b.box(1.2, .032, .6, w, 0, .35, 0, .014); corners((x, z) => b.box(.05, .335, .05, w, x * .53, .167, z * .23, .02)); for (const z of two) b.box(1.02, .03, .022, w, 0, .13, z * .23, .005); for (let i = 0; i < 17; i++) b.box(.022, .014, .46, w, -.48 + i * .06, .15, 0, .004) }),
  'linden-dining-table': mk(b => { const w = M.walnut(); b.disc(.48, .034, w, 0, .735, 0).scale.x = 1.95; b.box(1.15, .06, .5, w, 0, .69, 0, .01); corners((x, z) => b.leg([x * .52, .7, z * .2], [x * .68, 0, z * .34], .034, .015, w)) }),
  'harrow-dining-table': mk(b => { const w = M.ebony(); b.box(2.1, .045, .95, w, 0, .735, 0, .01); for (const x of two) { b.box(.09, .62, .16, w, x * .72, .39, 0, .015); b.box(.1, .07, .78, w, x * .72, .035, 0, .02); b.box(.1, .06, .78, w, x * .72, .685, 0, .015) } b.box(1.5, .09, .045, w, 0, .3, 0, .01) }),
  'fenn-sideboard': mk(b => {
    const w = M.walnut(); b.box(1.7, .025, .45, w, 0, .74, 0, .005); b.box(1.7, .025, .45, w, 0, .24, 0, .005); for (const s of two) b.box(.025, .525, .45, w, s * .838, .49, 0, .005); b.box(1.65, .48, .39, w, 0, .49, -.02, .002);
    for (const i of two) { b.box(.535, .464, .02, w, i * .548, .49, .19, .003); b.disc(.022, .014, M.brass(), i * .35, .49, .205, { rx: PI / 2 }) }
    for (let k = 0; k < 3; k++) { b.box(.545, .149, .02, w, 0, .335 + k * .1555, .19, .003); b.disc(.015, .014, M.brass(), 0, .335 + k * .1555, .205, { rx: PI / 2 }) }
    corners((x, z) => b.leg([x * .7, .23, z * .15], [x * .76, 0, z * .19], .024, .012, w));
  }),
  'kiri-slatted-cabinet': mk(b => {
    const w = M.oak(); b.box(1.1, .03, .42, w, 0, .985, 0, .006); b.box(1.1, .03, .42, w, 0, .095, 0, .006); for (const s of two) b.box(.03, .9, .42, w, s * .535, .54, 0, .006); b.box(1.04, .86, .34, w, 0, .54, -.03, .002);
    for (const q of two) { for (let i = 0; i < 17; i++) b.box(.019, .84, .022, w, q * (.03 + i * .0298), .54, .185, .007); b.box(.014, .16, .016, M.black(), q * .016, .56, .205, .004) } b.box(1.0, .08, .34, M.dark(), 0, .04, 0, .004);
  }),
  'colby-bookcase': mk(b => {
    const w = M.ebony(); b.box(1.0, .04, .36, w, 0, 2.02, 0, .01); b.box(1.06, .03, .39, w, 0, 2.05, 0, .01); b.box(1.02, .1, .37, w, 0, .05, 0, .01); for (const s of two) b.box(.03, 1.95, .34, w, s * .48, 1.05, 0, .004); b.box(.95, 1.95, .012, w, 0, 1.05, -.16, .002);
    for (const y of [.5, .89, 1.27, 1.64]) b.box(.94, .028, .32, w, 0, y, 0, .003); for (const s of two) { b.box(.463, .37, .02, w, s * .235, .295, .16, .004); b.box(.35, .26, .012, w, s * .235, .295, .168, .004); b.ball(.012, M.brass(), s * .03, .31, .188) }
    books(b, -.42, .514, 0, 9, 1); b.lathe(VASE, M.ceramic(), .25, .514, 0); books(b, -.05, .904, 0, 10, 2); b.disc(.09, .06, M.clay(), -.3, .934, 0); books(b, -.42, 1.284, 0, 7, 3); b.lathe(vs(.7), M.clay(), .28, 1.284, 0); b.disc(.11, .03, M.ceramic(), -.2, 1.67, 0); books(b, .05, 1.654, 0, 8, 4);
  }),
  'arlo-open-shelf': mk(b => {
    const w = M.ash(), k = M.black(); corners((x, z) => b.box(.02, 1.7, .02, k, x * .6, .85, z * .16, .002)); for (const y of [.18, .62, 1.06, 1.5]) b.box(1.18, .034, .34, w, 0, y, 0, .015); for (const x of two) for (const y of [.15, 1.69]) b.box(.02, .02, .34, k, x * .6, y, 0, .002);
    b.lathe(VASE, M.ceramic(), -.36, .637, 0); books(b, .1, .637, 0, 8, 5); b.disc(.12, .07, M.clay(), .3, 1.112, 0); books(b, -.5, 1.077, 0, 6, 6); b.lathe(vs(.8, 1.1), M.dark(), -.3, 1.517, 0); b.box(.3, .2, .24, M.rush(), -.3, .3, 0, .03); books(b, .12, .197, 0, 9, 7);
  }),
  'mori-platform-bed': mk(b => { const w = M.oak(); b.box(1.96, .07, 2.22, w, 0, .2, .05, .02); b.box(1.7, .17, 1.9, M.dark(), 0, .085, 0, .01); b.box(2.1, .5, .035, w, 0, .48, -1.06, .015, { rx: -.08 }); for (let i = 0; i < 9; i++) b.box(.012, .44, .01, M.dark(), -.92 + i * .23, .48, -1.04, .002, { rx: -.08 }); bedding(b, 1.62, 1.95, .235, M.white(), M.linen(), M.sand()) }),
  'elden-upholstered-bed': mk(b => { const f = M.sand(); b.box(1.72, .26, 2.12, f, 0, .24, .02, .05); for (let i = 0; i < 9; i++) b.box(.2, 1.08, .13, f, -.8 + i * .2, .68, -1.08, .06); for (const s of two) b.cyl(.026, .018, .12, M.ebony(), s * .74, .06, .98); bedding(b, 1.6, 2.0, .36, M.white(), M.charcoal(), M.linen()) }),
  'palmer-bed': mk(b => {
    const w = M.walnut(); for (const s of two) { b.box(.035, .14, 2.08, w, s * .86, .28, 0, .01); b.leg([s * .8, .22, .95], [s * .86, 0, 1.02], .028, .014, w); b.leg([s * .84, .98, -1.1], [s * .86, 0, -1.03], .02, .018, w) }
    b.box(1.75, .14, .035, w, 0, .28, 1.03, .01); b.box(1.6, .04, 2.0, w, 0, .3, 0, .005); b.box(1.74, .05, .03, w, 0, .97, -1.1, .012); b.box(1.7, .04, .025, w, 0, .56, -1.07, .01); for (let i = 0; i < 19; i++) b.cyl(.009, .009, .4, w, -.78 + i * .0867, .765, -1.084, { rx: -.07 }); bedding(b, 1.62, 2.0, .32, M.white(), M.rust(), M.sand());
  }),
  'sol-nightstand': mk(b => { const w = M.ash(); b.disc(.235, .028, w, 0, .5, 0); b.cyl(.215, .215, .4, w, 0, .28, 0); for (let i = 0; i < 56; i++) { const a = i / 56 * 2 * PI; b.cyl(.0105, .0105, .395, w, Math.cos(a) * .215, .28, Math.sin(a) * .215, { n: 12 }) } b.cyl(.18, .18, .08, M.dark(), 0, .04, 0); b.disc(.225, .02, w, 0, .085, 0) }),
  'tomo-lantern': mk(b => {
    const w = M.oak(), p = []; for (let i = 0; i <= 120; i++) { const t = i / 120; p.push([.05 + .15 * Math.pow(Math.sin(PI * (.05 + .9 * t)), .55) + .0045 * Math.abs(Math.sin(t * PI * 17)), t * .82]) } b.lathe(p, M.paper(), 0, .42, 0); b.disc(.17, .025, w, 0, .0125, 0); b.disc(.07, .014, w, 0, 1.245, 0);
    for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + .4; b.leg([Math.cos(a) * .05, .46, Math.sin(a) * .05], [Math.cos(a) * .13, .02, Math.sin(a) * .13], .008, .009, w) }
  }),
  'vela-arc-lamp': mk(b => {
    const k = M.brass(), s = k.clone(), p = []; s.side = T.DoubleSide; b.disc(.17, .05, M.travertine(), -.55, .025, 0); b.tube([[-.55, .04, 0], [-.56, .7, 0], [-.5, 1.3, 0], [-.25, 1.73, 0], [.12, 1.86, 0], [.42, 1.74, 0], [.5, 1.58, 0]], .0105, k);
    for (let i = 0; i <= 30; i++) { const a = i / 30 * PI / 2; p.push([.005 + .165 * Math.sin(a), .15 * Math.cos(a)]) } b.lathe(p, s, .5, 1.44, 0); b.ball(.06, M.paper(), .5, 1.48, 0);
  }),
  'dune-table-lamp': mk(b => { b.lathe(smooth([[0, 0], [.075, 0], [.085, .01], [.12, .07], [.135, .14], [.125, .2], [.08, .26], [.035, .295], [.03, .32], [0, .32]]), M.ceramic(), 0, 0, 0); b.cyl(.008, .008, .12, M.brass(), 0, .36, 0); b.lathe([[.2, .35], [.135, .58]], M.shade(), 0, 0, 0) }),
  'pim-pendant': mk(b => {
    for (const [x, y, s, m] of [[-.42, 1.1, .9, M.ceramic()], [0, .86, 1.15, M.dark()], [.42, 1.22, .8, M.clay()]]) {
      const p = [], c = m.clone(); c.side = T.DoubleSide; for (let i = 0; i <= 40; i++) { const a = i / 40 * PI / 2; p.push([(.012 + .16 * Math.pow(Math.sin(a), .8)) * s, .17 * Math.cos(a) * s]) }
      b.lathe(p, c, x, y, 0); b.cyl(.016, .016, .05, M.brass(), x, y + .19 * s, 0); const t = 2.0, y0 = y + .2 * s; b.cyl(.003, .003, t - y0, M.black(), x, (t + y0) / 2, 0); b.ball(.045 * s, M.paper(), x, y + .03, 0);
    } b.box(1.1, .025, .06, M.black(), 0, 2.0, 0, .008);
  }),
};
for (const k in P) { const f = P[k]; P[k] = () => { const g = f(); g.name = k; return g } }
// Props used in room scenes.
export const X = {
  rug: mk((b, w, d, m) => b.box(w, .016, d, m, 0, .008, 0, .007)), vase: mk((b, m, s = 1) => b.lathe(vs(s), m, 0, 0, 0)),
  branch: mk((b, seed = 2, s = 1) => {
    const r = rng(seed); b.lathe(vs(1.5 * s), M.ceramic(), 0, 0, 0);
    for (let i = 0; i < 6; i++) {
      const a = r() * 6.3, L = (.5 + r() * .45) * s, sp = .28 * s, e = [Math.cos(a) * sp * (.5 + r()), .35 * s + L, Math.sin(a) * sp * (.5 + r())], mid = [e[0] * .35, .35 * s + L * .5, e[2] * .35]; b.tube([[0, .3 * s, 0], mid, e], .0035 * s, M.ebony());
      for (let k = 0; k < 26; k++) { const t = .3 + r() * .7, g = new T.SphereGeometry(.026 * s, 12, 8); g.scale(1, .16, .55); b.add(g, M.leaf(), ...[0, 1, 2].map(q => mid[q] * (1 - t) + e[q] * t + (r() - .5) * .09 * s), r() * 3, r() * 6, r() * 3) }
    }
  }),
  art: mk((b, w, h, v) => {
    b.box(w, h, .025, [M.ebony(), M.oak(), M.walnut()][v % 3], 0, 0, 0, .003); const r = rng(v * 31 + 5), cs = [['#b98b5e', '#37322d', '#d4bf9f'], ['#8a9078', '#c9b48f', '#3d3a35'], ['#a5532f', '#d9a24b', '#3b2f29'], ['#cdbca2', '#a08d74', '#5b5147']][v % 4];
    const c = canvas(1024, (x, n) => {
      x.fillStyle = '#ece3d4'; x.fillRect(0, 0, n, n);
      if (v % 2) { x.lineWidth = 15; for (let i = 0; i < 11; i++) { x.strokeStyle = cs[i % 3]; x.beginPath(); x.arc(512, 640, 60 + i * 32, PI, 0); x.stroke() } x.fillStyle = cs[0]; x.fillRect(120, 640, 784, 12) }
      else { x.globalAlpha = .94; for (let i = 0; i < 3; i++) { x.fillStyle = cs[i]; x.beginPath(); x.ellipse([400, 640, 500][i], [380, 520, 720][i], [210, 170, 290][i], [250, 210, 110][i], r(), 0, 7); x.fill() } }
    });
    const m = new T.Mesh(new T.PlaneGeometry(w - .05, h - .05), new T.MeshPhysicalMaterial({ map: tex(c), roughness: .9 })); m.position.z = .0135; b.g.add(m);
  }),
  stack: mk(b => { b.box(.26, .03, .19, M.book2(), 0, .015, 0, .004); b.box(.24, .025, .17, M.book1(), .01, .043, 0, .004, { ry: .15 }); b.lathe(vs(.5, .35), M.clay(), .01, .056, 0) }),
  bowl: mk((b, m) => b.lathe(smooth([[0, 0], [.06, 0], [.12, .04], [.15, .085], [.145, .085], [.11, .045], [.05, .012], [0, .012]]), m, 0, 0, 0)),
  plate: mk((b, m) => { b.disc(.135, .012, m, 0, .006, 0); b.disc(.085, .012, m, 0, .018, 0) }),
};
