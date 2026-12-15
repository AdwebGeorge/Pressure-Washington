import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { site, telHref } from "@/lib/site";

export default function CtaBand({
  title = "Get your price today.",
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
    <section className="border-t border-line bg-panel">
      <div className="wrap grid items-stretch gap-10 py-16 lg:grid-cols-[1.25fr_1fr] lg:py-0">
        <div className="flex flex-col justify-center lg:py-24">
          <h2 className="h-page max-w-[16ch]">{title}</h2>
          <p className="lede mt-5 max-w-[46ch] text-ink/85">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={href} className="btn btn-primary">
              {label}
              <Icon name="arrow" className="size-5" strokeWidth={2} />
            </Link>
            <a href={telHref} className="btn btn-tertiary">
              <Icon name="phone" className="size-5" /> Call {site.phone.display}
            </a>
          </div>
        </div>
        <div className="relative min-h-[16rem] overflow-hidden lg:min-h-full">
          <Image src="/images/about.jpg" alt="Front of a home with red roses under the windows" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
