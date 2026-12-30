// Exclusive accordion built on <details name>, so it works without JavaScript.
export default function Faq({ items, group = "faq", title = "Questions we get asked" }: { items: { q: string; a: string }[]; group?: string; title?: string }) {
  return (
    <section className="grid gap-10 px-[var(--gutter)] py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16 lg:py-28">
      <h2 className="h-section max-w-[9em] self-start lg:sticky lg:top-28">{title}</h2>
      <div className="border-t-2 border-navy">
        {items.map((f, i) => (
          <details key={f.q} name={group} className="group border-b border-line" open={i === 0}>
            <summary className="flex cursor-pointer items-baseline justify-between gap-6 py-5 text-[1.15rem] font-bold text-navy group-open:text-accent md:text-[1.3rem]">
              <span>{f.q}</span>
              <svg viewBox="0 0 20 12" className="w-4 shrink-0 group-open:-scale-y-100" fill="currentColor" aria-hidden="true">
                <path d="M0 0h20L10 12z" />
              </svg>
            </summary>
            <p className="max-w-[60ch] pb-7 pr-10">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
