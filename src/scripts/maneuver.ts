/**
 * Maneuver sketch — the home page's scroll-driven sortie.
 *
 * Draws an LVC picture the way a test card prints it: black ink on white
 * card stock. The page tells the story in beats and drives this scene with a
 * story position `s` (0 … BEATS-1, fractional between beats):
 *
 *   0  Preflight     the empty range, seen from high above
 *   1  Live          a real aircraft (solid track) flies the range
 *   2  Virtual       simulator-flown aircraft (dashed) join it
 *   3  Constructive  computer-generated ground units (dotted) fill the scenario
 *   4  One picture   datalinks tie everything together; camera goes to plan view
 *
 * Aircraft keep flying on their own clock; the story position only reveals
 * entities and moves the camera. All data is synthetic.
 */
import * as THREE from 'three';

const INK = 0x15171a;
const INK_SOFT = 0x6a6e67;
const RED = 0xc3261c;

type Kind = 'live' | 'virtual' | 'constructive';

type Entity = {
  id: string;
  kind: Kind;
  curve: THREE.CatmullRomCurve3;
  period: number;
  phase: number;
  samples: THREE.Vector3[];
  trail: THREE.Line;
  trailSamples: number;
  marker: THREE.Object3D;
  mats: { mat: THREE.Material & { opacity: number }; base: number }[];
  drop?: THREE.Line;
  shadow?: THREE.Mesh;
  label: HTMLElement;
  pos: THREE.Vector3;
};

export type ManeuverHandle = {
  /** Story position, 0 … 4 (fractional between beats). */
  setStory: (s: number) => void;
  dispose: () => void;
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* Camera keyframes per beat: elevation°, azimuth°, distance, target follow (0..1 toward LIVE-1) */
const CAM = [
  { elev: 64, azim: -20, dist: 440, follow: 0 },
  { elev: 18, azim: -58, dist: 230, follow: 0.55 },
  { elev: 24, azim: -34, dist: 290, follow: 0.3 },
  { elev: 34, azim: -12, dist: 330, follow: 0.1 },
  { elev: 80, azim: 0, dist: 430, follow: 0 },
];

export function mountManeuver(host: HTMLElement, opts: {
  readout?: { t?: HTMLElement | null; alt?: HTMLElement | null; gs?: HTMLElement | null; hdg?: HTMLElement | null };
  /** Fraction of the stage width kept clear on the left for copy (wide layouts). */
  leftClear?: () => number;
  /** Fraction of the stage height kept clear at the bottom for copy (narrow layouts). */
  bottomClear?: () => number;
} = {}): ManeuverHandle | null {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    host.classList.add('no-webgl');
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.prepend(renderer.domElement);

  const labelLayer = document.createElement('div');
  labelLayer.className = 'sketch-labels';
  labelLayer.setAttribute('aria-hidden', 'true');
  host.appendChild(labelLayer);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 1, 3000);
  const target = new THREE.Vector3(0, 10, 0);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(o: T) => (disposables.push(o), o);

  /* ── Ground: printed grid + range rings ───────────────────── */
  {
    const pts: number[] = [];
    const size = 140, step = 10;
    for (let v = -size; v <= size; v += step) {
      pts.push(-size, 0, v, size, 0, v);
      pts.push(v, 0, -size, v, 0, size);
    }
    const g = track(new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    scene.add(new THREE.LineSegments(g, track(new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.1 }))));
  }

  const ringMat = track(new THREE.LineDashedMaterial({ color: INK, transparent: true, opacity: 0.28, dashSize: 1.6, gapSize: 2.4 }));
  for (const r of [40, 80, 120]) {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
    }
    const l = new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(pts)), ringMat);
    l.computeLineDistances();
    scene.add(l);
  }

  /* Range boundary — red ink, the card's limits */
  {
    const poly = [[-105, -70], [-40, -112], [70, -100], [118, -20], [92, 78], [-10, 112], [-96, 62]];
    const pts = [...poly, poly[0]].map(([x, z]) => new THREE.Vector3(x, 0.05, z));
    const l = new THREE.Line(
      track(new THREE.BufferGeometry().setFromPoints(pts)),
      track(new THREE.LineDashedMaterial({ color: RED, dashSize: 5, gapSize: 2.5 })),
    );
    l.computeLineDistances();
    scene.add(l);
  }

  /* ── Shared geometry ─────────────────────────────────────── */
  const dartShape = new THREE.Shape();
  dartShape.moveTo(0, 3.2);
  dartShape.lineTo(2.1, -2.2);
  dartShape.lineTo(0, -1.1);
  dartShape.lineTo(-2.1, -2.2);
  dartShape.closePath();
  const dartGeo = track(new THREE.ShapeGeometry(dartShape));
  dartGeo.rotateX(-Math.PI / 2);
  dartGeo.rotateY(Math.PI); // nose along +Z for lookAt
  const dartOutlineGeo = track(new THREE.EdgesGeometry(dartGeo));
  const boxGeo = track(new THREE.EdgesGeometry(new THREE.PlaneGeometry(4, 4).rotateX(-Math.PI / 2)));
  const shadowGeo = track(new THREE.CircleGeometry(1.1, 20));
  shadowGeo.rotateX(-Math.PI / 2);

  /* ── Tracks ──────────────────────────────────────────────── */
  const closed = (pts: number[][]) =>
    new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)), true, 'centripetal');

  const road = closed([[-80, 0.2, 70], [-20, 0.2, 80], [40, 0.2, 60], [75, 0.2, 40], [40, 0.2, 70], [-20, 0.2, 92]]);

  const defs: Array<{ id: string; kind: Kind; period: number; phase: number; curve: THREE.CatmullRomCurve3 }> = [
    { id: 'LIVE-1', kind: 'live', period: 38, phase: 0.12, curve: closed([
      [-70, 22, -20], [-30, 30, -58], [30, 36, -60], [72, 30, -24],
      [70, 24, 22], [30, 18, 50], [-30, 16, 48], [-72, 18, 18],
    ]) },
    { id: 'VIRT-2', kind: 'virtual', period: 38, phase: 0.04, curve: closed([
      [-62, 30, -34], [-20, 40, -70], [42, 44, -68], [82, 36, -30],
      [78, 30, 14], [36, 26, 40], [-24, 24, 38], [-66, 26, 6],
    ]) },
    { id: 'VIRT-3', kind: 'virtual', period: 52, phase: 0.55, curve: closed([
      [-90, 48, 40], [-40, 52, 0], [0, 56, -30], [50, 52, -70],
      [90, 48, -40], [40, 44, 0], [0, 42, 30], [-50, 44, 70],
    ]) },
    { id: 'CONS-4', kind: 'constructive', period: 90, phase: 0.0, curve: road },
    { id: 'CONS-5', kind: 'constructive', period: 90, phase: 0.33, curve: road },
    { id: 'CONS-6', kind: 'constructive', period: 120, phase: 0.6, curve: closed([
      [-60, 0.2, -80], [-10, 0.2, -95], [40, 0.2, -82], [10, 0.2, -70], [-40, 0.2, -66],
    ]) },
  ];

  const entities: Entity[] = defs.map((d) => {
    const samples = d.curve.getSpacedPoints(400);
    samples.pop();
    const mats: Entity['mats'] = [];
    const own = <M extends THREE.Material & { opacity: number }>(m: M, base: number) => {
      m.transparent = true;
      m.opacity = 0;
      mats.push({ mat: m, base });
      return track(m);
    };

    const fullMat = d.kind === 'live'
      ? own(new THREE.LineBasicMaterial({ color: INK }), 0.22)
      : d.kind === 'virtual'
        ? own(new THREE.LineDashedMaterial({ color: INK, dashSize: 2.2, gapSize: 1.6 }), 0.3)
        : own(new THREE.LineDashedMaterial({ color: INK_SOFT, dashSize: 0.5, gapSize: 1.6 }), 0.4);
    const full = new THREE.Line(track(new THREE.BufferGeometry().setFromPoints([...samples, samples[0]])), fullMat);
    full.computeLineDistances();
    scene.add(full);

    const trailSamples = d.kind === 'constructive' ? 50 : 90;
    const trailMat = d.kind === 'live'
      ? own(new THREE.LineBasicMaterial({ color: INK }), 1)
      : d.kind === 'virtual'
        ? own(new THREE.LineDashedMaterial({ color: INK, dashSize: 2.2, gapSize: 1.4 }), 1)
        : own(new THREE.LineDashedMaterial({ color: INK, dashSize: 0.6, gapSize: 1.2 }), 1);
    const trail = new THREE.Line(track(new THREE.BufferGeometry().setFromPoints([...samples, ...samples])), trailMat);
    trail.computeLineDistances();
    scene.add(trail);

    let marker: THREE.Object3D;
    if (d.kind === 'live') {
      marker = new THREE.Mesh(dartGeo, own(new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide }), 1));
      marker.scale.setScalar(1.25);
    } else if (d.kind === 'virtual') {
      marker = new THREE.LineSegments(dartOutlineGeo, own(new THREE.LineBasicMaterial({ color: INK }), 1));
      marker.scale.setScalar(1.2);
    } else {
      marker = new THREE.LineSegments(boxGeo, own(new THREE.LineBasicMaterial({ color: INK }), 1));
    }
    scene.add(marker);

    let drop: THREE.Line | undefined;
    let shadow: THREE.Mesh | undefined;
    if (d.kind !== 'constructive') {
      drop = new THREE.Line(
        track(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()])),
        own(new THREE.LineDashedMaterial({ color: INK, dashSize: 0.8, gapSize: 1.2 }), 0.45),
      );
      scene.add(drop);
      shadow = new THREE.Mesh(shadowGeo, own(new THREE.MeshBasicMaterial({ color: INK }), 0.18));
      scene.add(shadow);
    }

    const label = document.createElement('span');
    label.className = `sketch-tag sketch-tag--${d.kind}`;
    label.textContent = d.id;
    labelLayer.appendChild(label);

    return { ...d, samples, trail, trailSamples, marker, mats, drop, shadow, label, pos: new THREE.Vector3() };
  });

  /* Datalinks: LIVE-1 → every other entity, revealed on the last beat */
  const linkMat = track(new THREE.LineDashedMaterial({ color: INK, transparent: true, opacity: 0, dashSize: 1.2, gapSize: 1.8 }));
  const linkGeo = track(new THREE.BufferGeometry());
  linkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((entities.length - 1) * 6), 3));
  const links = new THREE.LineSegments(linkGeo, linkMat);
  scene.add(links);

  /* ── Sizing ──────────────────────────────────────────────── */
  let width = 1, height = 1;
  function resize() {
    const r = host.getBoundingClientRect();
    width = Math.max(1, Math.round(r.width));
    height = Math.max(1, Math.round(r.height));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const left = opts.leftClear?.() ?? 0;
    const bottom = opts.bottomClear?.() ?? 0;
    if (left || bottom) camera.setViewOffset(width, height, -width * left, (height * bottom) / 2, width, height);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    if (!running) frame(lastT);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  /* ── Story + camera ──────────────────────────────────────── */
  let story = 0;        // target from the page
  let storyShown = 0;   // eased value actually drawn
  let pointerX = 0, pointerY = 0, px = 0, py = 0;
  const onPointer = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    pointerX = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointerY = ((e.clientY - r.top) / r.height) * 2 - 1;
  };

  const lerp = THREE.MathUtils.lerp;
  const livePos = new THREE.Vector3();
  const followTarget = new THREE.Vector3();

  function placeCamera(t: number) {
    px += (pointerX - px) * 0.05;
    py += (pointerY - py) * 0.05;
    const s = Math.min(CAM.length - 1, Math.max(0, storyShown));
    const i = Math.min(CAM.length - 2, Math.floor(s));
    const f = smooth(0, 1, s - i);
    const a = CAM[i], b = CAM[i + 1];
    const elev = THREE.MathUtils.degToRad(lerp(a.elev, b.elev, f) - py * 4);
    const azim = THREE.MathUtils.degToRad(lerp(a.azim, b.azim, f) + (reduced ? 0 : t * 1.2) + px * 8);
    // Narrow stages see less of the range sideways: pull the camera back to keep it in frame.
    const narrow = Math.min(1.7, Math.max(1, 1.15 / camera.aspect));
    const dist = lerp(a.dist, b.dist, f) * narrow;
    const follow = lerp(a.follow, b.follow, f);
    followTarget.set(0, 10, 0).lerp(livePos, follow);
    target.lerp(followTarget, reduced ? 1 : 0.08);
    camera.position.set(
      target.x + dist * Math.cos(elev) * Math.sin(azim),
      target.y + dist * Math.sin(elev),
      target.z + dist * Math.cos(elev) * Math.cos(azim),
    );
    camera.lookAt(target);
  }

  const revealFor = (kind: Kind, s: number) =>
    kind === 'live' ? smooth(0.35, 1, s) : kind === 'virtual' ? smooth(1.35, 2, s) : smooth(2.35, 3, s);

  /* ── Labels (with a de-collision pass) ───────────────────── */
  const placed: { e: Entity; x: number; y: number; o: number }[] = [];
  const LABEL_W = 58, LABEL_H = 17;
  const order: Record<Kind, number> = { live: 0, virtual: 1, constructive: 2 };
  function placeLabels() {
    placed.sort((a, b) => order[a.e.kind] - order[b.e.kind]);
    const boxes: { x: number; y: number }[] = [];
    const maxX = host.clientWidth - 14;
    for (const p of placed) {
      let y = p.y;
      // Keep the tag on the card: its left margin is 10px, so pull it back from the right edge.
      p.x = Math.min(p.x, maxX - (p.e.label.offsetWidth || LABEL_W));
      if (p.o > 0.05) {
        for (let k = 0; k < 4 && boxes.some((b) => Math.abs(b.x - p.x) < LABEL_W && Math.abs(b.y - y) < LABEL_H); k++) y += LABEL_H + 2;
        boxes.push({ x: p.x, y });
      }
      p.e.label.style.transform = `translate(${p.x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      p.e.label.style.opacity = p.o.toFixed(2);
    }
    placed.length = 0;
  }

  /* ── Frame ───────────────────────────────────────────────── */
  const ahead = new THREE.Vector3();
  const proj = new THREE.Vector3();
  let lastT = reduced ? 14 : 0;
  let readoutTick = 0;

  const fmtTime = (t: number) => {
    const m = Math.floor(t / 60);
    return `T+${String(m).padStart(2, '0')}:${(t - m * 60).toFixed(1).padStart(4, '0')}`;
  };

  function frame(t: number) {
    storyShown = reduced ? story : storyShown + (story - storyShown) * 0.12;
    const s = storyShown;

    for (const e of entities) {
      const u = (((t / e.period + e.phase) % 1) + 1) % 1;
      const n = e.samples.length;
      const reveal = revealFor(e.kind, s);

      // Live aircraft "takes off": its trail grows in with the reveal.
      const len = Math.max(2, Math.round(e.trailSamples * (e.kind === 'live' ? reveal : 1)));
      const head = Math.floor(u * n);
      e.trail.geometry.setDrawRange(Math.max(0, head + n - len), len + 1);

      e.curve.getPointAt(u, e.pos);
      e.curve.getPointAt((u + 0.004) % 1, ahead);
      e.marker.position.copy(e.pos);
      e.marker.lookAt(ahead);
      e.marker.visible = reveal > 0.01;
      for (const m of e.mats) m.mat.opacity = m.base * reveal;

      if (e.drop && e.shadow) {
        const pos = e.drop.geometry.attributes.position as THREE.BufferAttribute;
        pos.setXYZ(0, e.pos.x, e.pos.y, e.pos.z);
        pos.setXYZ(1, e.pos.x, 0, e.pos.z);
        pos.needsUpdate = true;
        e.drop.computeLineDistances();
        e.shadow.position.set(e.pos.x, 0.1, e.pos.z);
      }

      if (e.kind === 'live') {
        livePos.copy(e.pos);
        if (opts.readout && ++readoutTick % 6 === 0) {
          const { t: rt, alt, gs, hdg } = opts.readout;
          const speed = e.pos.distanceTo(ahead) / (e.period * 0.004);
          const heading = (Math.atan2(ahead.x - e.pos.x, -(ahead.z - e.pos.z)) * 180) / Math.PI;
          if (rt) rt.textContent = fmtTime(t);
          if (alt) alt.textContent = reveal > 0.5 ? `${Math.round(e.pos.y * 410).toLocaleString('en-US')} ft` : '—';
          if (gs) gs.textContent = reveal > 0.5 ? `${Math.round(speed * 26)} kt` : '—';
          if (hdg) hdg.textContent = reveal > 0.5 ? `${String(Math.round((heading + 360) % 360)).padStart(3, '0')}°` : '—';
        }
      }
    }

    placeCamera(t);

    for (const e of entities) {
      proj.copy(e.pos).project(camera);
      const x = (proj.x * 0.5 + 0.5) * width;
      const y = (-proj.y * 0.5 + 0.5) * height;
      const inView = proj.z < 1 && x > -40 && x < width + 40;
      placed.push({ e, x, y, o: inView ? revealFor(e.kind, s) : 0 });
    }
    placeLabels();

    // Datalinks
    const linkReveal = smooth(3.35, 4, s);
    linkMat.opacity = 0.75 * linkReveal;
    links.visible = linkReveal > 0.01;
    if (links.visible) {
      const arr = linkGeo.attributes.position as THREE.BufferAttribute;
      let k = 0;
      for (const e of entities) {
        if (e.kind === 'live') continue;
        arr.setXYZ(k++, livePos.x, livePos.y, livePos.z);
        arr.setXYZ(k++, e.pos.x, e.pos.y, e.pos.z);
      }
      arr.needsUpdate = true;
      links.computeLineDistances();
    }

    renderer.render(scene, camera);
  }

  /* ── Loop with visibility gating ─────────────────────────── */
  let running = false;
  let raf = 0;
  let clockStart = performance.now() - lastT * 1000;
  function loop(now: number) {
    lastT = Math.max(0, (now - clockStart) / 1000);
    frame(lastT);
    raf = requestAnimationFrame(loop);
  }
  function start() {
    if (running || reduced) return;
    running = true;
    clockStart = performance.now() - lastT * 1000;
    raf = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  let inView = false;
  const io = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView && !document.hidden) start();
    else stop();
  }, { threshold: 0.02 });
  io.observe(host);
  const onVis = () => (document.hidden ? stop() : inView && start());

  host.addEventListener('pointermove', onPointer);
  document.addEventListener('visibilitychange', onVis);

  resize();
  frame(lastT);
  host.classList.add('is-live');

  return {
    setStory(s: number) {
      story = s;
      if (!running) frame(lastT);
    },
    dispose() {
      stop();
      io.disconnect();
      ro.disconnect();
      host.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVis);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
      labelLayer.remove();
    },
  };
}
