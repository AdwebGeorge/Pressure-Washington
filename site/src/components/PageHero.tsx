import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";
import Icon from "./Icon";
import WashReveal from "./WashReveal";
import { site, telHref } from "@/lib/site";

// Split hero: copy on the left, a full-height photo flush to the right edge of the screen.
export default function PageHero({
  crumbs,
  title,
  lead,
  image,
  imageAlt,
  wash = false,
  seed,
  cta = { href: "/get-your-price", label: "Get your price" },
  showCall = true,
  children,
}: {
  crumbs?: { href: string; label: string }[];
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  wash?: boolean;
  seed?: number;
  cta?: { href: string; label: string } | null;
  showCall?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col justify-center px-5 pb-12 pt-8 md:px-8 lg:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14">
        {crumbs ? <Breadcrumbs items={crumbs} /> : null}
        <h1 className="h-page max-w-[20ch]">{title}</h1>
        <p className="lede mt-5 max-w-[48ch] text-ink/85">{lead}</p>
        {cta || showCall ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {cta ? (
              <Link href={cta.href} className="btn btn-primary">
                {cta.label}
                <Icon name="arrow" className="size-5" strokeWidth={2} />
              </Link>
            ) : null}
            {showCall ? (
              <a href={telHref} className="btn btn-tertiary">
                <Icon name="phone" className="size-5" /> Call {site.phone.display}
              </a>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
      <div className="lg:min-h-[36rem]">
        {wash ? (
          <WashReveal src={image} alt={imageAlt} preload seed={seed} aspect="4 / 3" sizes="(min-width: 1024px) 52vw, 100vw" />
        ) : (
          <div className="relative aspect-[4/3] h-full w-full lg:aspect-auto">
            <Image src={image} alt={imageAlt} fill preload fetchPriority="high" loading="eager" sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
