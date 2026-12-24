// ZETA: the drawing against the published numbers and against itself, then the story. Machine coordinates in cm.
const D = A.docs, G = window.MachineGeometry.D, near = (a, b, t = .01) => Math.abs(a - b) <= t;
A.setMode('full'); await settle();
const list = (id) => A.piecesOf.get(id);
function vertices(m, visit) {
  const p = m.geometry.attributes.position, v = new THREE.Vector3();
  m.updateWorldMatrix(true, false);
  for (let i = 0; i < p.count; i++) visit(v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld));
}
const minor = (v) => Math.hypot(Math.hypot(v.x, v.y) - G.R, v.z);
const each = (id, visit, test = () => true) => { for (const pc of list(id)) for (const m of pc.children) if (test(m)) vertices(m, (v) => visit(v, pc)); };
const reach = (id, test) => { let lo = 1e9, hi = 0; each(id, (v) => { const r = minor(v); lo = Math.min(lo, r); hi = Math.max(hi, r); }, test); return [lo, hi]; };
const named = (s) => (m) => m.userData.sub === s;

// Published sizes: 3 m mean diameter, 1 m bore, 1 inch wall, two cores.
const wall = reach('torus', named('Tube wall')), flange = reach('torus'), gas = reach('plasma'), coil = reach('axial'), line = reach('windings'), iron = reach('core', named('Iron ring'));
ok(2 * G.R === 300 && near(wall[0], 50), `mean diameter 3 m, bore 1 m (${2 * G.R}, ${(2 * wall[0]).toFixed(2)} cm)`);
ok(near(wall[1] - wall[0], 2.54), `wall one inch thick (${(wall[1] - wall[0]).toFixed(2)} cm)`);
for (const [id, n] of [['core', 2], ['torus', 12], ['axial', 24], ['windings', 32], ['pumps', 2], ['frame', 6]]) ok(list(id).length === n && D.PARTS.find((p) => p.id === id).count === n, `${id}: ${n} pieces drawn`);
ok(gas[1] < wall[0] - 5, `the gas ring stays off the wall by ${(wall[0] - gas[1]).toFixed(1)} cm`);
ok(coil[0] > wall[1] && coil[1] < line[0] && flange[1] < line[0] && line[0] < iron[0], `tube, coils, conductors and iron follow each other outwards (${[wall[1], coil[0], coil[1], line[0], iron[0]].map((x) => x.toFixed(1)).join(' < ')})`);

// Every conductor is wound round the iron: it passes inside and outside the ring and touches neither ring nor cradle.
{
  const K = G.core, h = K.w / 2; let gap = 1e9, unwound = 0, cradle = 0;
  for (const pc of list('windings')) for (const m of pc.children) {
    let inside = 0, outside = 0, front = 0, back = 0;
    vertices(m, (v) => {
      const dx = Math.abs(v.x) - G.R, rho = Math.hypot(dx, v.z), dr = Math.max(K.r0 - rho, rho - K.r1), dy = Math.abs(v.y) - h;
      gap = Math.min(gap, Math.max(dr, dy));
      if (dy < 0) rho < K.r0 ? inside++ : outside++; else v.y > 0 ? front++ : back++;
      if (v.z < -90 && Math.abs(dx) > 49.5 && Math.abs(dx) < 74.5 && dy < -2.5) cradle++;
    });
    if (!inside || !outside || !front || !back) unwound++;
  }
  ok(!unwound && gap > 1 && !cradle, `32 pairs are wound round the iron, ${(gap * 10).toFixed(0)} mm clear of it (${unwound}, ${cradle})`);
}

// Linked like a chain: each iron ring crosses the midplane once in the hole of the torus and once outside it.
for (const pc of list('core')) {
  let hole = 0, outer = 0, wrong = 0;
  const side = Math.sign(pc.getWorldPosition(new THREE.Vector3()).x || Math.cos(pc.parent.rotation.z));
  for (const m of pc.children) if (named('Iron ring')(m)) vertices(m, (v) => { if (Math.abs(v.z) > 12) return; const r = Math.hypot(v.x, v.y); if (v.x * side <= 0) wrong++; r < G.R - 50 ? hole++ : r > G.R + 50 ? outer++ : wrong++; });
  ok(hole && outer && !wrong, `${pc.userData.label.toLowerCase()} is linked with the torus`);
}
// Coils, flanges and pipes keep clear of each other. A coil or flange stands in an upright plane through the axis,
// so the distance of a point to that plane is measured, not its angle: the angle grows towards the inside of the ring.
const away = (v, deg) => { const a = deg * Math.PI / 180; return v.x * Math.cos(a) + v.y * Math.sin(a) < 0 ? 1e9 : Math.abs(v.y * Math.cos(a) - v.x * Math.sin(a)); };
const coilHalf = (G.axial.turns * G.axial.w + (G.axial.turns - 1) * G.axial.gap) / 2, joint = G.torus.thick + .2;
const coilAt = [...Array(G.axial.n)].map((_, j) => (j + .5) * 360 / G.axial.n), flangeAt = [...Array(G.torus.sections)].map((_, j) => j * 360 / G.torus.sections);
let toCoil = 1e9, toFlange = 1e9, coilFlange = 1e9;
// The bottom flange of the pipe is left out: it hangs 45 cm below the coils.
each('pumps', (v) => { if (v.z < -103) return; for (const q of coilAt) toCoil = Math.min(toCoil, away(v, q) - coilHalf); for (const q of flangeAt) toFlange = Math.min(toFlange, away(v, q) - joint); }, named('Pumping pipe'));
each('axial', (v) => { for (const q of flangeAt) coilFlange = Math.min(coilFlange, away(v, q) - joint); });
ok(toCoil > .3 && toFlange > .3 && coilFlange > .3, `pipes, coils and flanges keep clear (${[toCoil, toFlange, coilFlange].map((x) => x.toFixed(1)).join(', ')} cm)`);

// Faces point outwards: a closed solid has a positive volume.
const inward = new Set();
for (const pc of A.pieces) for (const m of pc.children) {
  const p = m.geometry.attributes.position, ix = m.geometry.index, a = new THREE.Vector3(), b = a.clone(), c = a.clone(); let vol = 0;
  for (let i = 0; i < ix.count; i += 3) { a.fromBufferAttribute(p, ix.getX(i)); b.fromBufferAttribute(p, ix.getX(i + 1)); c.fromBufferAttribute(p, ix.getX(i + 2)); vol += a.dot(b.cross(c)); }
  if (vol <= 0) inward.add(pc.userData.part + ' ' + m.userData.sub);
}
ok(!inward.size, 'every solid faces outwards ' + [...inward].join(', '));

// Cutaway: the front third is open, and the rest still stands.
A.setMode('cut'); await settle();
let open = 0, kept = 0;
for (const id of ['torus', 'axial']) for (const pc of list(id)) for (const m of pc.children) if (m.visible) vertices(m, (v) => { const q = (Math.atan2(v.y, v.x) * 180 / Math.PI + 360) % 360; q > 210.5 && q < 329.5 ? open++ : kept++; });
ok(!open && kept > 0, `the front is open from 210° to 330° (${open})`);

// Exploded: compare the boxes of what moved. The iron rings leave the ring sideways, the conductors up and down.
A.setMode('explode'); await settle();
let into = 0;
each('core', (v) => { if (Math.hypot(v.x, v.y) < 222) into++; });
each('windings', (v) => { if (Math.hypot(v.x, v.y) < 222) into++; });
each('pumps', (v) => { if (minor(v) < 62) into++; });
each('frame', (v) => { if (minor(v) < 62) into++; });
ok(!into, `nothing passes through another part in the exploded view (${into} points inside)`);

// The story: the claim, the test and the correction all stand on the page, with the right numbers.
A.setMode('cut'); await settle();
document.getElementById('tRun').click();
const text = document.getElementById('inspBody').textContent;
ok(/23 January 1958/.test(text) && /90 per cent certain/.test(text), 'the claim is told with its date');
ok(/May 1958/.test(text) && /did not come from a uniformly hot gas/.test(text) && /They were real/.test(text), 'the correction is told: real neutrons, wrong cause');
const strip = D.UI.guide.find((g) => g.strip).strip, value = (n) => strip.marks.find((m) => m.name === n).x;
ok(value('Normal current') === 2.66 && value('Reversed') === 2.33 && value('Test source') === 2.45, 'neutron energies: 2.66 normal, 2.33 reversed, 2.45 test source');
const figs = document.querySelectorAll('figure.strip'), xs = [...figs[0].querySelectorAll('circle')].map((c) => +c.getAttribute('cx'));
ok(figs.length === 1 && near((xs[1] - xs[0]) / (xs[2] - xs[0]), .12 / .33, .001), 'the energy chart is to scale');
const framed = (svg) => { const b = svg.getBoundingClientRect(); return [...svg.querySelectorAll('text')].every((t) => { const r = t.getBoundingClientRect(); return r.left >= b.left - 1 && r.right <= b.right + 1; }); };
ok(framed(figs[0].querySelector('svg')), 'the labels of the energy chart stay inside its frame');
document.getElementById('tChart').click();
const main = D.LAWSON.points.filter((p) => p.kind === 'own'), lawson = document.querySelector('svg.lawson'), said = document.getElementById('inspBody').textContent;
ok(main.length === 1 && main[0].t === .09 && Math.abs(main[0].n / (1e20 * .09 * 1e-4) - 1) < 1e-9, 'the ZETA point is 1e20 × 0.09 × 0.0001');
ok(lawson.querySelectorAll('circle.own').length === 1 && lawson.querySelectorAll('circle').length === D.LAWSON.points.length, 'the Lawson chart draws every point');
ok(/does not say how the confinement time was found/.test(said), 'the chart states what is not known');
ok(framed(lawson), 'the labels of the Lawson chart stay inside its frame');
document.getElementById('tRun').click();
document.querySelector('figure.strip').scrollIntoView({ block: 'center' });
ok(!/divertor|monoblock|saddle coil|magnum/i.test(document.documentElement.outerHTML.replace(/<script[\s\S]*?<\/script>/g, '')), 'no text of another machine is left');
await settle();
return out;
