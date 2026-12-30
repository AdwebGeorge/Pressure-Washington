import { proofPoints } from "@/lib/site";

// Same three promises, same order, on every page (playbook Ch. 6.6). The home page sets them large under a heading.
export default function TrustStrip({ title }: { title?: string }) {
  return (
    <section aria-label={title ? undefined : "Our promises"} className="bg-navy text-white">
      <div className={`px-[var(--gutter)] ${title ? "py-20 lg:py-32" : "py-10 lg:py-14"}`}>
        {title ? <h2 className="mb-12 max-w-[11em] text-[clamp(2.375rem,1rem+5vw,5.75rem)] leading-[1.02] text-white lg:mb-20">{title}</h2> : null}
        <dl className="grid border-t-[6px] border-double border-white md:grid-cols-3">
          {proofPoints.map((p) => (
            <div key={p.key} className="border-white/35 py-6 not-first:border-t md:px-8 md:pb-0 md:pt-8 md:not-first:border-l md:not-first:border-t-0 md:first:pl-0">
              <dt className={`font-display ${title ? "h-card" : "text-xl lg:text-2xl"}`}>{p.title}</dt>
              <dd className="mt-2.5 max-w-[30em] text-white/85">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
