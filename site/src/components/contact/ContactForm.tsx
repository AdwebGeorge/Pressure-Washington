"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "../Icon";
import { site } from "@/lib/site";

const topics = [
  { key: "price", label: "A new price" },
  { key: "booked", label: "A job I've booked" },
  { key: "redo", label: "A redo" },
  { key: "other", label: "Something else" },
];

export default function ContactForm() {
  const [topic, setTopic] = useState("booked");
  const [f, setF] = useState({ name: "", reach: "", message: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.name.trim()) er.name = "Add your name.";
    if (!f.reach.trim()) er.reach = "Add a phone number or email.";
    if (!f.message.trim()) er.message = "Tell us what you need.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic, ...f }) });
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent")
    return (
      <div className="card-top bg-panel p-8">
        <Icon name="check" className="size-10 text-snow" strokeWidth={2} />
        <p className="mt-3 font-display text-3xl font-bold text-snow">Got it. We&apos;ll be in touch today.</p>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate>
      <fieldset>
        <legend className="font-semibold text-snow">What&apos;s it about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((t) => (
            <button key={t.key} type="button" aria-pressed={topic === t.key} onClick={() => setTopic(t.key)} className="choice text-[0.95rem]">
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>

      {topic === "price" ? (
        <div className="mt-6 border-l-[3px] border-accent bg-panel p-5">
          <p className="font-display text-xl font-bold text-snow">The quote form is quicker.</p>
          <p className="mt-1 text-ink/85">It asks the few things we need to fix your price, and you can add photos.</p>
          <Link href="/get-your-price" className="btn btn-primary mt-4">
            Get your price <Icon name="arrow" className="size-5" strokeWidth={2} />
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-5">
          {topic === "redo" ? (
            <p className="border-l-[3px] border-snow bg-panel p-4 text-[0.97rem]">
              Inside 7 days of your job? Tell us what isn&apos;t right and we&apos;ll schedule a free redo within three business days.
            </p>
          ) : null}
          <div>
            <label htmlFor="c-name" className="mb-1.5 block font-semibold text-snow">Name</label>
            <input id="c-name" className="field" autoComplete="name" value={f.name} aria-invalid={!!errors.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            {errors.name ? <p className="mt-1.5 text-[0.92rem] font-semibold text-rose">{errors.name}</p> : null}
          </div>
          <div>
            <label htmlFor="c-reach" className="mb-1.5 block font-semibold text-snow">Phone or email</label>
            <input id="c-reach" className="field" value={f.reach} aria-invalid={!!errors.reach} onChange={(e) => setF({ ...f, reach: e.target.value })} />
            {errors.reach ? <p className="mt-1.5 text-[0.92rem] font-semibold text-rose">{errors.reach}</p> : null}
          </div>
          <div>
            <label htmlFor="c-message" className="mb-1.5 block font-semibold text-snow">Message</label>
            <textarea id="c-message" rows={4} className="field" value={f.message} aria-invalid={!!errors.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
            {errors.message ? <p className="mt-1.5 text-[0.92rem] font-semibold text-rose">{errors.message}</p> : null}
          </div>
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="c-website">Website</label>
            <input id="c-website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
          </div>
          {status === "error" ? <p className="font-semibold text-snow">That didn&apos;t send. Try again, or call {site.phone.display}.</p> : null}
          <button type="submit" className="btn btn-primary self-start" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
        </div>
      )}
    </form>
  );
}
