import * as T from "three";
import { clamp, createKit, ease, mix, V, type SceneSet, type Washer } from "./kit";
import { frontYard } from "./sets/front";
import { backYard } from "./sets/back";
import { shopRow } from "./sets/shops";
import { townModel } from "./sets/towns";
import type { FilmScript, Shot } from "./scripts";

const SETS = { front: frontYard, back: backYard, shops: shopRow, towns: townModel };

export type Film = {
  /** Which surfaces are clean on a shot that hands control to the page. */
  setPicked: (groups: string[]) => void;
  /** Run the wash on these surfaces again, from dirty to clean. */
  rewash: (groups: string[]) => void;
  /** Put all the dirt back, for a visitor to wash off. */
  soil: () => void;
  /** Jump the camera to one of the script's `extras`, or back to the scroll position. */
  setFocus: (key: string | null) => void;
  dispose: () => void;
};

type Options = {
  root: HTMLElement; // holds the sticky stage and the sections marked data-shot
  host: HTMLElement; // the canvas goes in here
  guide: HTMLElement | null; // the hand that shows how to wash, moved with the idle jet
  script: FilmScript;
  onReady: () => void;
  onTouched: () => void;
};

export function startFilm({ root, host, guide, script, onReady, onTouched }: Options): Film | null {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "display:block;width:100%;height:100%";
  let R: T.WebGLRenderer;
  try {
    R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  host.appendChild(canvas);
  R.shadowMap.enabled = true;
  R.shadowMap.type = window.innerWidth < 700 ? T.PCFShadowMap : T.PCFSoftShadowMap;
  R.shadowMap.autoUpdate = false;
  R.toneMapping = T.ACESFilmicToneMapping;
  R.toneMappingExposure = 1.08;

  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(36, 1, 0.1, 400);
  const k = createKit(scene, script);
  const set: SceneSet = SETS[script.set](k);
  k.settle();
  const { jet, man, worker, washers, U } = k;
  const sections = [...root.querySelectorAll<HTMLElement>("[data-shot]")];
  const gauges = sections.map((s) => s.querySelector<HTMLElement>("[data-gauge]"));
  const shots = sections.map((s) => script.shots[s.dataset.shot!]);
  const wipes: Record<string, number> = {};
  for (const w of washers) wipes[w.userData.group] = w.userData.wipe = script.clean?.includes(w.userData.group) ? 1 : 0;

  let W = 1;
  let H = 1;
  let ratio = 1;
  let picked = new Set<string>();
  let focus: string | null = null;
  let live = 0; // the shot on screen
  let dirty = true;
  let shown = true;
  let stopped = false;

  const wide = () => W / H > 1;
  function size() {
    W = Math.max(1, host.clientWidth);
    H = Math.max(1, host.clientHeight);
    R.setPixelRatio(ratio);
    R.setSize(W, H, false);
    cam.aspect = W / H;
    cam.fov = wide() ? 36 : 58;
    k.pointScale.value = (H * ratio) / (2 * Math.tan((cam.fov * Math.PI) / 360));
    dirty = true;
  }
  ratio = Math.min(window.devicePixelRatio, window.innerWidth < 700 ? 1.5 : 1.75);

  // ---------- Washing by hand ----------
  const ray = new T.Raycaster();
  const ptr = new T.Vector2();
  let handAt = -1e9;
  let strokes = 0;
  const handAllowed = () => !focus && Boolean(shots[live]?.hands);
  function paint(e: PointerEvent) {
    if ((e.target as Element).closest?.("a,button,input,select,textarea,[data-solid]")) return;
    const b = canvas.getBoundingClientRect();
    ptr.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    if (!handAllowed()) return;
    ray.setFromCamera(ptr, cam);
    const hit = ray.intersectObjects(washers, false)[0];
    if (!hit?.uv || !hit.face) return;
    k.spot(hit.object as Washer, hit.uv.x, hit.uv.y, script.brush ?? 0.75, 0.75);
    jet.goal.copy(hit.point);
    jet.normal.copy(hit.face.normal).transformDirection(hit.object.matrixWorld);
    if (jet.normal.dot(cam.position.clone().sub(hit.point)) < 0) jet.normal.negate();
    handAt = performance.now();
    if (++strokes === 14) onTouched();
  }
  root.addEventListener("pointermove", paint, { passive: true });
  root.addEventListener("pointerdown", paint, { passive: true });
  // Holding a finger down washes; it must not open the phone's copy or save menu.
  const noMenu = (e: Event) => {
    if (window.matchMedia("(pointer: coarse)").matches && !(e.target as Element).closest?.("a,input")) e.preventDefault();
  };
  root.addEventListener("contextmenu", noMenu);

  // ---------- Aim: a point sweeping across a surface at its current clean line ----------
  const local = V();
  function sweep(w: Washer, u: number, v: number) {
    const [sx, sy] = [(w.geometry as T.PlaneGeometry).parameters.width, (w.geometry as T.PlaneGeometry).parameters.height];
    w.updateWorldMatrix(true, false);
    jet.goal.copy(w.localToWorld(local.set((u - 0.5) * sx, (v - 0.5) * sy, 0)));
    jet.normal.set(0, 0, 1).transformDirection(w.matrixWorld);
  }

  // ---------- Camera ----------
  const viewOf = (s: Shot) => (!wide() && s.phone) || s.view;
  const manOf = (s: Shot) => (!wide() && s.phoneMan) || s.man;
  const shiftX = (s: Shot) => (wide() ? (s.shift ?? 0) : 0);
  const shiftY = (s: Shot) => (wide() ? (s.lift ?? 0) : (s.phoneLift ?? 0.17));
  const p = V();
  const l = V();
  const cp = V();
  const cl = V();
  const tmp = V();
  const off = { x: 0, y: 0 };
  let first = true;

  function aim(dt: number, tops: number[], heights: number[]) {
    let i = 0;
    for (let n = 1; n < shots.length; n++) if (tops[n] <= H) i = n;
    const t = i ? ease(clamp((H - tops[i]) / (H * 0.95))) : 0;
    let a = shots[Math.max(0, i - 1)];
    let b = shots[i];
    let at = t;
    if (focus && script.extras?.[focus]) {
      a = b = script.extras[focus];
      at = 1;
    }
    const [ap, al] = viewOf(a);
    const [bp, bl] = viewOf(b);
    p.fromArray(ap).lerp(tmp.fromArray(bp), at);
    l.fromArray(al).lerp(tmp.fromArray(bl), at);
    if (i && !focus) p.x += (clamp(-tops[i] / heights[i]) - 0.3) * (shots[i].drift ?? 1.6) * (i % 2 ? 1 : -1);

    const ease3 = first || calm ? 1 : 1 - Math.exp(-dt * (focus ? 3.2 : 5.5));
    const A = manOf(a);
    const B = manOf(b);
    const before = man.position.x + man.position.z + man.rotation.y;
    const mx = mix(A[0], B[0], at);
    const mz = mix(A[1], B[1], at);
    const my = mix(A[2], B[2], at);
    if (script.extras) {
      man.position.x += (mx - man.position.x) * ease3;
      man.position.z += (mz - man.position.z) * ease3;
      man.rotation.y += (my - man.rotation.y) * ease3;
      man.position.y = 0;
    } else {
      man.position.set(mx, script.ground ?? 0, mz);
      man.rotation.y = my;
    }
    if (Math.abs(man.position.x + man.position.z + man.rotation.y - before) > 1e-4) dirty = true;

    cp.lerp(p, ease3);
    cl.lerp(l, ease3);
    off.x += (mix(shiftX(a), shiftX(b), at) - off.x) * ease3;
    off.y += (mix(shiftY(a), shiftY(b), at) - off.y) * ease3;
    first = false;
    cam.position.copy(cp);
    if (!calm && W > 700) {
      cam.position.x += ptr.x * 0.35;
      cam.position.y += ptr.y * 0.18;
    }
    cam.lookAt(cl);
    cam.setViewOffset(W, H, off.x * W, off.y * H, W, H);
    cam.updateProjectionMatrix();
  }

  // ---------- The crew member: walks when his spot moves, otherwise faces what he's washing ----------
  const lastSpot = V(1e9);
  const travel = V();
  const target = V();
  const house = V();
  let shadowAt = 0;
  let stance = 0;
  function crew(dt: number, now: number) {
    man.updateMatrixWorld(true);
    const here = worker.root.getWorldPosition(tmp);
    travel.subVectors(here, lastSpot);
    if (lastSpot.x > 1e8 || travel.length() > 3) travel.set(0, 0, 0);
    lastSpot.copy(here);
    house.set(here.x + 0.6, here.y, here.z - 5);
    worker.root.worldToLocal(house);
    const size = worker.root.scale.x;
    travel.applyAxisAngle(V(0, 1, 0), -man.rotation.y).divideScalar(size);
    worker.root.worldToLocal(target.copy(jet.at));
    worker.pose(dt, U.time.value, jet.want ? target : null, travel, Math.atan2(house.x, house.z), calm);
    if (Math.abs(worker.stance() - stance) > 0.05 && now - shadowAt > 90) {
      stance = worker.stance();
      shadowAt = now;
      dirty = true;
    }
  }

  // ---------- Frame ----------
  let raf = 0;
  let warm = false;
  let last = performance.now();
  let dusk = shots[0]?.dusk ? 1 : 0;
  let idleT = 0;
  let wasPicking = false;
  let slow = 16;
  let frames = 0;
  let judgeAt = 0;
  let settled = false;
  const sharpest = ratio;
  k.setDusk(dusk);

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const raw = now - last;
    const dt = Math.min(0.05, raw / 1000);
    last = now;
    if (stopped || !warm || !shown || document.hidden || document.documentElement.dataset.cover) return;

    // Drop the resolution if the device can't keep up, rather than let the page stutter.
    if (++frames > 40 && raw < 250 && !settled) {
      slow = slow * 0.92 + raw * 0.08;
      if (!judgeAt) judgeAt = now + 600;
      if (now > judgeAt && slow > 21) {
        judgeAt = now + 900;
        if (ratio > 0.85) ratio = Math.max(0.85, ratio * 0.8);
        else {
          // Still a steady 30 a second at the lowest setting: the phone is saving power, so blur buys nothing.
          settled = true;
          if (slow > 31 && slow < 35.5) ratio = Math.max(ratio, sharpest * 0.8);
        }
        size();
      }
    }

    if (!calm) U.time.value += dt;
    const base = host.getBoundingClientRect().top;
    const rects = sections.map((s) => s.getBoundingClientRect());
    const tops = rects.map((r) => r.top - base);
    const heights = rects.map((r) => r.height);
    aim(dt, tops, heights);

    live = 0;
    for (let i = 1; i < shots.length; i++) if (tops[i] <= H * 0.65) live = i;
    const shot = shots[live];
    const picking = Boolean(shot.picker) || Boolean(focus);

    // What every surface should look like at this scroll position.
    const want: Record<string, number> = { ...Object.fromEntries((script.clean ?? []).map((g) => [g, 1])) };
    let auto: [Washer, number] | null = null;
    shots.forEach((s, i) => {
      const q = i ? clamp((H * 0.1 - tops[i]) / Math.max(heights[i] - H * 1.05, H * 0.5)) : 0;
      if (gauges[i]) gauges[i]!.style.transform = `scaleX(${q})`;
      if (!s.wash) return;
      const [from, to] = s.range ?? [0, 1];
      if (i === 0 || q > 0) want[s.wash] = mix(from, to, q);
      if (i === live && q > 0.01 && q < 0.985 && !s.dry && set.leads[s.wash]) auto = [set.leads[s.wash], want[s.wash]];
    });
    if (shot.spray && !auto && set.leads[shot.spray]) auto = [set.leads[shot.spray], 0.5];

    for (const w of washers) {
      const d = w.userData;
      const goal = picking ? (picked.has(d.group) ? 1 : (script.clean ?? []).includes(d.group) ? 1 : 0) : (want[d.group] ?? 0);
      const step = picking ? clamp(goal - d.wipe, -dt * 1.1, dt * 1.1) : (goal - d.wipe) * Math.min(1, dt * 8);
      d.wipe = calm ? goal : d.wipe + step;
      d.wipeU.value = wipes[d.group] = d.wipe;
      if (picking && goal && w === set.leads[d.group] && d.wipe > 0.02 && d.wipe < 0.98) auto = [w, d.wipe];
    }
    // A picker has to be able to show a surface dirty again, so hand-painted spots go when it starts.
    if (picking && !wasPicking) k.clearSpots();
    wasPicking = picking;

    const t = U.time.value;
    const hand = now - handAt < 420;
    let showing = false;
    if (hand) jet.want = 1;
    else if (auto) {
      const [w, q] = auto as [Washer, number];
      sweep(w, 0.5 + (wide() ? 0.42 : 0.2) * Math.sin(t * 2.3), clamp(1 - q * 1.02, 0.02, 0.98));
      jet.want = 1;
    } else if (live === 0 && shot.idle && !calm && strokes < 14) {
      // Before anyone touches it he starts by himself, so the first screen explains itself.
      const { on, u, v } = shot.idle;
      const w = set.leads[on];
      const su = u[0] + (u[1] - u[0]) * (0.5 + 0.5 * Math.sin(t * 1.5));
      const sv = v[0] + (v[1] - v[0]) * (0.5 + 0.5 * Math.sin(t * 0.4));
      sweep(w, su, sv);
      jet.want = 1;
      showing = handAllowed();
      idleT += dt;
      if (idleT > 0.05 && t > 0.5) {
        idleT = 0;
        k.spot(w, su, sv, 0.7, 0.4);
      }
    } else jet.want = 0;
    if (guide) {
      guide.style.opacity = showing ? "1" : "0";
      if (showing) {
        tmp.copy(jet.goal).project(cam);
        guide.style.transform = `translate(${(tmp.x + 1) * 0.5 * W}px, ${(1 - tmp.y) * 0.5 * H}px)`;
      }
    }
    crew(dt, now);
    k.flow(calm ? 0.016 : dt);

    const e = (focus ? script.extras?.[focus]?.dusk : shot.dusk) ? 1 : 0;
    dusk += (e - dusk) * (calm ? 1 : Math.min(1, dt * 1.6));
    k.setDusk(dusk);
    set.update?.(t, wipes);

    // On phones his shadow follows him every other frame.
    if (dirty && (W > 700 || frames % 2 || frames < 4)) {
      R.shadowMap.needsUpdate = true;
      dirty = false;
    }
    R.render(scene, cam);
    if (frames === 1) for (const o of unseen) o.frustumCulled = true;
    if (frames === 2) onReady();
  }

  const ro = new ResizeObserver(size);
  ro.observe(host);
  const io = new IntersectionObserver(([x]) => (shown = x.isIntersecting));
  io.observe(host);
  canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
  size();
  // Everything is compiled and sent to the graphics chip behind the still picture, so no part of the page
  // pauses to load when the camera first reaches it.
  const unseen: T.Object3D[] = [];
  scene.traverse((o) => {
    if (o.frustumCulled) unseen.push(o);
    o.frustumCulled = false;
  });
  R.compileAsync(scene, cam)
    .catch(() => {})
    .then(() => (warm = true));
  raf = requestAnimationFrame(frame);

  return {
    setPicked: (g) => (picked = new Set(g)),
    rewash(groups) {
      for (const w of washers) if (groups.includes(w.userData.group)) w.userData.wipe = 0;
    },
    soil() {
      picked = new Set();
      k.clearSpots();
    },
    setFocus: (key) => (focus = key),
    dispose() {
      if (stopped) return;
      stopped = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener("pointermove", paint);
      root.removeEventListener("pointerdown", paint);
      root.removeEventListener("contextmenu", noMenu);
      scene.traverse((o) => {
        const m = o as T.Mesh;
        m.geometry?.dispose();
        for (const mat of [m.material].flat()) {
          if (!mat) continue;
          (mat as T.MeshStandardMaterial).map?.dispose();
          mat.dispose();
        }
      });
      k.noise.dispose();
      for (const w of washers) w.userData.mask.dispose();
      R.dispose();
      R.forceContextLoss();
      canvas.remove();
    },
  };
}
