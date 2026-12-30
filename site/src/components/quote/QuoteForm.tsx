"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import {
  consentService,
  drivewaySize,
  fenceLength,
  flatSize,
  labelFor,
  livingArea,
  propertyTypes,
  roofType,
  serviceOptions,
  siding,
  stories,
  type HomeAnswers,
  type Option,
  type ServiceKey,
} from "@/lib/form-options";
import { site, telHref } from "@/lib/site";
import { track } from "@/lib/track";

type Mode = "home" | "bid";
// Three questions only: what, where, and who to call.
type StepId = "services" | "property" | "address" | "contact";

const serviceKeys = serviceOptions.map((s) => s.key);

type Contact = {
  name: string;
  phone: string;
  address: string;
  consentService: boolean;
  website: string; // honeypot
};

const emptyContact: Contact = { name: "", phone: "", address: "", consentService: false, website: "" };

export default function QuoteForm({ initialMode = "home", sheet = false, query }: { initialMode?: Mode; /** In the pop-up, where the buttons stay in reach. */ sheet?: boolean; query?: string }) {
  const ids = sheet ? "sheet" : "q"; // the pop-up can be open over a page that has its own form
  const startsAsBid = initialMode === "bid";
  const [serviceList, setServiceList] = useState<ServiceKey[]>(startsAsBid ? ["commercial"] : []);
  const [home, setHome] = useState<HomeAnswers>({ problems: [] });
  const [propertyType, setPropertyType] = useState<string>();
  const [contact, setContact] = useState<Contact>(emptyContact);
  const [stepIdx, setStepIdx] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [started, setStarted] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const mode: Mode = serviceList.includes("commercial") ? "bid" : "home";
  const steps: StepId[] = startsAsBid ? ["property", "address", "contact"] : ["services", "address", "contact"];
  const step = steps[Math.min(stepIdx, steps.length - 1)];

  const stepTitles: Record<StepId, string> = {
    services: "What can we clean?",
    property: "What kind of property?",
    address: mode === "bid" ? "Where is the property?" : "Where is the job?",
    contact: "Who should we call?",
  };

  // Prefill from links on the service, pricing and home pages.
  // The size answers picked there ride along with the request, so nobody is asked twice.
  // The URL is only readable in the browser, so this runs once after hydration.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const p = new URLSearchParams(query ?? window.location.search);
    const s = (p.get("services") ?? "")
      .split(",")
      .filter((k): k is ServiceKey => (serviceKeys as string[]).includes(k));
    if (s.length && !startsAsBid) setServiceList(s);
    const pick = (k: string) => p.get(k) ?? undefined;
    setHome((h) => ({
      ...h,
      stories: pick("stories"),
      area: pick("area"),
      siding: pick("siding"),
      roof: pick("roof"),
      driveway: pick("driveway"),
      patioSize: pick("patioSize"),
      deckSize: pick("deckSize"),
      fence: pick("fence"),
      problems: (p.get("problems") ?? "").split(",").filter(Boolean),
    }));
  }, [startsAsBid, query]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [stepIdx, status]);

  const markStarted = () => {
    if (!started) {
      setStarted(true);
      track("quote_form_start", { mode });
    }
  };

  const validate = (id: StepId): Record<string, string> => {
    const e: Record<string, string> = {};
    if (id === "services" && serviceList.length === 0) e.services = "Pick at least one thing to clean.";
    if (id === "property" && !propertyType) e.propertyType = "Pick one.";
    if (id === "address" && !contact.address.trim()) e.address = mode === "bid" ? "Add the property address." : "Add the service address.";
    if (id === "contact") {
      if (!contact.name.trim()) e.name = "Add your name.";
      if (contact.phone.replace(/\D/g, "").length < 10) e.phone = "Add a 10-digit phone number.";
    }
    return e;
  };

  const next = () => {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length) return;
    track("quote_form_step", { step, mode });
    setStepIdx((i) => Math.min(i + 1, steps.length - 1));
  };
  const back = () => {
    setErrors({});
    setStepIdx((i) => Math.max(0, i - 1));
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (step !== "contact") {
      next();
      return;
    }
    const e = validate("contact");
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          services: serviceList,
          home: mode === "home" ? home : undefined,
          bid: mode === "bid" ? { propertyType } : undefined,
          contact,
          consent: {
            service: contact.consentService,
            serviceText: consentService,
            shownAt: new Date().toISOString(),
          },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("quote_form_submit", { mode, services: serviceList.join(",") });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="card-top bg-panel p-8 md:p-12">
        <Icon name="check" className="size-12 text-navy" strokeWidth={2} />
        <h2 ref={headingRef} tabIndex={-1} className="h-page mt-4 outline-none">
          {mode === "bid" ? "Got it. We'll call you today about your bid." : "Got it. We'll call you today with a price."}
        </h2>
        <p className="lede mt-4 max-w-[50ch] text-ink/85">Want it sooner? Call us now.</p>
        <a href={telHref} onClick={() => track("tap_to_call", { from: "quote_confirmation" })} className="btn btn-primary mt-8">
          <Icon name="phone" className="size-5" /> Call {site.phone.display}
        </a>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14">
      <form onSubmit={submit} onChange={markStarted} onClick={markStarted} noValidate>
        {/* Progress */}
        <ol className="grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }} aria-label="Progress">
          {steps.map((s, i) => (
            <li key={s} aria-current={i === stepIdx ? "step" : undefined}>
              <span className={`block h-1.5 ${i < stepIdx ? "bg-navy" : i === stepIdx ? "bg-accent" : "bg-navy-tint"}`} />
              <span className={`mt-2 hidden text-[0.82rem] font-semibold sm:block ${i === stepIdx ? "text-navy" : "text-muted"}`}>
                {i + 1}. {stepTitles[s]}
              </span>
            </li>
          ))}
        </ol>

        <h2 ref={headingRef} tabIndex={-1} className={`${sheet ? "h-section" : "h-page"} mt-8 scroll-mt-10 outline-none`}>
          {stepTitles[step]}
        </h2>

        {step === "services" ? (
          <fieldset className="mt-6">
            <legend className="text-ink/80">Pick everything you&apos;d like done. One visit, one price.</legend>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
              {serviceOptions.map((o) => {
                const on = serviceList.includes(o.key);
                return (
                  <button
                    key={o.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setServiceList((l) => (l.includes(o.key) ? l.filter((x) => x !== o.key) : [...l, o.key]))}
                    className={`group flex flex-col overflow-hidden border-2 bg-base text-left transition-colors ${on ? "border-navy" : "border-line hover:border-navy"}`}
                  >
                    <span className="relative block aspect-[4/3] bg-navy">
                      {o.image ? (
                        <Image src={o.image} alt="" fill sizes="(min-width: 1024px) 15vw, 45vw" className="object-cover" />
                      ) : (
                        <span className="flex size-full items-center justify-center font-display text-4xl font-bold text-white">?</span>
                      )}
                      <span
                        className={`absolute right-2 top-2 flex size-7 items-center justify-center rounded-full border-2 ${on ? "border-navy bg-navy text-white" : "border-white bg-white/0 text-transparent"}`}
                      >
                        <Icon name="check" className="size-4" strokeWidth={3} />
                      </span>
                    </span>
                    <span className={`block px-3 py-2.5 text-[0.95rem] font-semibold ${on ? "bg-navy text-white" : "text-navy"}`}>{o.label}</span>
                  </button>
                );
              })}
            </div>
            {errors.services ? <p className="mt-3 font-semibold text-rose">{errors.services}</p> : null}
            {mode === "bid" ? (
              <p className="mt-4 border-2 border-navy bg-panel p-3 text-[0.95rem]">
                Commercial property makes this a bid request. We&apos;ll talk through the property when we call.
              </p>
            ) : null}
          </fieldset>
        ) : null}

        {step === "property" ? (
          <div className="mt-6">
            <Choices label="Pick the closest match." options={propertyTypes} value={propertyType} error={errors.propertyType} onChange={setPropertyType} />
          </div>
        ) : null}

        {step === "address" ? (
          <div className="mt-6 grid gap-5">
            {/* Address autocomplete provider is an open item for Christian. */}
            <Field id={`${ids}-address`} label={mode === "bid" ? "Property address" : "Service address"} error={errors.address}>
              <input
                id={`${ids}-address`}
                className="field"
                autoComplete="street-address"
                placeholder="Street, city and ZIP"
                value={contact.address}
                aria-invalid={!!errors.address}
                onChange={(e) => setContact({ ...contact, address: e.target.value })}
              />
            </Field>
            <p className="text-[0.95rem] text-ink/80">The address is how we size the job, so there is nothing to measure.</p>
          </div>
        ) : null}

        {step === "contact" ? (
          <div className="mt-6 grid gap-5">
            <Field id={`${ids}-name`} label="Name" error={errors.name}>
              <input id={`${ids}-name`} className="field" autoComplete="name" value={contact.name} aria-invalid={!!errors.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
            </Field>
            <Field id={`${ids}-phone`} label="Phone" error={errors.phone}>
              <input id={`${ids}-phone`} className="field" type="tel" inputMode="tel" autoComplete="tel" value={contact.phone} aria-invalid={!!errors.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
            </Field>
            <Consent id={`${ids}-consent-1`} checked={contact.consentService} onChange={(v) => setContact({ ...contact, consentService: v })} text={consentService} links />
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor={`${ids}-website`}>Website</label>
              <input id={`${ids}-website`} tabIndex={-1} autoComplete="off" value={contact.website} onChange={(e) => setContact({ ...contact, website: e.target.value })} />
            </div>
            {status === "error" ? (
              <p className="border-2 border-accent bg-panel p-3 font-semibold text-rose">
                That didn&apos;t send. Try again, or call {site.phone.display}.
              </p>
            ) : null}
          </div>
        ) : null}

        <div className={`mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6 ${sheet ? "price-sheet-next" : ""}`}>
          {stepIdx > 0 ? (
            <button type="button" onClick={back} className="btn btn-tertiary">
               Back
            </button>
          ) : null}
          {step === "contact" ? (
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : mode === "bid" ? "Request a bid" : "Send me a price"}
            </button>
          ) : (
            <button type="button" onClick={next} className="btn btn-primary">
              Next
            </button>
          )}
          <span className="ml-auto text-[0.9rem] text-muted">
            Step {stepIdx + 1} of {steps.length}
          </span>
        </div>
      </form>

      <div className={sheet ? "max-lg:hidden lg:[&_aside]:top-0" : "contents"}>
        <Summary mode={mode} serviceList={serviceList} home={home} propertyType={propertyType} address={contact.address.trim()} />
      </div>
    </div>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-navy">
        {label}
      </label>
      {children}
      {error ? <p className="mt-1.5 text-[0.92rem] font-semibold text-rose">{error}</p> : null}
    </div>
  );
}

function Choices({ label, options, value, onChange, error }: { label: string; options: Option[]; value?: string; onChange: (v: string) => void; error?: string }) {
  return (
    <fieldset>
      <legend className="font-semibold text-navy">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.key} type="button" aria-pressed={value === o.key} onClick={() => onChange(o.key)} className="choice flex-col gap-0 text-[0.95rem]">
            <span>{o.label}</span>
            {o.hint ? <span className="text-[0.78rem] font-normal opacity-80">{o.hint}</span> : null}
          </button>
        ))}
      </div>
      {error ? <p className="mt-2 text-[0.92rem] font-semibold text-rose">{error}</p> : null}
    </fieldset>
  );
}

function Consent({ id, checked, onChange, text, links = false }: { id: string; checked: boolean; onChange: (v: boolean) => void; text: string; links?: boolean }) {
  return (
    <div className="flex items-start gap-3 bg-panel p-4">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 size-5 shrink-0 accent-navy" />
      <label htmlFor={id} className="text-[0.88rem] leading-relaxed text-ink/85">
        {text}
        {links ? (
          <>
            {" "}
            See our{" "}
            <Link href="/sms-terms" className="underline underline-offset-2" target="_blank">
              SMS Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline underline-offset-2" target="_blank">
              Privacy Policy
            </Link>
            .
          </>
        ) : null}
      </label>
    </div>
  );
}

function Summary({
  mode,
  serviceList,
  home,
  propertyType,
  address,
}: {
  mode: Mode;
  serviceList: ServiceKey[];
  home: HomeAnswers;
  propertyType?: string;
  address: string;
}) {
  const rows: [string, string | undefined][] = [
    ["Property", mode === "bid" ? labelFor(propertyTypes, propertyType) : undefined],
    ["Stories", labelFor(stories, home.stories)],
    ["Size", labelFor(livingArea, home.area)],
    ["Siding", labelFor(siding, home.siding)],
    ["Roof", labelFor(roofType, home.roof)],
    ["Driveway", labelFor(drivewaySize, home.driveway)],
    ["Patio", labelFor(flatSize, home.patioSize)],
    ["Deck", labelFor(flatSize, home.deckSize)],
    ["Fence", labelFor(fenceLength, home.fence)],
    ["Address", address || undefined],
  ];
  const shown = rows.filter(([, v]) => v);
  return (
    <aside className="self-start lg:sticky lg:top-28">
      <div className="card-top bg-panel p-6">
        <p className="font-display text-2xl font-bold text-navy">{mode === "bid" ? "Your bid request" : "Your job"}</p>
        {serviceList.length ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {serviceList.map((k) => (
              <li key={k} className="rounded-sm bg-navy px-2.5 py-1 text-[0.85rem] font-semibold text-white">
                {serviceOptions.find((o) => o.key === k)?.label}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[0.95rem] text-muted">Nothing picked yet.</p>
        )}
        {shown.length ? (
          <dl className="mt-4 grid gap-1.5 text-[0.95rem]">
            {shown.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line pb-1.5">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right font-semibold text-navy">{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
      <div className="mt-6 px-1">
        <p className="font-semibold text-navy">What happens next</p>
        <ol className="mt-3 grid gap-3 text-[0.95rem]">
          {[
            mode === "bid" ? "We call you today to talk through the property." : "We call you today with one fixed price.",
            "You pick the day. Your card is saved and charged only once your crew is confirmed.",
            "An insured crew does the job, and you have 7 days to ask for a free redo.",
          ].map((t, i) => (
            <li key={t} className="flex gap-3">
              <span className="font-display text-xl font-bold leading-none text-navy">{i + 1}</span>
              <span className="text-ink/85">{t}</span>
            </li>
          ))}
        </ol>
        <a href={telHref} onClick={() => track("tap_to_call", { from: "quote_summary" })} className="tap mt-6 flex items-center gap-2 font-semibold text-navy">
          <Icon name="phone" className="size-5" /> Rather talk? {site.phone.display}
        </a>
      </div>
    </aside>
  );
}
