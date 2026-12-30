"use client";

import { useEffect, useState } from "react";
import Icon from "../Icon";
import { mailHref, site, smsHref, telHref } from "@/lib/site";
import { track } from "@/lib/track";

function isOpenNow() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: site.hours.timeZone, weekday: "short", hour: "numeric", hour12: false }).formatToParts(new Date());
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.find((p) => p.type === "weekday")?.value ?? "");
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  return site.hours.openDays.includes(day) && hour >= site.hours.openHour && hour < site.hours.closeHour;
}

export default function ContactPanel() {
  const [open, setOpen] = useState<boolean | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setOpen(isOpenNow());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 60_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  const tiles = [
    { key: "Call", icon: "phone", href: telHref, value: site.phone.display, note: "Fastest way to a price.", event: "tap_to_call" },
    { key: "Text", icon: "message", href: smsHref, value: site.phone.display, note: "Send photos straight from your phone.", event: "tap_to_text" },
    { key: "Email", icon: "mail", href: mailHref, value: site.email, note: "We reply the same day.", event: "email_click" },
  ];

  return (
    <div>
      <p className="flex items-center gap-3 font-semibold text-navy" aria-live="polite">
        <span className={`size-3 rounded-full ${open === null ? "bg-line" : open ? "bg-navy" : "bg-accent"}`} />
        {open === null ? "Checking our hours…" : open ? "We're open now. Call and you'll get a price today." : "We're closed right now. Leave a message and we'll call you back with a price."}
      </p>
      <p className="mt-1 text-[0.95rem] text-muted">{site.hours.label}</p>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {tiles.map((t) => (
          <li key={t.key} className="card-top flex flex-col bg-panel p-6">
            <Icon name={t.icon} className="size-8 text-navy" strokeWidth={1.6} />
            <p className="mt-3 font-display text-2xl font-bold text-navy">{t.key}</p>
            <p className="text-[0.95rem] text-ink/80">{t.note}</p>
            <a href={t.href} onClick={() => track(t.event, { from: "contact" })} className="tap mt-4 break-all text-[clamp(0.8125rem,4.2vw,1rem)] font-semibold text-navy underline underline-offset-4">
              {t.value}
            </a>
            <button type="button" onClick={() => copy(t.key, t.value)} className="tap mt-4 flex items-center gap-2 self-start text-[0.9rem] font-semibold text-navy">
              <Icon name={copied === t.key ? "check" : "copy"} className="size-4" strokeWidth={2} />
              {copied === t.key ? "Copied" : "Copy"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
