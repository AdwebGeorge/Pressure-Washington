"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Breadcrumbs from "../Breadcrumbs";

// Legal page shell: sticky contents list that follows the reader, and a draft notice.
export default function LegalDoc({
  title,
  path,
  updated,
  sections,
  aside,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  sections: { id: string; title: string }[];
  aside?: ReactNode;
  children: ReactNode;
}) {
  const [active, setActive] = useState(sections[0]?.id);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [sections]);

  const copyLink = async (id: string) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${path}#${id}`);
      setCopied(id);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <>
    <div className="relative h-28 overflow-hidden md:h-40">
      <Image src="/images/deck-boards.jpg" alt="" fill sizes="100vw" className="object-cover" />
    </div>
    <div className="wrap pb-24 pt-8 lg:pt-12">
      <Breadcrumbs items={[{ href: path, label: title }]} />
      <h1 className="h-hero mt-4">{title}</h1>
      <p className="mt-3 text-muted">Last updated {updated}</p>
      {/* Remove this notice once an attorney has reviewed the page. */}
      <p className="mt-6 max-w-[70ch] border-l-[3px] border-accent bg-panel p-4 text-[0.97rem] font-semibold text-snow">
        Draft. This page has not yet been reviewed by an attorney and is not final.
      </p>
      <div className="mt-12 grid gap-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="self-start lg:sticky lg:top-28">
          <p className="font-semibold text-snow">On this page</p>
          <ol className="mt-3 border-l-2 border-line">
            {sections.map((s) => (
              <li key={s.id} className="flex items-center">
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "true" : undefined}
                  className={`-ml-0.5 block flex-1 border-l-2 py-1.5 pl-4 text-[0.95rem] transition-colors ${active === s.id ? "border-accent font-semibold text-snow" : "border-transparent text-muted hover:text-snow"}`}
                >
                  {s.title}
                </a>
                <button type="button" onClick={() => copyLink(s.id)} className="px-2 text-[0.8rem] font-semibold text-muted hover:text-snow" aria-label={`Copy link to ${s.title}`}>
                  {copied === s.id ? "Copied" : "Link"}
                </button>
              </li>
            ))}
          </ol>
          {aside ? <div className="mt-8">{aside}</div> : null}
        </nav>
        <article className="legal max-w-[70ch]">{children}</article>
      </div>
    </div>
    </>
  );
}
