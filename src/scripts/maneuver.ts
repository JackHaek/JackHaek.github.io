/**
 * Maneuver sketch — the home card's WebGL figure.
 *
 * Draws an LVC picture the way a test card prints it: black ink on white
 * card stock. A LIVE aircraft (solid track) flies a climbing racetrack while
 * VIRTUAL aircraft (dashed) and CONSTRUCTIVE ground units (dotted) share the
 * same airspace inside a red range boundary. All data is synthetic.
 *
 * Scroll swings the camera from an oblique view to a plan view, the way the
 * card's sketch would read if you tilted the kneeboard flat.
 */
import * as THREE from 'three';

const INK = 0x15171a;
const INK_SOFT = 0x6a6e67;
const RED = 0xc3261c;

type Entity = {
  id: string;
  kind: 'live' | 'virtual' | 'constructive';
  curve: THREE.CatmullRomCurve3;
  period: number;      // seconds per loop
  phase: number;       // 0..1
  marker: THREE.Object3D;
  trail: THREE.Line;
  trailSamples: number;
  samples: THREE.Vector3[];
  drop?: THREE.Line;
  shadow?: THREE.Mesh;
  label: HTMLElement;
};

export type ManeuverHandle = { dispose: () => void };

export function mountManeuver(host: HTMLElement, opts: {
  readout?: { t?: HTMLElement | null; alt?: HTMLElement | null; gs?: HTMLElement | null; hdg?: HTMLElement | null };
  scrollRange?: () => number;
}): ManeuverHandle | null {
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
  const camera = new THREE.PerspectiveCamera(28, 1, 1, 2000);
  const target = new THREE.Vector3(0, 10, 0);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(o: T) => (disposables.push(o), o);

  /* ── Ground: printed grid + range rings ───────────────────── */
  const gridMat = track(new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.1 }));
  const gridGeo = track(new THREE.BufferGeometry());
  {
    const pts: number[] = [];
    const size = 140, step = 10;
    for (let v = -size; v <= size; v += step) {
      pts.push(-size, 0, v, size, 0, v);
      pts.push(v, 0, -size, v, 0, size);
    }
    gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  }
  scene.add(new THREE.LineSegments(gridGeo, gridMat));

  const ringMat = track(new THREE.LineDashedMaterial({ color: INK, transparent: true, opacity: 0.28, dashSize: 1.6, gapSize: 2.4 }));
  for (const r of [40, 80, 120]) {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
    }
    const g = track(new THREE.BufferGeometry().setFromPoints(pts));
    const l = new THREE.Line(g, ringMat);
    l.computeLineDistances();
    scene.add(l);
  }

  /* Range boundary — red ink, the card's limits */
  {
    const poly = [[-105, -70], [-40, -112], [70, -100], [118, -20], [92, 78], [-10, 112], [-96, 62]];
    const pts = [...poly, poly[0]].map(([x, z]) => new THREE.Vector3(x, 0.05, z));
    const g = track(new THREE.BufferGeometry().setFromPoints(pts));
    const m = track(new THREE.LineDashedMaterial({ color: RED, dashSize: 5, gapSize: 2.5 }));
    const l = new THREE.Line(g, m);
    l.computeLineDistances();
    scene.add(l);
  }

  /* ── Markers ─────────────────────────────────────────────── */
  const dartShape = new THREE.Shape();
  dartShape.moveTo(0, 3.2);
  dartShape.lineTo(2.1, -2.2);
  dartShape.lineTo(0, -1.1);
  dartShape.lineTo(-2.1, -2.2);
  dartShape.closePath();
  const dartGeo = track(new THREE.ShapeGeometry(dartShape));
  dartGeo.rotateX(-Math.PI / 2); // lie flat, nose along -Z
  dartGeo.rotateY(Math.PI);      // nose along +Z
  const dartOutlineGeo = track(new THREE.EdgesGeometry(dartGeo));

  const inkFill = track(new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide }));
  const inkLine = track(new THREE.LineBasicMaterial({ color: INK }));
  const shadowMat = track(new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0.18 }));
  const shadowGeo = track(new THREE.CircleGeometry(1.1, 20));
  shadowGeo.rotateX(-Math.PI / 2);
  const dropMat = track(new THREE.LineDashedMaterial({ color: INK, transparent: true, opacity: 0.45, dashSize: 0.8, gapSize: 1.2 }));

  const boxGeo = track(new THREE.EdgesGeometry(new THREE.PlaneGeometry(4, 4).rotateX(-Math.PI / 2)));

  /* ── Tracks ──────────────────────────────────────────────── */
  const closed = (pts: number[][]) =>
    new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)), true, 'centripetal');

  const defs: Array<Pick<Entity, 'id' | 'kind' | 'period' | 'phase'> & { curve: THREE.CatmullRomCurve3 }> = [
    // LIVE-1: climbing racetrack across the range
    { id: 'LIVE-1', kind: 'live', period: 38, phase: 0.12, curve: closed([
      [-70, 22, -20], [-30, 30, -58], [30, 36, -60], [72, 30, -24],
      [70, 24, 22], [30, 18, 50], [-30, 16, 48], [-72, 18, 18],
    ]) },
    // VIRT-2: simulator-flown wingman, offset racetrack
    { id: 'VIRT-2', kind: 'virtual', period: 38, phase: 0.04, curve: closed([
      [-62, 30, -34], [-20, 40, -70], [42, 44, -68], [82, 36, -30],
      [78, 30, 14], [36, 26, 40], [-24, 24, 38], [-66, 26, 6],
    ]) },
    // VIRT-3: crossing traffic on a figure-eight
    { id: 'VIRT-3', kind: 'virtual', period: 52, phase: 0.55, curve: closed([
      [-90, 48, 40], [-40, 52, 0], [0, 56, -30], [50, 52, -70],
      [90, 48, -40], [40, 44, 0], [0, 42, 30], [-50, 44, 70],
    ]) },
    // CONS-4..6: constructive ground units along a road
    { id: 'CONS-4', kind: 'constructive', period: 90, phase: 0.0, curve: closed([
      [-80, 0.2, 70], [-20, 0.2, 80], [40, 0.2, 60], [75, 0.2, 40], [40, 0.2, 70], [-20, 0.2, 92],
    ]) },
    { id: 'CONS-5', kind: 'constructive', period: 90, phase: 0.33, curve: closed([
      [-80, 0.2, 70], [-20, 0.2, 80], [40, 0.2, 60], [75, 0.2, 40], [40, 0.2, 70], [-20, 0.2, 92],
    ]) },
    { id: 'CONS-6', kind: 'constructive', period: 120, phase: 0.6, curve: closed([
      [-60, 0.2, -80], [-10, 0.2, -95], [40, 0.2, -82], [10, 0.2, -70], [-40, 0.2, -66],
    ]) },
  ];

  const entities: Entity[] = defs.map((d) => {
    const SAMPLES = 400;
    const samples = d.curve.getSpacedPoints(SAMPLES);
    samples.pop(); // closed curve repeats the first point

    // Faint full track
    const fullGeo = track(new THREE.BufferGeometry().setFromPoints([...samples, samples[0]]));
    const fullMat = track(
      d.kind === 'live'
        ? new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.22 })
        : d.kind === 'virtual'
          ? new THREE.LineDashedMaterial({ color: INK, transparent: true, opacity: 0.3, dashSize: 2.2, gapSize: 1.6 })
          : new THREE.LineDashedMaterial({ color: INK_SOFT, transparent: true, opacity: 0.4, dashSize: 0.5, gapSize: 1.6 }),
    );
    const full = new THREE.Line(fullGeo, fullMat);
    full.computeLineDistances();
    scene.add(full);

    // Trail: two loops of samples so a draw range never wraps
    const trailSamples = d.kind === 'constructive' ? 50 : 90;
    const trailGeo = track(new THREE.BufferGeometry().setFromPoints([...samples, ...samples]));
    const trailMat = track(
      d.kind === 'live'
        ? new THREE.LineBasicMaterial({ color: INK })
        : d.kind === 'virtual'
          ? new THREE.LineDashedMaterial({ color: INK, dashSize: 2.2, gapSize: 1.4 })
          : new THREE.LineDashedMaterial({ color: INK, dashSize: 0.6, gapSize: 1.2 }),
    );
    const trail = new THREE.Line(trailGeo, trailMat);
    trail.computeLineDistances();
    scene.add(trail);

    let marker: THREE.Object3D;
    if (d.kind === 'live') {
      marker = new THREE.Mesh(dartGeo, inkFill);
      marker.scale.setScalar(1.25);
    } else if (d.kind === 'virtual') {
      marker = new THREE.LineSegments(dartOutlineGeo, inkLine);
      marker.scale.setScalar(1.2);
    } else {
      marker = new THREE.LineSegments(boxGeo, inkLine);
    }
    scene.add(marker);

    let drop: THREE.Line | undefined;
    let shadow: THREE.Mesh | undefined;
    if (d.kind !== 'constructive') {
      const dg = track(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]));
      drop = new THREE.Line(dg, dropMat);
      scene.add(drop);
      shadow = new THREE.Mesh(shadowGeo, shadowMat);
      scene.add(shadow);
    }

    const label = document.createElement('span');
    label.className = `sketch-tag sketch-tag--${d.kind}`;
    label.textContent = d.id;
    labelLayer.appendChild(label);

    return { ...d, samples, trail, trailSamples, marker, drop, shadow, label };
  });

  /* ── Sizing ──────────────────────────────────────────────── */
  let width = 1, height = 1, offsetFrac = 0;
  function resize() {
    const r = host.getBoundingClientRect();
    width = Math.max(1, Math.round(r.width));
    height = Math.max(1, Math.round(r.height));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Wide layouts carry the card's copy on the left; push the figure right.
    offsetFrac = width > 860 ? 0.17 : 0;
    if (offsetFrac) camera.setViewOffset(width, height, -width * offsetFrac, 0, width, height);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    if (!running) frame(lastT);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  /* ── Camera: oblique → plan view with scroll, pointer parallax ─ */
  let scrollP = 0;
  let pointerX = 0, pointerY = 0, px = 0, py = 0;
  function onScroll() {
    const range = opts.scrollRange?.() ?? window.innerHeight;
    scrollP = Math.min(1, Math.max(0, window.scrollY / Math.max(1, range)));
    if (!running) frame(lastT);
  }
  function onPointer(e: PointerEvent) {
    const r = host.getBoundingClientRect();
    pointerX = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointerY = ((e.clientY - r.top) / r.height) * 2 - 1;
  }

  function placeCamera(t: number) {
    px += (pointerX - px) * 0.05;
    py += (pointerY - py) * 0.05;
    const ease = scrollP * scrollP * (3 - 2 * scrollP);
    const elev = THREE.MathUtils.degToRad(24 + ease * 52 - py * 4);
    const azim = THREE.MathUtils.degToRad(-38 + (reduced ? 0 : t * 1.6) + px * 8 + ease * 20);
    const dist = 330 - ease * 40;
    camera.position.set(
      target.x + dist * Math.cos(elev) * Math.sin(azim),
      target.y + dist * Math.sin(elev),
      target.z + dist * Math.cos(elev) * Math.cos(azim),
    );
    camera.lookAt(target);
  }

  /* ── Frame ───────────────────────────────────────────────── */
  const tmp = new THREE.Vector3();
  const ahead = new THREE.Vector3();
  let lastT = reduced ? 14 : 0;

  function fmtTime(t: number) {
    const m = Math.floor(t / 60);
    const s = t - m * 60;
    return `T+${String(m).padStart(2, '0')}:${s.toFixed(1).padStart(4, '0')}`;
  }

  let readoutTick = 0;
  const placed: { e: Entity; x: number; y: number; visible: boolean }[] = [];
  const LABEL_W = 58, LABEL_H = 17;

  function placeLabels() {
    // Live first, then virtual, then constructive: lower priority labels step down out of the way.
    placed.sort((a, b) => order[a.e.kind] - order[b.e.kind]);
    const boxes: { x: number; y: number }[] = [];
    for (const p of placed) {
      let y = p.y;
      for (let tries = 0; tries < 4; tries++) {
        const hit = boxes.some((b) => Math.abs(b.x - p.x) < LABEL_W && Math.abs(b.y - y) < LABEL_H);
        if (!hit) break;
        y += LABEL_H + 2;
      }
      boxes.push({ x: p.x, y });
      p.e.label.style.transform = `translate(${p.x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      p.e.label.style.opacity = p.visible ? '1' : '0';
    }
    placed.length = 0;
  }
  const order = { live: 0, virtual: 1, constructive: 2 } as const;

  function frame(t: number) {
    placeCamera(t);

    for (const e of entities) {
      const u = (((t / e.period + e.phase) % 1) + 1) % 1;
      const n = e.samples.length;
      const head = Math.floor(u * n);
      e.trail.geometry.setDrawRange(Math.max(0, head + n - e.trailSamples), e.trailSamples + 1);

      e.curve.getPointAt(u, tmp);
      e.curve.getPointAt((u + 0.004) % 1, ahead);
      e.marker.position.copy(tmp);
      e.marker.lookAt(ahead);

      if (e.drop && e.shadow) {
        const pos = e.drop.geometry.attributes.position as THREE.BufferAttribute;
        pos.setXYZ(0, tmp.x, tmp.y, tmp.z);
        pos.setXYZ(1, tmp.x, 0, tmp.z);
        pos.needsUpdate = true;
        e.drop.computeLineDistances();
        e.shadow.position.set(tmp.x, 0.1, tmp.z);
      }

      // Project label
      const v = tmp.clone().project(camera);
      const x = (v.x * 0.5 + 0.5) * width;
      const y = (-v.y * 0.5 + 0.5) * height;
      placed.push({ e, x, y, visible: v.z < 1 && x > -40 && x < width + 40 });

      if (e.kind === 'live' && opts.readout && ++readoutTick % 6 === 0) {
        const { t: rt, alt, gs, hdg } = opts.readout;
        const speed = tmp.distanceTo(ahead) / (e.period * 0.004);
        const heading = (Math.atan2(ahead.x - tmp.x, -(ahead.z - tmp.z)) * 180) / Math.PI;
        if (rt) rt.textContent = fmtTime(t);
        if (alt) alt.textContent = `${Math.round(tmp.y * 410).toLocaleString('en-US')} ft`;
        if (gs) gs.textContent = `${Math.round(speed * 26)} kt`;
        if (hdg) hdg.textContent = `${String(Math.round((heading + 360) % 360)).padStart(3, '0')}°`;
      }
    }

    placeLabels();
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
  const onVis = () => {
    if (document.hidden) stop();
    else if (inView) start();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  host.addEventListener('pointermove', onPointer);
  document.addEventListener('visibilitychange', onVis);

  resize();
  onScroll();
  frame(lastT);
  host.classList.add('is-live');

  return {
    dispose() {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      host.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVis);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
      labelLayer.remove();
    },
  };
}
