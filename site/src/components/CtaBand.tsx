import Link from "next/link";
import { site, telHref } from "@/lib/site";

export default function CtaBand({
  title = "Get your price today",
  body = "Call, text or send a few photos. We'll quote a fixed price today, and you pick the day.",
  href = "/get-your-price",
  label = "Get your price",
}: {
  title?: string;
  body?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="bg-accent text-white">
      <div className="grid gap-8 px-[var(--gutter)] py-16 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:py-24">
        <h2 className="max-w-[11em] text-[clamp(2.25rem,1rem+4.4vw,5rem)] leading-[1.02] text-white">{title}</h2>
        <div>
          <p className="lede max-w-[34ch]">{body}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href={href} className="btn btn-on-red">
              {label}
            </Link>
            <a href={telHref} className="tap font-bold underline underline-offset-4">
              Call {site.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
