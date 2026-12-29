"use client";

import { useState } from "react";
import Icon from "../Icon";

type Level = 1 | 2 | 3;

const zones: { level: Level; name: string; method: string; body: string }[] = [
  { level: 1, name: "Low", method: "Soft wash", body: "Close to garden-hose pressure. The cleaning solution does the work." },
  { level: 2, name: "Reduced", method: "Reduced pressure", body: "Enough to lift dirt from wood and stone without marking it." },
  { level: 3, name: "Full", method: "Pressure wash", body: "For hard surfaces that can take it, like concrete." },
];

const surfaces: { name: string; min: Level; max: Level }[] = [
  { name: "Shingle roof", min: 1, max: 1 },
  { name: "Vinyl siding", min: 1, max: 1 },
  { name: "Stucco", min: 1, max: 1 },
  { name: "Brick", min: 1, max: 1 },
  { name: "Painted wood trim", min: 1, max: 1 },
  { name: "Wood deck or fence", min: 2, max: 2 },
  { name: "Pavers and natural stone", min: 2, max: 2 },
  { name: "Concrete driveway", min: 3, max: 3 },
];

const CX = 160;
const CY = 160;
const R = 124;

function pt(deg: number, r = R) {
  const t = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(t), CY - r * Math.sin(t)];
}
function arc(a1: number, a2: number) {
  const [x1, y1] = pt(a1);
  const [x2, y2] = pt(a2);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${R} ${R} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

export default function PressureDial() {
  const [value, setValue] = useState(16);
  const level: Level = value < 34 ? 1 : value < 67 ? 2 : 3;
  const zone = zones[level - 1];
  const zoneColour = ["#2a4a80", "#6b7f99", "#b22234"];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
      <div className="bg-panel p-6 md:p-10">
        <svg viewBox="0 0 320 190" className="mx-auto w-full max-w-md" role="img" aria-label={`Pressure set to ${zone.name.toLowerCase()}: ${zone.method}`}>
          <path d={arc(178, 122)} stroke={zoneColour[0]} strokeWidth="24" fill="none" />
          <path d={arc(118, 62)} stroke={zoneColour[1]} strokeWidth="24" fill="none" />
          <path d={arc(58, 2)} stroke={zoneColour[2]} strokeWidth="24" fill="none" />
          {[0, 30, 60, 90, 120, 150, 180].map((d) => {
            const [x1, y1] = pt(d, R - 20);
            const [x2, y2] = pt(d, R - 30);
            return <line key={d} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#55627a" strokeWidth="2" />;
          })}
          <g style={{ transform: `rotate(${value * 1.8}deg)`, transformOrigin: `${CX}px ${CY}px`, transition: "transform 0.25s cubic-bezier(.3,.7,.3,1)" }}>
            <line x1={CX} y1={CY} x2={CX - (R - 34)} y2={CY} stroke="#14233f" strokeWidth="5" strokeLinecap="round" />
          </g>
          <circle cx={CX} cy={CY} r="11" fill="#14233f" />
          <text x="24" y="186" fontSize="13" fill="#55627a" fontWeight="600">Low</text>
          <text x="296" y="186" fontSize="13" fill="#55627a" fontWeight="600" textAnchor="end">Full</text>
        </svg>
        <p className="mt-2 text-center font-display text-3xl font-bold" style={{ color: zoneColour[level - 1] }}>
          {zone.method}
        </p>
        <p className="mx-auto mt-1 max-w-[34ch] text-center text-ink/80">{zone.body}</p>

        <label htmlFor="pressure" className="mt-6 block text-center font-bold text-navy">
          Slide this bar, or press a button below it
        </label>
        <input
          id="pressure"
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="mt-2 w-full accent-navy"
          aria-valuetext={zone.method}
        />
        <div className="mt-4 grid grid-cols-3 gap-2">
          {zones.map((z, i) => (
            <button
              key={z.name}
              type="button"
              aria-pressed={level === z.level}
              onClick={() => setValue([16, 50, 84][i])}
              className="choice min-h-11 px-2 text-[0.9rem]"
            >
              {z.method}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="h-section">See what pressure does to each surface</h2>
        <p className="mt-4 text-ink/85">
          This is the difference between a soft wash and a pressure wash. Each surface has a pressure it cleans well at, and a point where it starts to get damaged.
        </p>
        <ul className="mt-8 divide-y divide-line border-y border-line" aria-live="polite">
          {surfaces.map((s) => {
            const status = level > s.max ? "harm" : level < s.min ? "weak" : "ok";
            return (
              <li key={s.name} className="flex items-center justify-between gap-4 py-3.5">
                <span className="font-semibold text-navy">{s.name}</span>
                <span
                  className={`flex items-center gap-2 text-[0.92rem] font-semibold ${status === "harm" ? "text-navy" : status === "ok" ? "text-navy" : "text-muted"}`}
                >
                  <Icon name={status === "ok" ? "check" : status === "harm" ? "x" : "drop"} className="size-5" strokeWidth={2.4} />
                  {status === "ok" ? "Right pressure" : status === "harm" ? "Too much, risks damage" : "Too gentle to clean well"}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
