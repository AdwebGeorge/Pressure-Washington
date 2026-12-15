"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "../Icon";
import type { ScopeQuestion } from "@/lib/services";

type Props = {
  formKey: string;
  serviceName: string;
  intro: string;
  questions: ScopeQuestion[];
  photoWhen: { param: string; keys: string[] }[];
  alwaysPhoto?: string;
  setBy: string[];
  heading?: string;
};

// "Size your job": the same tiers the quote form and rate card use, with no prices.
export default function ScopePicker({ formKey, serviceName, intro, questions, photoWhen, alwaysPhoto, setBy, heading = "Size your job" }: Props) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const set = (param: string, key: string) =>
    setAnswers((a) => {
      const next = { ...a };
      if (param in a && a[param] === key) delete next[param];
      else next[param] = key;
      return next;
    });

  const answered = questions.filter((q) => q.param in answers);
  const complete = answered.length === questions.length;
  const photo =
    Boolean(alwaysPhoto) || photoWhen.some((r) => answers[r.param] !== undefined && r.keys.includes(answers[r.param]));

  const params = new URLSearchParams({ services: formKey });
  for (const q of questions) if (answers[q.param]) params.set(q.param, answers[q.param]);
  const href = `/get-your-price?${params.toString()}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
      <div>
        <h2 className="h-section">{heading}</h2>
        <p className="mt-3 max-w-[52ch] text-ink/85">{intro}</p>
        <div className="mt-8 grid gap-8">
          {questions.map((q) => (
            <fieldset key={q.param}>
              <legend className="font-semibold text-snow">{q.label}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {q.options.map((o) => (
                  <button
                    key={o.key || "none"}
                    type="button"
                    aria-pressed={answers[q.param] === o.key && q.param in answers}
                    onClick={() => set(q.param, o.key)}
                    className="choice flex-col gap-0 px-4 text-[0.95rem]"
                  >
                    <span>{o.label}</span>
                    {o.hint ? <span className="text-[0.78rem] font-normal opacity-80">{o.hint}</span> : null}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      </div>

      <aside className="card-top self-start bg-panel p-6 md:p-8" aria-live="polite">
        <p className="font-display text-2xl font-bold text-snow">Your {serviceName.toLowerCase()}</p>
        <dl className="mt-4 grid gap-2 text-[0.97rem]">
          {questions.map((q) => {
            const v = answers[q.param];
            const label = q.options.find((o) => o.key === v)?.label;
            return (
              <div key={q.param} className="flex justify-between gap-4 border-b border-line pb-2">
                <dt className="text-muted">{q.label.replace("?", "")}</dt>
                <dd className={`text-right font-semibold ${label ? "text-snow" : "text-muted/70"}`}>{q.param in answers && label ? label : "Not picked"}</dd>
              </div>
            );
          })}
        </dl>

        <div className={`mt-5 flex items-start gap-3 border-l-[3px] p-3 ${photo ? "border-accent bg-base" : "border-snow bg-base"}`}>
          <Icon name={photo ? "camera" : "phone"} className="mt-0.5 size-5 shrink-0 text-snow" />
          <p className="text-[0.95rem]">
            {photo
              ? alwaysPhoto ?? "This one needs a quick photo or satellite check before the price is fixed. Add photos in the form, or we'll look while you're on the phone."
              : "This can be priced on the phone from your answers. No photos needed."}
          </p>
        </div>

        <p className="mt-5 text-[0.9rem] font-semibold text-snow">What sets the price</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {setBy.map((s) => (
            <li key={s} className="rounded-sm border border-line bg-base px-2.5 py-1 text-[0.85rem]">
              {s}
            </li>
          ))}
        </ul>

        <Link href={href} className="btn btn-primary mt-6 w-full">
          {complete ? "Get this exact price today" : "Get your price"}
          <Icon name="arrow" className="size-5" strokeWidth={2} />
        </Link>
        <p className="mt-3 text-center text-[0.85rem] text-muted">
          {answered.length ? "Your answers carry over to the form." : "Pick your answers, or skip straight to the form."}
        </p>
      </aside>
    </div>
  );
}
