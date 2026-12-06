/**
 * Cabins: the eight A-frame cabins of The Wild Oasis, staggered along a path.
 * The cabin under the pointer lifts off its plot and its outline goes bright;
 * its neighbours rise a little after it, staggered outwards. The read-out names
 * the cabin by number. The slider is the stagger, in ms.
 *
 * Discrete items: tweens, a stagger by distance, and a hit test on each
 * cabin's resting screen x, so a lifting cabin cannot flip the choice.
 */
const {
  Cam, clamp, fillet, fit, hull, open, poly, proj, rrect,
  tdone, tset, tval, tween, disposer, mk, pointer, register,
} = HL;

const N = 8, G = 27, D = 30, LIFT = 15, NEAR = 5;
// widths and heights are uneven on purpose: the row is a place, not a grid
const WID = [20, 23, 19, 24, 21, 22, 19, 23];
const HGT = [27, 31, 25, 33, 28, 30, 26, 32];
const OFF = [0, 9, 3, 13, 5, 11, 2, 8];
const REST_MARK = 3;

const cx = (i) => i * G;
const cy = (i) => OFF[i] - D / 2 + 4;

/** The gable as a rounded triangle in the cabin's own (x, z) plane. */
function gable(i) {
  const w = WID[i] / 2, h = HGT[i], x = cx(i);
  return fillet([[x - w, 0], [x + w, 0], [x, h]], [1.4, 1.4, 2.6], 4);
}

/** The cabin's paths at a lift: silhouette, the near gable's inner edge, the door. */
function pose(P, i, shape, lift) {
  const y0 = cy(i), y1 = y0 + D;
  const at = (y) => shape.map(([x, z]) => P(x, y, z + lift));
  const back = at(y0), near = at(y1);
  // fillet gives five points a corner: 5-9 the right foot, 10-14 the apex.
  // The near gable's right edge, where it meets the lit roof, is the one crease.
  const crease = open(near.slice(9, 13));
  const x = cx(i), dw = 3.4, dh = 10;
  const door = rrect(x - dw, 0.0, x + dw, dh, 1.6, 3).map((q) => P(q.u, y1, q.v + lift));
  return {
    sil: poly(hull(back.concat(near))),
    crease,
    door: poly(door),
  };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 1.5);
  const ext = [];
  for (let i = 0; i < N; i++) {
    ext.push([cx(i) - WID[i] / 2, cy(i), 0], [cx(i) + WID[i] / 2, cy(i) + D, 0], [cx(i), cy(i), HGT[i] + LIFT]);
  }
  fit(C, ext, 200, 170);
  const P = proj(C);

  const g = mk("g", {}, svg);

  // the path past the doors, a dashed guide on the ground, painted first
  const walk = [];
  for (let i = -1; i <= N; i++) {
    const j = clamp(i, 0, N - 1);
    walk.push(P(cx(i < 0 ? 0 : i >= N ? N - 1 : i) + (i < 0 ? -G : i >= N ? G : 0), cy(j) + D + 7, 0));
  }
  mk("path", { d: open(walk), class: "nf dash" }, g);

  // cabins painted far to near: ascending x + y
  const order = [...Array(N).keys()].sort((a, b) => cx(a) + cy(a) - (cx(b) + cy(b)));
  const cabins = new Array(N);
  for (const i of order) {
    const grp = mk("g", {}, g);
    const sil = mk("path", { class: "sil" }, grp);
    const cr = mk("path", { class: "nf lo" }, grp);
    const door = mk("path", { class: "nf " + (i === REST_MARK ? "hi" : "lo") }, grp);
    cabins[i] = { shape: gable(i), sil, cr, door, z: tween(0), last: NaN };
  }

  function draw(i, lift) {
    const c = cabins[i];
    if (lift === c.last) return;
    c.last = lift;
    const q = pose(P, i, c.shape, lift);
    c.sil.setAttribute("d", q.sil);
    c.cr.setAttribute("d", q.crease);
    c.door.setAttribute("d", q.door);
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    cabins.forEach((c, i) => { draw(i, tval(c.z, now)); if (!tdone(c.z, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  // hit test on the RESTING pose: the cabin whose resting centre is nearest in screen x
  const restX = cabins.map((_, i) => P(cx(i), cy(i) + D / 2, HGT[i] / 2)[0]);
  const restY = cabins.map((_, i) => P(cx(i), cy(i) + D / 2, HGT[i] / 2)[1]);
  function hit([x, y]) {
    let best = -1, bd = Infinity;
    restX.forEach((rx, i) => { const d = Math.abs(rx - x); if (d < bd) { bd = d; best = i; } });
    if (bd > G || Math.abs(restY[best] - y) > 60) return -1;
    return best;
  }

  let act = -1;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    cabins.forEach((c, i) => {
      const dist = Math.abs(i - from);
      const to = a < 0 ? 0 : i === a ? LIFT : dist === 1 ? NEAR : 0;
      tset(c.z, to, now, dist * stag);
      c.sil.classList.toggle("hi", i === a);
      c.door.classList.toggle("hi", a < 0 ? i === REST_MARK : i === a);
      c.door.classList.toggle("lo", !(a < 0 ? i === REST_MARK : i === a));
    });
    read.textContent = a < 0 ? "rest" : String(a + 1).padStart(3, "0");
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  read.textContent = "rest";

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "cabins",
  means: "Eight cabins along a path: the one under the pointer lifts off its plot, and its neighbours follow.",
  rules: [1, 2, 5, 9],
  range: [0, 45, 90],
  tour: [[120, 190], [215, 150], [300, 110], null],
  mount,
});
