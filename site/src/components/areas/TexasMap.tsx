"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "../Icon";
import { cities, metros, texasOutline, type MetroKey } from "@/lib/cities";

const K = 40;
const px = (lon: number) => (lon + 106.9) * 0.857 * K;
const py = (lat: number) => (36.75 - lat) * K;
const FULL: [number, number, number, number] = [0, 0, 470, 445];

function boxFor(key: MetroKey): [number, number, number, number] {
  if (key === "other") return FULL;
  const list = cities.filter((c) => c.metro === key);
  const xs = list.map((c) => px(c.lon));
  const ys = list.map((c) => py(c.lat));
  const pad = 16;
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  let w = Math.max(...xs) - Math.min(...xs) + pad * 2 + 30; // extra room for labels on the right
  let h = Math.max(...ys) - Math.min(...ys) + pad * 2;
  const ar = FULL[2] / FULL[3];
  if (w / h > ar) h = w / ar;
  else w = h * ar;
  return [cx - w / 2 + 10, cy - h / 2, w, h];
}

export default function TexasMap() {
  const [metro, setMetro] = useState<MetroKey | null>(null);
  const [vb, setVb] = useState(FULL);
  const [hover, setHover] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const vbRef = useRef(FULL);
  const raf = useRef<number | null>(null);

  const outline = useMemo(() => texasOutline.map(([lat, lon], i) => `${i ? "L" : "M"}${px(lon).toFixed(1)} ${py(lat).toFixed(1)}`).join(" ") + " Z", []);

  useEffect(() => {
    const target = metro ? boxFor(metro) : FULL;
    const from = vbRef.current;
    const start = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (raf.current) cancelAnimationFrame(raf.current);
    const tick = (t: number) => {
      const p = reduce ? 1 : Math.min(1, (t - start) / 550);
      const e = 1 - Math.pow(1 - p, 3);
      const cur = from.map((v, i) => v + (target[i] - v) * e) as [number, number, number, number];
      vbRef.current = cur;
      setVb(cur);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [metro]);

  const scale = vb[2] / FULL[2]; // 1 at state level, smaller when zoomed in
  const zoomed = metro !== null && metro !== "other";
  const q = query.trim().toLowerCase();
  const visible = cities.filter((c) => (!q || c.name.toLowerCase().includes(q)) && (!metro || c.metro === metro));
  const bigMetros = metros.filter((m) => m.key !== "other");

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
      <div>
        <div className="relative bg-panel">
          <svg viewBox={vb.map((v) => v.toFixed(2)).join(" ")} className="block w-full" role="img" aria-label="Map of Texas showing the cities we serve">
            <path d={outline} fill="#121b2e" stroke="#f4f5f7" strokeWidth={1.6 * scale} strokeLinejoin="round" />
            {/* City dots */}
            {cities.map((c) => {
              const show = zoomed ? c.metro === metro : c.metro === "other" || metro === "other";
              if (!show && !(q && c.name.toLowerCase().includes(q))) return null;
              const on = hover === c.name;
              return (
                <g key={c.name} onMouseEnter={() => setHover(c.name)} onMouseLeave={() => setHover(null)}>
                  <circle cx={px(c.lon)} cy={py(c.lat)} r={(on ? 6 : 4) * scale} fill={on ? "#b22234" : "#f4f5f7"} />
                  <text
                    x={px(c.lon) + 8 * scale}
                    y={py(c.lat) + 4 * scale}
                    fontSize={11 * scale}
                    fontWeight={600}
                    fill="#f4f5f7"
                    stroke="#0b1220"
                    strokeWidth={3 * scale}
                    paintOrder="stroke"
                  >
                    {c.name}
                  </text>
                </g>
              );
            })}
            {/* Metro bubbles at state level */}
            {!zoomed
              ? bigMetros.map((m) => {
                  const n = cities.filter((c) => c.metro === m.key).length;
                  return (
                    <g key={m.key} role="button" tabIndex={0} aria-label={`${m.name}: ${n} cities. Zoom in.`} className="cursor-pointer" onClick={() => setMetro(m.key)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setMetro(m.key)}>
                      <circle cx={px(m.lon)} cy={py(m.lat)} r={17 * scale} fill="#b22234" />
                      <text x={px(m.lon)} y={py(m.lat) + 5 * scale} textAnchor="middle" fontSize={14 * scale} fontWeight={700} fill="#fff">
                        {n}
                      </text>
                      <text
                        x={px(m.lon) + (m.key === "dfw" ? 0 : -22) * scale}
                        y={py(m.lat) + (m.key === "dfw" ? -23 : 4) * scale}
                        textAnchor={m.key === "dfw" ? "middle" : "end"} fontSize={12 * scale} fontWeight={700} fill="#f4f5f7" stroke="#0b1220" strokeWidth={3.5 * scale} paintOrder="stroke">
                        {m.name}
                      </text>
                    </g>
                  );
                })
              : null}
          </svg>
          {metro ? (
            <button type="button" onClick={() => setMetro(null)} className="absolute left-3 top-3 flex items-center gap-2 rounded-md border-2 border-snow bg-base px-3 py-2 text-[0.9rem] font-semibold text-snow hover:bg-navy-tint">
              <Icon name="arrow" className="size-4 rotate-180" strokeWidth={2.2} /> All of Texas
            </button>
          ) : (
            <p className="absolute left-3 top-3 bg-base px-3 py-2 text-[0.88rem] font-semibold text-snow">Tap a red circle to zoom in</p>
          )}
        </div>
        <div role="group" aria-label="Region" className="mt-4 flex flex-wrap gap-2">
          {metros.map((m) => (
            <button key={m.key} type="button" aria-pressed={metro === m.key} onClick={() => setMetro(metro === m.key ? null : m.key)} className="choice min-h-11 px-3 text-[0.9rem]">
              {m.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="city-search" className="font-semibold text-snow">
          Find your city
        </label>
        <div className="relative mt-2">
          <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input id="city-search" className="field pl-10" placeholder="Start typing a city" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <p className="mt-3 text-[0.92rem] text-muted" aria-live="polite">
          {visible.length} {visible.length === 1 ? "city" : "cities"}
          {metro ? ` in ${metros.find((m) => m.key === metro)?.name}` : " listed"}. We book jobs everywhere in Texas, listed or not.
        </p>
        <ul className="mt-4 grid max-h-[26rem] grid-cols-2 content-start gap-x-6 overflow-y-auto border-t-2 border-snow sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          {visible.map((c) => (
            <li key={c.name} onMouseEnter={() => setHover(c.name)} onMouseLeave={() => setHover(null)} className={`border-b border-line py-2.5 text-[0.97rem] ${hover === c.name ? "text-snow" : "text-snow"}`}>
              {/* City pages are not built yet; names become links when `published` is switched on. */}
              {c.published ? (
                <Link href={`/${c.slug}`} className="font-semibold underline underline-offset-4">
                  {c.name}
                </Link>
              ) : (
                <span className="font-semibold">{c.name}</span>
              )}
            </li>
          ))}
          {visible.length === 0 ? <li className="col-span-full py-4 text-ink/80">Not on the list, but we still cover it. Check your ZIP code below.</li> : null}
        </ul>
      </div>
    </div>
  );
}
