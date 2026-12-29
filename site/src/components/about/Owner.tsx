import Image from "next/image";
import Link from "next/link";

// George in his own words. The home page shows the short version with a link to the rest.
export default function Owner({ short = false }: { short?: boolean }) {
  return (
    <section className="px-[var(--gutter)] py-20 lg:py-28">
      <div className="grid gap-12 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:items-center md:gap-14 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-20">
        <figure className="owner">
          <Image src="/images/george-wright.jpg" alt="George Wright, smiling, in front of a brick wall" width={400} height={400} sizes="(min-width: 1024px) 25rem, (min-width: 768px) 20rem, 80vw" className="block h-auto w-full" />
          <figcaption className="bg-navy px-5 py-4 text-white">
            <span className="block font-display text-2xl leading-tight">George Wright</span>
            Co-Owner
          </figcaption>
        </figure>
        <div>
          <h2 className="h-page max-w-[15em]">{short ? "A Wright, and a bit of Washington" : "The name picked itself"}</h2>
          <div className="lede mt-6 grid max-w-[38em] gap-5">
            <p>George Wright has been called George Washington his whole life, so when he started a pressure washing company, the name picked itself.</p>
            {short ? null : <p>The joke ends there.</p>}
            <p>
              George built Pressure Washington on a simple idea: say what you&apos;ll do, then do it.
              {short ? null : " Every job comes with a fixed price before the crew arrives, an insured crew, and a 7-day guarantee: if anything isn't right, it gets redone free."}
            </p>
            {short ? (
              <p>The Washington is family. Family research traces co-owner Christian Guevara&apos;s line back to George Washington&apos;s great-grandfather, which makes him a distant cousin of the first president.</p>
            ) : null}
            {short ? null : <p className="font-display text-[1.375rem] text-navy md:text-[1.75rem]">That&apos;s the Wright way to wash.</p>}
          </div>
          {short ? (
            <Link href="/about" className="text-link mt-8 inline-block">
              See the family tree
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
