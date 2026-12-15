// Exclusive accordion built on <details name>, so it works without JavaScript.
export default function Faq({
  items,
  group = "faq",
  title = "Questions we get asked",
  intro,
}: {
  items: { q: string; a: string }[];
  group?: string;
  title?: string;
  intro?: string;
}) {
  return (
    <section className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-28">
      <div>
        <h2 className="h-section">{title}</h2>
        {intro ? <p className="mt-4 text-ink/80">{intro}</p> : null}
      </div>
      <div className="border-t-2 border-snow">
        {items.map((f, i) => (
          <details key={f.q} name={group} className="group border-b border-line" open={i === 0}>
            <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 font-display text-[1.2rem] font-bold text-snow hover:text-snow md:text-[1.35rem]">
              <span>{f.q}</span>
              <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-current transition-transform group-open:rotate-45">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="max-w-[60ch] pb-6 pr-12 text-ink/85">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
