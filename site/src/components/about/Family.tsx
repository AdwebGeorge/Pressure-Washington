// The Washington half of the name. The generations between John Jr. and Christian come from family research,
// not records, so the copy says so. Never write "descendant of George Washington": he had no children.
// Relatives after John Jr. are left off the page on purpose.
const president = [
  { name: "Lawrence Washington", note: "George's grandfather" },
  { name: "Augustine Washington", note: "George's father" },
  { name: "George Washington", note: "First president", end: true },
];
const ours = [
  { name: "John Washington Jr.", note: "Lawrence's brother" },
  { name: "About ten generations", note: "Christian's mother's side", gap: true },
  { name: "Christian Guevara", note: "Co-Owner", end: true },
];

function Line({ label, people }: { label: string; people: { name: string; note: string; end?: boolean; gap?: boolean }[] }) {
  return (
    <ol aria-label={label} className="kin-line">
      {people.map((p) => (
        <li key={p.name} data-end={p.end} data-gap={p.gap}>
          <span className="block font-display text-[1.0625rem] leading-tight sm:text-xl">{p.name}</span>
          <span className="mt-1 block text-sm">{p.note}</span>
        </li>
      ))}
    </ol>
  );
}

export default function Family() {
  return (
    <section className="bg-panel px-[var(--gutter)] py-20 lg:py-28">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,36rem)] lg:items-center lg:gap-20">
        <div>
          <h2 className="h-page max-w-[11em]">The Washington is family</h2>
          <div className="lede mt-6 grid max-w-[36em] gap-5">
            <p>Yes, the name is a pun. It&apos;s also family.</p>
            <p>
              Family research traces co-owner Christian Guevara&apos;s line, on his mother&apos;s side, back to Col. John Washington. He landed in Virginia in 1657 and was George Washington&apos;s great-grandfather.
            </p>
            <p>That makes Christian a distant cousin of the first president. His business partner&apos;s name is George. We didn&apos;t plan that part.</p>
          </div>
        </div>
        <figure className="kin">
          <div className="kin-root">
            <span className="block font-display text-2xl leading-tight">Col. John Washington</span>
            <span className="mt-1 block">Came to Virginia in 1657</span>
          </div>
          <div className="kin-split">
            <Line label="George Washington's line" people={president} />
            <Line label="Christian Guevara's line" people={ours} />
          </div>
          <figcaption className="mt-6 text-sm">Christian&apos;s line comes from his family&apos;s own research.</figcaption>
        </figure>
      </div>
    </section>
  );
}
