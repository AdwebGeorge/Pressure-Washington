import Link from "next/link";
import WashReveal from "@/components/WashReveal";

export default function NotFound() {
  return (
    <section className="wrap grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
      <div>
        <p className="kicker">Page not found</p>
        <h1 className="h-hero mt-5 max-w-[12ch]">This page has been washed away.</h1>
        <p className="lede mt-5 max-w-[44ch] text-ink/85">The link is old or mistyped. Have a go at the deck while you&apos;re here, then head somewhere useful.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-secondary">
            Back to home
          </Link>
          <Link href="/get-your-price" className="btn btn-primary">
            Get your price
          </Link>
        </div>
      </div>
      <WashReveal src="/images/deck-sunlight.jpg" alt="Sunlight across wooden deck boards" aspect="4 / 3" seed={41} />
    </section>
  );
}
