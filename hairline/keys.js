/**
 * Keys: the front desk's key board, eight tags on eight pegs, every key home.
 * The key under the pointer lifts on its peg and swings out toward you; its
 * neighbours sway after it, less, staggered outwards. Each tag carries its
 * cabin number as a punch in a 4 × 2 grid, and the read-out names it.
 * The slider is how far the chosen key swings, in degrees.
 *
 * Discrete items: tweens, a stagger by distance, identity by geometry, and a
 * hit test on each peg's resting screen x, so a swinging tag cannot flip it.
 */
const {
  Cam, clamp, fit, poly, proj, rad, rrect, circ, seg,
  tdone, tset, tval, tween, disposer, mk, place, pointer, register,
} = HL;

const N = 8, G = 22, TW = 13, T = 3, HK = 7, PZ = 60, BH = 74, STEP = 45;
const TH = [20, 23, 19, 24, 21, 22, 19, 23];       // tag lengths, uneven on purpose
const REST = [3, -2, 5, 0, -4, 2, -1, 4];           // a board where keys hang a little askew
const LIFT = 9, REST_MARK = 0;
const BX0 = -16, BX1 = (N - 1) * G + 16;

/** A point on key i: (u, v) in the tag's own plane, swung th degrees about its peg and lifted. */
function keyPoint(P, i, u, v, th, lift, back = 0) {
  const x = i * G, s = Math.sin(rad(th)), c = Math.cos(rad(th));
  const dv = v - PZ;                                 // below the peg is negative
  return P(x + u, HK - 1 - back - dv * s, PZ + dv * c + lift);
}

function keyPaths(P, i, th, lift) {
  const tag = rrect(-TW / 2, PZ - 5 - TH[i], TW / 2, PZ - 5, 2.6, 4);
  const ring = circ(3.6, 14).map((q) => ({ u: q.u, v: PZ + q.v }));
  const at = (ring_, back) => ring_.map((q) => keyPoint(P, i, q.u, q.v, th, lift, back));
  const punch = [];
  for (let k = 0; k < 8; k++) {
    punch.push(keyPoint(P, i, ((k % 4) - 1.5) * 2.6, PZ - 11 - Math.floor(k / 4) * 2.6, th, lift));
  }
  return {
    back: poly(at(tag, 1.2)),
    face: poly(at(tag, 0)),
    ring: poly(at(ring, 0)),
    punch,
  };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let swing = value;

  const C = Cam(45, 0.5, 1.72);
  fit(C, [[BX0, -T, 0], [BX1, -T, BH], [BX1, HK + 16, 0], [BX0, HK, BH]], 200, 160);
  const P = proj(C);
  const g = mk("g", {}, svg);

  // the board: a thick plate standing on the wall, its back edge first
  const plate = rrect(BX0, 0, BX1, BH, 5, 6);
  mk("path", { d: poly(plate.map((q) => P(q.u, -T, q.v))), class: "lo" }, g);
  mk("path", { d: poly(plate.map((q) => P(q.u, 0, q.v))), class: "sil" }, g);
  const inset = rrect(BX0 + 4, 4, BX1 - 4, BH - 4, 2.5, 6);
  mk("path", { d: poly(inset.map((q) => P(q.u, 0, q.v))), class: "nf lo" }, g);

  const keys = [];
  for (let i = 0; i < N; i++) {
    const grp = mk("g", {}, g);
    mk("path", { d: seg(P(i * G, 0, PZ), P(i * G, HK, PZ)), class: "nf" }, grp);
    const back = mk("path", { class: "lo" }, grp);
    const face = mk("path", { class: i === REST_MARK ? "hi" : "sil" }, grp);
    const ring = mk("path", { class: "nf" }, grp);
    const punch = [];
    for (let k = 0; k < 8; k++) punch.push(mk("circle", { r: 0.95, class: "dot " + (k === i ? "m" : "off") }, grp));
    keys.push({ back, face, ring, punch, a: tween(REST[i]), z: tween(0), last: "" });
  }

  function draw(i, th, lift) {
    const k = keys[i], sig = th.toFixed(2) + "," + lift.toFixed(2);
    if (sig === k.last) return;
    k.last = sig;
    const q = keyPaths(P, i, th, lift);
    k.back.setAttribute("d", q.back);
    k.face.setAttribute("d", q.face);
    k.ring.setAttribute("d", q.ring);
    k.punch.forEach((el, n) => place(el, q.punch[n]));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    keys.forEach((k, i) => { draw(i, tval(k.a, now), tval(k.z, now)); if (!tdone(k.a, now) || !tdone(k.z, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  // hit test on the resting pegs: nearest in screen x, inside the board's band
  const pegs = keys.map((_, i) => P(i * G, HK, PZ - 14));
  function hit([x, y]) {
    let best = -1, bd = Infinity;
    pegs.forEach(([px], i) => { const d = Math.abs(px - x); if (d < bd) { bd = d; best = i; } });
    if (bd > G || Math.abs(pegs[best][1] - y) > 70) return -1;
    return best;
  }

  let act = -1;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    keys.forEach((k, i) => {
      const d = Math.abs(i - from);
      const th = a < 0 ? REST[i] : i === a ? swing : d === 1 ? swing * 0.3 : d === 2 ? swing * 0.1 : REST[i];
      tset(k.a, clamp(th, -60, 60), now, d * STEP);
      tset(k.z, a === i ? LIFT : 0, now, d * STEP);
      const lit = a < 0 ? i === REST_MARK : i === a;
      k.face.classList.toggle("hi", lit);
      k.face.classList.toggle("sil", !lit);
      k.punch[i].classList.toggle("m", !lit);
    });
    read.textContent = a < 0 ? "rest" : String(a + 1).padStart(3, "0");
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  read.textContent = "rest";

  return {
    set: (v) => { swing = v; if (act >= 0) { const a = act; act = -2; setActive(a); } },
    destroy: bag.dispose,
  };
}

hairline({
  name: "keys",
  means: "The key board with every key home: the one under the pointer lifts and swings out, and its neighbours sway.",
  rules: [1, 2, 4, 10],
  range: [24, 45, 60],
  tour: [[130, 170], [210, 140], [290, 110], null],
  mount,
});
