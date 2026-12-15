"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";

// The canvas holds a weathered version of the photo itself: every pixel is
// darkened and greened by an amount that follows the surfaces in the picture
// (sky stays clear, plants pick up little, walls and paving pick up most).
// Moving the pointer, or dragging on touch, washes the grime off the surface.
// This is a demonstration of the service, not a before/after of a real job.

const GX = 40;
const GY = 30;
const DONE_AT = 0.9;

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Props = {
  src: string;
  alt: string;
  sizes?: string;
  preload?: boolean;
  aspect?: string;
  className?: string;
  seed?: number;
  intro?: boolean;
  /** A real "before" photo of the same view. When given, it is what gets washed away, instead of generated grime. */
  dirtySrc?: string;
  /** Fill the parent (used as a section background) instead of sitting in its own framed box. */
  fill?: boolean;
  /** Vertical focus of the crop, 0 (top) to 1 (bottom). */
  focalY?: number;
};

export default function WashReveal({
  src,
  alt,
  sizes = "(min-width: 1024px) 55vw, 100vw",
  preload = false,
  aspect = "4 / 3",
  className = "",
  seed = 11,
  intro = true,
  dirtySrc,
  fill = false,
  focalY = 0.5,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const dirtyRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<Uint8Array>(new Uint8Array(GX * GY));
  const cleaned = useRef(0);
  const last = useRef<{ x: number; y: number } | null>(null);
  const down = useRef(false);
  const doneRef = useRef(false);
  const anim = useRef<number | null>(null);
  const paintedWidth = useRef(0);
  const introPlayed = useRef(false);

  const [ready, setReady] = useState(false);
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [touched, setTouched] = useState(false);
  const [coarse, setCoarse] = useState(false);

  const finish = useCallback(() => {
    doneRef.current = true;
    setDone(true);
    setPct(100);
    if (canvasRef.current) canvasRef.current.style.opacity = "0";
  }, []);

  const paint = useCallback(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const img = wrap.querySelector("img");
    if (!img || !img.complete || !img.naturalWidth) return;
    const dirty = dirtyRef.current;
    if (dirtySrc && (!dirty || !dirty.complete || !dirty.naturalWidth)) return;
    try {
      const rect = wrap.getBoundingClientRect();
      // Capped so the per-pixel pass stays quick on large screens.
      const scale = Math.min(Math.min(window.devicePixelRatio || 1, 2), (dirtySrc ? 2200 : 1100) / Math.max(1, rect.width));
      canvas.width = Math.max(1, Math.round(rect.width * scale));
      canvas.height = Math.max(1, Math.round(rect.height * scale));
      paintedWidth.current = rect.width;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      const W = canvas.width;
      const H = canvas.height;
      // Same crop as CSS object-fit: cover with the vertical focus applied.
      const crop = (el: HTMLImageElement) => {
        const ir = el.naturalWidth / el.naturalHeight;
        const cr = W / H;
        if (ir > cr) {
          const sw = el.naturalHeight * cr;
          return [(el.naturalWidth - sw) / 2, 0, sw, el.naturalHeight] as const;
        }
        const sh = el.naturalWidth / cr;
        return [0, (el.naturalHeight - sh) * focalY, el.naturalWidth, sh] as const;
      };
      const finishPaint = () => {
        gridRef.current.fill(0);
        cleaned.current = 0;
        doneRef.current = false;
        canvas.style.opacity = "1";
        setDone(false);
        setPct(0);
        setReady(true);
      };
      if (dirty) {
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
        const [dx, dy, dw, dh] = crop(dirty);
        ctx.drawImage(dirty, dx, dy, dw, dh, 0, 0, W, H);
        finishPaint();
        return;
      }
      const [sx, sy, sw, sh] = crop(img);

      // Where the grime sits: soft patches, finer mottling and vertical runoff streaks.
      const r = rng(seed);
      const layer = (cols: number, rows: number) => {
        const small = document.createElement("canvas");
        small.width = cols;
        small.height = rows;
        const sctx = small.getContext("2d")!;
        const d = sctx.createImageData(cols, rows);
        for (let i = 0; i < cols * rows; i++) {
          d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = Math.floor(r() * 256);
          d.data[i * 4 + 3] = 255;
        }
        sctx.putImageData(d, 0, 0);
        const big = document.createElement("canvas");
        big.width = W;
        big.height = H;
        const bctx = big.getContext("2d", { willReadFrequently: true })!;
        bctx.imageSmoothingEnabled = true;
        bctx.imageSmoothingQuality = "high";
        bctx.drawImage(small, 0, 0, W, H);
        return bctx.getImageData(0, 0, W, H).data;
      };
      const patches = layer(9, 7);
      const mottle = layer(44, 33);
      const fine = layer(Math.round(W / 5), Math.round(H / 5));
      const streaks = layer(Math.round(W / 3), 3);

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
      const frame = ctx.getImageData(0, 0, W, H);
      const px = frame.data;
      const step = (lo: number, hi: number, v: number) => {
        const t = Math.min(1, Math.max(0, (v - lo) / (hi - lo)));
        return t * t * (3 - 2 * t);
      };
      // Find the skyline: walk each column down from the top while the pixels still look like sky.
      const skyline = new Float32Array(W);
      for (let x = 0; x < W; x++) {
        let end = 0;
        let miss = 0;
        for (let y = 0; y < H; y++) {
          const j = (y * W + x) * 4;
          const lum = 0.299 * px[j] + 0.587 * px[j + 1] + 0.114 * px[j + 2];
          const skyish = (px[j + 2] > px[j] + 6 && px[j + 2] >= px[j + 1] - 4 && lum > 105) || (lum > 212 && px[j + 2] >= px[j]);
          if (skyish) {
            end = y;
            miss = 0;
          } else if (++miss > 3) break;
        }
        skyline[x] = end;
      }
      // Smooth it sideways so the edge of the grime is not jagged.
      const smooth = new Float32Array(W);
      const span = Math.max(2, Math.round(W / 160));
      for (let x = 0; x < W; x++) {
        let sum = 0;
        let count = 0;
        for (let k = -span; k <= span; k++) {
          const xx = x + k;
          if (xx >= 0 && xx < W) {
            sum += skyline[xx];
            count++;
          }
        }
        smooth[x] = sum / count;
      }
      const feather = Math.max(4, H / 60);
      for (let i = 0; i < px.length; i += 4) {
        const p = i >> 2;
        const col = p % W;
        const row = (p - col) / W;
        const R = px[i];
        const G = px[i + 1];
        const B = px[i + 2];
        const lum = 0.299 * R + 0.587 * G + 0.114 * B;
        // Sky does not get dirty; lawns and shrubs only a little.
        const sky = Math.max(1 - step(0, feather, row - smooth[col]), step(4, 30, B - Math.max(R, G)) * step(100, 165, lum));
        const plant = step(6, 26, G - Math.max(R, B));
        const surface = (1 - sky) * (1 - 0.65 * plant);
        const patch = patches[i] / 255;
        const n = 0.52 * patch + 0.26 * (mottle[i] / 255) + 0.1 * (fine[i] / 255) + 0.24 * step(0.6, 0.95, streaks[i] / 255) * patch * (1 - plant);
        const g = surface * Math.min(1, Math.max(0, 0.1 + 1.3 * n));
        // Darken and green the surface, keeping its texture, then lay a thin film over it.
        let r2 = R * (1 - 0.44 * g);
        let g2 = G * (1 - 0.38 * g);
        let b2 = B * (1 - 0.6 * g);
        const film = 0.2 * g;
        r2 += (70 - r2) * film;
        g2 += (80 - g2) * film;
        b2 += (46 - b2) * film;
        const l2 = 0.299 * r2 + 0.587 * g2 + 0.114 * b2;
        const flat = 0.28 * g;
        px[i] = r2 + (l2 - r2) * flat;
        px[i + 1] = g2 + (l2 - g2) * flat;
        px[i + 2] = b2 + (l2 - b2) * flat;
      }
      ctx.putImageData(frame, 0, 0);
      gridRef.current.fill(0);
      cleaned.current = 0;
      doneRef.current = false;
      canvas.style.opacity = "1";
      setDone(false);
      setPct(0);
    } catch {
      // If drawing fails the clean photo still shows.
    }
    setReady(true);
  }, [seed, dirtySrc, focalY]);

  const washAt = useCallback(
    (x: number, y: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || doneRef.current) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const k = canvas.width / w;
      const rad = Math.max(20, w * 0.055);
      const from = last.current ?? { x, y };
      // A soft-edged spray stamped along the path, so grime lifts at the edges first.
      ctx.globalCompositeOperation = "destination-out";
      const dist = Math.hypot(x - from.x, y - from.y);
      const stamps = Math.max(1, Math.ceil(dist / (rad / 3)));
      for (let s = 0; s <= stamps; s++) {
        const sx = (from.x + ((x - from.x) * s) / stamps) * k;
        const sy = (from.y + ((y - from.y) * s) / stamps) * k;
        const spray = ctx.createRadialGradient(sx, sy, 0, sx, sy, rad * 1.15 * k);
        spray.addColorStop(0, "rgba(0,0,0,0.9)");
        spray.addColorStop(0.55, "rgba(0,0,0,0.75)");
        spray.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = spray;
        ctx.beginPath();
        ctx.arc(sx, sy, rad * 1.15 * k, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      const cw = w / GX;
      const ch = h / GY;
      const steps = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / (rad / 2)));
      const grid = gridRef.current;
      for (let s = 0; s <= steps; s++) {
        const px = from.x + ((x - from.x) * s) / steps;
        const py = from.y + ((y - from.y) * s) / steps;
        const gx0 = Math.max(0, Math.floor((px - rad) / cw));
        const gx1 = Math.min(GX - 1, Math.floor((px + rad) / cw));
        const gy0 = Math.max(0, Math.floor((py - rad) / ch));
        const gy1 = Math.min(GY - 1, Math.floor((py + rad) / ch));
        for (let gy = gy0; gy <= gy1; gy++) {
          for (let gx = gx0; gx <= gx1; gx++) {
            const i = gy * GX + gx;
            if (grid[i]) continue;
            if (Math.hypot((gx + 0.5) * cw - px, (gy + 0.5) * ch - py) <= rad * 0.9) {
              grid[i] = 1;
              cleaned.current++;
            }
          }
        }
      }
      last.current = { x, y };
      const frac = cleaned.current / (GX * GY);
      setPct(Math.round(frac * 100));
      // As a background, part of the photo sits under the page content and cannot be reached.
      if (frac >= (fill ? 0.62 : DONE_AT)) finish();
    },
    [finish, fill],
  );

  const stopAnim = () => {
    if (anim.current) cancelAnimationFrame(anim.current);
    anim.current = null;
  };

  // Plays a path of points over `ms` milliseconds.
  const playPath = useCallback(
    (pts: { x: number; y: number }[], ms: number, onEnd?: () => void) => {
      stopAnim();
      last.current = null;
      const start = performance.now();
      let idx = 0;
      const tick = (t: number) => {
        const target = Math.min(pts.length - 1, Math.floor(((t - start) / ms) * (pts.length - 1)));
        while (idx <= target) {
          washAt(pts[idx].x, pts[idx].y);
          idx++;
        }
        if (idx < pts.length && !doneRef.current) anim.current = requestAnimationFrame(tick);
        else {
          last.current = null;
          anim.current = null;
          onEnd?.();
        }
      };
      anim.current = requestAnimationFrame(tick);
    },
    [washAt],
  );

  const washAll = () => {
    const c = canvasRef.current;
    if (!c) return;
    setTouched(true);
    const w = c.clientWidth;
    const h = c.clientHeight;
    const rad = Math.max(20, w * 0.055);
    const pts: { x: number; y: number }[] = [];
    let row = 0;
    for (let y = rad * 0.8; y < h + rad; y += rad * 1.5, row++) {
      for (let i = 0; i <= 24; i++) {
        const f = row % 2 ? 1 - i / 24 : i / 24;
        pts.push({ x: -rad + f * (w + rad * 2), y });
      }
    }
    playPath(pts, 1800);
  };

  const reset = () => {
    stopAnim();
    setTouched(true);
    last.current = null;
    paint();
  };

  useEffect(() => {
    if (!dirtySrc) return;
    const el = new window.Image();
    el.decoding = "async";
    el.onload = () => paint();
    el.src = dirtySrc;
    dirtyRef.current = el;
    return () => {
      el.onload = null;
      dirtyRef.current = null;
    };
  }, [dirtySrc, paint]);

  useEffect(() => {
    const wrap = wrapRef.current;
    // Deferred a frame: the photo may already be cached and loaded before hydration.
    const first = requestAnimationFrame(() => {
      setCoarse(window.matchMedia("(pointer: coarse)").matches);
      const img = wrap?.querySelector("img");
      if (img?.complete && img.naturalWidth) paint();
    });
    const ro = new ResizeObserver(() => {
      const w = wrap?.getBoundingClientRect().width ?? 0;
      if (Math.abs(w - paintedWidth.current) > 40 && !doneRef.current) paint();
    });
    if (wrap) ro.observe(wrap);
    return () => {
      cancelAnimationFrame(first);
      ro.disconnect();
      stopAnim();
    };
  }, [paint]);

  // One demonstration pass the first time the photo scrolls into view.
  useEffect(() => {
    if (!ready || !intro || introPlayed.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || introPlayed.current) return;
        introPlayed.current = true;
        io.disconnect();
        const c = canvasRef.current;
        if (!c) return;
        const w = c.clientWidth;
        const h = c.clientHeight;
        const pts = Array.from({ length: 40 }, (_, i) => ({
          x: w * 0.06 + (w * 0.5 * i) / 39,
          y: h * 0.62 - Math.sin((i / 39) * Math.PI) * h * 0.08,
        }));
        window.setTimeout(() => playPath(pts, 900), 500);
      },
      { threshold: 0.5 },
    );
    io.observe(wrap);
    return () => io.disconnect();
  }, [ready, intro, playPath]);

  const local = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  return (
    <figure className={fill ? `absolute inset-0 ${className}` : className}>
      <div ref={wrapRef} className={fill ? "absolute inset-0 overflow-hidden bg-panel" : "relative overflow-hidden bg-panel"} style={fill ? undefined : { aspectRatio: aspect }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          loading={preload ? "eager" : "lazy"}
          className={`object-cover transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
          style={{ objectPosition: `50% ${focalY * 100}%` }}
          onLoad={paint}
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 size-full cursor-crosshair touch-pan-y transition-opacity duration-700"
          onPointerDown={(e) => {
            down.current = true;
            last.current = null;
            setTouched(true);
            stopAnim();
            const p = local(e);
            washAt(p.x, p.y);
          }}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse" && !down.current) return;
            if (!touched) setTouched(true);
            const p = local(e);
            washAt(p.x, p.y);
          }}
          onPointerUp={() => {
            down.current = false;
            last.current = null;
          }}
          onPointerCancel={() => {
            down.current = false;
            last.current = null;
          }}
          onTouchMove={(e) => {
            // Fires while the page scrolls under a finger, so swiping or scrolling across the photo washes it.
            const rect = e.currentTarget.getBoundingClientRect();
            const t = e.touches[0];
            if (!t) return;
            if (!touched) setTouched(true);
            stopAnim();
            washAt(t.clientX - rect.left, t.clientY - rect.top);
          }}
          onTouchEnd={() => {
            last.current = null;
          }}
          onPointerLeave={() => {
            last.current = null;
          }}
        />
        {ready && !touched && !done ? (
          <span className={`pointer-events-none absolute ${fill ? "right-4 top-4" : "left-4 top-4"} flex items-center gap-2 rounded-sm bg-base px-3 py-2 text-[0.88rem] font-semibold text-snow`}>
            <Icon name="drop" className="size-4 text-snow" strokeWidth={2} />
            {coarse ? "Drag across the photo to wash it" : "Move across the photo to wash it"}
          </span>
        ) : null}
        {done ? (
          <span className={`pointer-events-none absolute ${fill ? "right-4 top-4" : "left-4 top-4"} flex items-center gap-2 rounded-sm bg-navy px-3 py-2 text-[0.88rem] font-semibold text-white`}>
            <Icon name="check" className="size-4" strokeWidth={2.4} />
            Clean. That&apos;s the idea.
          </span>
        ) : null}
      </div>
      <figcaption className={fill ? "absolute bottom-4 right-4 z-10 hidden w-[min(24rem,calc(100%-2rem))] flex-wrap items-center gap-x-4 gap-y-1 bg-base px-4 py-2 sm:flex" : "flex flex-wrap items-center gap-x-5 gap-y-3 border-x border-b border-line bg-base px-4 py-3"}>
        <span className="flex min-w-[11rem] flex-1 items-center gap-3 text-[0.9rem] font-semibold text-snow">
          <span className="w-[5.5rem] shrink-0 tabular-nums">Clean: {pct}%</span>
          <span className="relative h-1.5 flex-1 bg-navy-tint" aria-hidden="true">
            <span className="absolute inset-y-0 left-0 bg-navy transition-[width] duration-150" style={{ width: `${pct}%` }} />
          </span>
        </span>
        <span className="flex gap-2">
          {!done ? (
            <button type="button" onClick={washAll} className="rounded-md px-3 py-2 text-[0.9rem] font-semibold text-snow underline underline-offset-4 hover:text-snow">
              Wash it for me
            </button>
          ) : null}
          <button type="button" onClick={reset} className="flex items-center gap-1.5 rounded-md px-3 py-2 text-[0.9rem] font-semibold text-snow hover:text-snow">
            <Icon name="redo" className="size-4" strokeWidth={2} /> {done ? "Make it dirty again" : "Start over"}
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
