// Draws the light trail behind and in front of the portrait, and moves between the scenes.
// The trail starts tangled and becomes orderly. In scene 3 it runs through the real lead
// workflows, and in scene 4 it carries one bead for every published project.

type MapNode = { id: string; label: string; x: number; y: number };
type Pose = {
  y: [number, number, number, number]; // height of the trail at four points, as a share of the screen
  spread: [number, number]; // how far strands sit apart at the start and at the end
  tangle: number;
  actor: [number, number, number]; // x and y position and scale
};

const wide: Pose[] = [
  { y: [0.84, 1, 0.9, 0.3], spread: [0.16, 0.07], tangle: 0.62, actor: [0.725, 0, 1] },
  { y: [0.2, 0.42, 1.02, 0.88], spread: [0.1, 0.05], tangle: 0.55, actor: [0.33, 0, 1.07] },
  { y: [0.78, 0.78, 0.78, 0.78], spread: [0.006, 0.006], tangle: 0.03, actor: [0.72, -0.07, 0.94] },
  { y: [0.84, 0.88, 0.88, 0.9], spread: [0.02, 0.05], tangle: 0.14, actor: [0.33, 0, 1.03] },
];
const narrow: Pose[] = [
  { y: [0.1, 0.34, 0.6, 0.44], spread: [0.1, 0.05], tangle: 1, actor: [0.5, 0, 1] },
  { y: [0.12, 0.34, 0.56, 0.5], spread: [0.07, 0.03], tangle: 0.55, actor: [0.42, 0, 1.06] },
  { y: [0.45, 0.45, 0.45, 0.45], spread: [0.004, 0.004], tangle: 0.03, actor: [0.5, -0.04, 0.9] },
  { y: [0.54, 0.52, 0.52, 0.44], spread: [0.012, 0.03], tangle: 0.14, actor: [0.58, 0, 1.03] },
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixAll = <T extends number[]>(a: T, b: T, t: number) => a.map((v, i) => mix(v, b[i], t)) as T;

function start(film: HTMLElement) {
  const stage = film.querySelector<HTMLElement>('.stage')!;
  const actor = film.querySelector<HTMLElement>('.actor')!;
  const rail = film.querySelector<HTMLElement>('.rail')!;
  const pause = film.querySelector<HTMLButtonElement>('.pause')!;
  const scenes = [...film.querySelectorAll<HTMLElement>('.scene')];
  const back = film.querySelector<HTMLCanvasElement>('.back')!;
  const front = film.querySelector<HTMLCanvasElement>('.front')!;
  const ctxs = [back, front].map((c) => c.getContext('2d')!);
  const nodes: MapNode[] = JSON.parse(film.dataset.nodes!);
  const total = Number(film.dataset.total);
  const moving = document.documentElement.classList.contains('motion');
  const last = scenes.length - 1;

  let w = 0, h = 0, small = false, poses = wide;
  let at = 0, time = 4, before = 0, frame = 0, visible = true, paused = false;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  // Fixed seeds, so the picture is the same on every visit.
  const rnd = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  const dust = Array.from({ length: 70 }, (_, i) => ({ x: rnd(i), y: rnd(i + 200), r: 0.6 + rnd(i + 400) ** 4 * 15, v: 0.2 + rnd(i + 600), c: i % 3 }));

  const colours = ['242 196 133', '143 116 255', '148 228 238'];
  const sprites = colours.map((c) => {
    const s = document.createElement('canvas');
    s.width = s.height = 64;
    const g = s.getContext('2d')!;
    const fill = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    fill.addColorStop(0, 'rgb(255 255 255 / .95)');
    fill.addColorStop(0.18, `rgb(${c} / .6)`);
    fill.addColorStop(1, `rgb(${c} / 0)`);
    g.fillStyle = fill;
    g.fillRect(0, 0, 64, 64);
    return s;
  });

  function size() {
    w = stage.clientWidth;
    h = back.clientHeight;
    small = matchMedia('(max-width: 48rem), (max-aspect-ratio: 1/1)').matches;
    poses = small ? narrow : wide;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    for (const [i, c] of [back, front].entries()) {
      c.width = Math.round(w * ratio);
      c.height = Math.round(h * ratio);
      ctxs[i].setTransform(ratio, 0, 0, ratio, 0, 0);
    }
  }

  /** Where the page is: 0 to 3, resting for a while on each scene. */
  function target() {
    if (!moving) return 0;
    const room = film.offsetHeight - h;
    const raw = clamp(-film.getBoundingClientRect().top / room) * last;
    const n = Math.min(last - 1, Math.floor(raw));
    return n + smooth((raw - n - 0.2) / 0.6);
  }

  function draw() {
    const n = Math.min(last - 1, Math.floor(at));
    const f = at - n;
    const a = poses[n], b = poses[n + 1];
    const lift = small && h < 720 ? 0.05 : 0; // short phones need the lower half for words
    const y = mixAll(a.y, b.y, f).map((v) => v - lift), spread = mixAll(a.spread, b.spread, f);
    const tangle = mix(a.tangle, b.tangle, f), pos = mixAll(a.actor, b.actor, f);
    const mapOn = smooth(1 - Math.abs(at - 2) * 2.2);
    const beadsOn = smooth((at - 2.5) * 2.2);

    const wanted = actor.offsetWidth;
    actor.style.transform = `translate3d(${pos[0] * w - wanted / 2 - pointer.sx * 10}px, ${pos[1] * h - pointer.sy * 6}px, 0) scale(${pos[2]})`;
    for (const c of ctxs) { c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, h); c.globalCompositeOperation = 'lighter'; }

    for (const d of dust) {
      const x = ((d.x + time * 0.004 * d.v + at * 0.05 * d.v) % 1) * w;
      const dy = ((d.y - time * 0.006 * d.v + 10) % 1) * h;
      ctxs[0].globalAlpha = (d.r > 6 ? 0.11 : 0.5) * (0.6 + 0.4 * Math.sin(time * d.v + d.x * 20));
      ctxs[0].drawImage(sprites[d.c], x - d.r * 2 + pointer.sx * d.r, dy - d.r * 2, d.r * 4, d.r * 4);
    }

    // In scene 3 the strands split into two groups, one for each way a lead comes in and goes out.
    const fork = (t: number) => (1 - smooth(t / 0.24)) + smooth((t - 0.72) / 0.22);
    const mapH = h * (small ? 0.05 : 0.085);
    const centre = (t: number) => {
      const u = 1 - t;
      return (u * u * u * y[0] + 3 * u * u * t * y[1] + 3 * u * t * t * y[2] + t * t * t * y[3]) * h;
    };
    const point = (i: number, count: number, t: number): [number, number] => {
      const k = i / (count - 1) - 0.5;
      const gap = mix(spread[0], spread[1], t) * h * (1 + Math.sin(t * 7 + time * 0.25) * 0.35);
      const wave = Math.sin(t * (5 + rnd(i) * 7) + time * (0.35 + rnd(i + 9) * 0.3) + rnd(i + 30) * 6.28);
      const loose = tangle * h * (0.035 + 0.11 * (1 - t) * rnd(i + 50));
      const side = i % 2 ? 1 : -1;
      return [mix(-0.04, 1.04, t) * w, centre(t) + k * gap * 2 * Math.cos(t * 5 + time * 0.18 + k) + wave * loose + side * fork(t) * mapH * mapOn + pointer.sy * 6];
    };
    // 1 in front of the portrait, 0 behind it. The trail passes in front only below the chin, never across the face.
    const chin = actor.offsetTop + pos[1] * h + wanted * (0.45 + 0.24 * pos[2]);
    const near = (t: number) => Math.max(mapOn, smooth((centre(t) - chin) / (h * 0.1)));

    const count = small ? 16 : 30, steps = small ? 36 : 56;
    for (const [layer, c] of ctxs.entries()) {
      const g = c.createLinearGradient(0, 0, w, 0);
      for (let s = 0; s <= 12; s++) {
        const t = s / 12;
        const shade = t < 0.5 ? mixAll([242, 196, 133], [150, 116, 255], t * 2) : mixAll([150, 116, 255], [148, 228, 238], t * 2 - 1);
        const ends = smooth(t * 6) * smooth((1 - t) * 7);
        g.addColorStop(t, `rgb(${shade.map(Math.round).join(' ')} / ${(ends * (layer ? near(t) : 1 - near(t))).toFixed(3)})`);
      }
      c.strokeStyle = g;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      const trace = (i: number) => {
        c.beginPath();
        for (let s = 0; s <= steps; s++) { const [px, py] = point(i, count, s / steps); s ? c.lineTo(px, py) : c.moveTo(px, py); }
      };
      // A few wide, faint strokes make the glow.
      for (const i of [Math.floor(count / 2), Math.floor(count / 2) + 1]) {
        trace(i);
        for (const [width, alpha] of [[54, 0.035], [26, 0.06], [11, 0.1]]) { c.globalAlpha = alpha; c.lineWidth = width * (small ? 0.6 : 1); c.stroke(); }
      }
      for (let i = 0; i < count; i++) {
        trace(i);
        c.globalAlpha = mix(0.22 + rnd(i + 70) * 0.5, 0.16, mapOn);
        c.lineWidth = 0.7 + rnd(i + 80) * 1.3;
        c.stroke();
      }
      // Sparks that travel along single strands.
      for (let i = 0; i < 12; i++) {
        const t = (rnd(i + 90) + time * (0.03 + rnd(i + 95) * 0.04)) % 1;
        const [px, py] = point((i * 5) % count, count, t);
        const r = 5 + rnd(i + 99) * 9;
        c.globalAlpha = (layer ? near(t) : 1 - near(t)) * smooth(t * 8) * smooth((1 - t) * 8);
        c.drawImage(sprites[t < 0.33 ? 0 : t < 0.66 ? 1 : 2], px - r, py - r, r * 2, r * 2);
      }
    }

    const c = ctxs[1];
    if (mapOn > 0.01) {
      c.textAlign = 'center';
      for (const node of nodes) {
        const support = node.id === 'WF08' || node.id === 'WF09';
        // Narrow screens show the seven steps a lead passes through.
        if (support && small) continue;
        const x = mix(small ? 0.11 : 0.07, small ? 0.86 : 0.93, (node.x - 0.092) / 0.816) * w;
        const mid = centre(0.5);
        const ny = support ? mid + mapH * 1.35 : mid + ((node.y - 160 / 430) / (80 / 430)) * mapH;
        const r = small ? 5 : 8;
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = mapOn * (support ? 0.4 : 0.9);
        c.drawImage(sprites[2], x - r * 4, ny - r * 4, r * 8, r * 8);
        c.globalCompositeOperation = 'source-over';
        c.globalAlpha = mapOn;
        c.beginPath();
        c.arc(x, ny, r, 0, 7);
        c.fillStyle = support ? '#07070b' : '#d9f36b';
        c.fill();
        c.lineWidth = 1.5;
        c.strokeStyle = support ? '#a9a9b8' : '#07070b';
        c.stroke();
        c.font = `500 ${small ? 10.5 : 14}px "Inter Variable", system-ui, sans-serif`;
        c.lineWidth = 4;
        c.strokeStyle = 'rgb(7 7 11 / .75)';
        c.fillStyle = '#f5f5f2';
        const ly = ny + (small ? 20 : 30);
        c.strokeText(node.label, x, ly);
        c.fillText(node.label, x, ly);
      }
      c.globalCompositeOperation = 'lighter';
    }
    if (beadsOn > 0.01) {
      for (let i = 0; i < total; i++) {
        const t = mix(0.06, 0.94, total > 1 ? i / (total - 1) : 0.5);
        const shown = smooth(beadsOn * 2 - t);
        const x = mix(-0.04, 1.04, t) * w, by = centre(t) + pointer.sy * 6;
        const r = (small ? 9 : 17) * (0.85 + 0.15 * Math.sin(time * 1.4 + i));
        c.globalAlpha = shown;
        c.drawImage(sprites[t < 0.33 ? 0 : t < 0.66 ? 1 : 2], x - r, by - r, r * 2, r * 2);
      }
    }
  }

  let shownScene = 0;
  function tick(now: number) {
    frame = 0;
    const dt = Math.min(0.05, (now - before) / 1000 || 0.016);
    before = now;
    const goal = target();
    at += (goal - at) * (paused ? 1 : 1 - Math.exp(-dt * 7));
    if (Math.abs(goal - at) < 0.0005) at = goal;
    if (!paused) {
      time += dt;
      pointer.sx += (pointer.x - pointer.sx) * 0.05;
      pointer.sy += (pointer.y - pointer.sy) * 0.05;
    }
    const scene = Math.round(at);
    if (scene !== shownScene) {
      shownScene = scene;
      scenes.forEach((s, i) => { s.classList.toggle('on', i === scene); s.classList.toggle('past', i < scene); });
    }
    rail.style.setProperty('--p', String(Math.max(0.04, at / last)));
    draw();
    if (!paused) next();
  }
  const next = () => { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick); };

  size();
  addEventListener('resize', () => { size(); moving ? next() : draw(); });
  if (!moving) { draw(); return; }

  pause.hidden = false;
  pause.addEventListener('click', () => {
    paused = !paused;
    pause.textContent = paused ? 'Play motion' : 'Pause motion';
    next();
  });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; next(); }).observe(stage);
  addEventListener('scroll', next, { passive: true });
  document.addEventListener('visibilitychange', next);
  if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', (e) => { pointer.x = e.clientX / w - 0.5; pointer.y = e.clientY / h - 0.5; }, { passive: true });
  // Keyboard users who tab to a button in another scene are taken to that scene.
  scenes.forEach((s, i) => s.addEventListener('focusin', () => {
    if (i !== shownScene) scrollTo({ top: film.offsetTop + ((film.offsetHeight - h) * i) / last, behavior: 'instant' });
  }));
  next();
}

const film = document.querySelector<HTMLElement>('.film');
if (film) start(film);
export {};
