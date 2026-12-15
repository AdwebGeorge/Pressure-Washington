"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "../Icon";

// Texas ZIP codes run 75000–79999, plus 73301 (Austin) and 885xx (El Paso).
function isTexasZip(zip: string) {
  const n = Number(zip);
  return (n >= 75000 && n <= 79999) || zip === "73301" || zip === "73344" || (n >= 88500 && n <= 88599);
}

export default function ZipCheck() {
  const [zip, setZip] = useState("");
  const [result, setResult] = useState<"yes" | "no" | "bad" | null>(null);

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip)) return setResult("bad");
    setResult(isTexasZip(zip) ? "yes" : "no");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
      <div>
        <h2 className="h-section">Don&apos;t see your city?</h2>
        <p className="mt-3 max-w-[46ch] text-ink/85">We book jobs across Texas, not just in the cities listed. Check your ZIP code.</p>
      </div>
      <div>
        <form onSubmit={check} className="flex gap-2" noValidate>
          <label htmlFor="zip" className="sr-only">
            ZIP code
          </label>
          <input
            id="zip"
            className="field max-w-[12rem] text-lg tracking-widest"
            inputMode="numeric"
            maxLength={5}
            placeholder="ZIP code"
            value={zip}
            onChange={(e) => {
              setZip(e.target.value.replace(/\D/g, ""));
              setResult(null);
            }}
          />
          <button type="submit" className="btn btn-secondary">
            Check
          </button>
        </form>
        <div className="mt-4 min-h-[5.5rem]" aria-live="polite">
          {result === "yes" ? (
            <div className="border-l-[3px] border-snow bg-base p-4">
              <p className="flex items-center gap-2 font-display text-xl font-bold text-snow">
                <Icon name="check" className="size-6" strokeWidth={2.4} /> Yes, we cover {zip}.
              </p>
              <Link href="/get-your-price" className="text-link mt-1 inline-block">
                Get your price
              </Link>
            </div>
          ) : null}
          {result === "no" ? (
            <p className="border-l-[3px] border-accent bg-base p-4 font-semibold text-snow">We&apos;re only booking in Texas for now.</p>
          ) : null}
          {result === "bad" ? <p className="font-semibold text-snow">Enter a 5-digit ZIP code.</p> : null}
        </div>
      </div>
    </div>
  );
}
