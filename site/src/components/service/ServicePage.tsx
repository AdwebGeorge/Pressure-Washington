import Image from "next/image";
import CtaBand from "../CtaBand";
import Faq from "../Faq";
import JsonLd from "../JsonLd";
import SceneHero, { FilmCard } from "../SceneHero";
import TrustStrip from "../TrustStrip";
import BookedTogether from "./BookedTogether";
import ScopePicker from "./ScopePicker";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";
import { areaServed } from "@/lib/towns";
import { serviceScripts } from "@/scene/scripts";

export function serviceMetadata(slug: string) {
  const s = getService(slug);
  return {
    title: s.title,
    description: s.metaDescription,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { title: s.title, description: s.metaDescription, images: [s.image] },
  };
}

// The part of each scene a visitor can wash by hand. Gutters are cleared, not washed, so there is none.
const HANDS: Record<string, string | undefined> = { house: "house", roof: "roof", driveway: "driveway", fence: "fence", deck: "deck", patio: "patio" };

export default function ServicePage({ slug }: { slug: string }) {
  const s = getService(slug);
  const related = s.related.map(getService);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.metaDescription,
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed,
          url: `${site.url}/${s.slug}`,
        }}
      />
      <SceneHero
        script={serviceScripts[s.formKey]!}
        poster={`/scenes/${s.slug}.jpg`}
        alt={`${s.name}, shown on a 3D model of a house`}
        wash={HANDS[s.formKey]}
        crumbs={[{ href: `/${s.slug}`, label: s.name }]}
        title={s.h1}
        lead={s.lead}
      >
        {s.process.map((p, i) => (
          <FilmCard key={p.title} shot={`step-${i + 1}`} first={i === 0} right={i % 2 === 1} title={p.title}>
            <p>{p.body}</p>
          </FilmCard>
        ))}
      </SceneHero>
      <TrustStrip />

      {/* What's included */}
      <section className="grid gap-12 px-[var(--gutter)] py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20 lg:py-28">
        <div>
          <h2 className="h-section">What you get</h2>
          <div className="mt-5 grid max-w-[60ch] gap-4">
            {s.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            <Ruled title="In every job" items={s.included} />
            <Ruled title="Only if you book it" items={s.notIncluded} muted />
          </div>
        </div>
        <div>
          {s.secondImage ? (
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
                <Image src={s.secondImage.src} alt={s.secondImage.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="py-3 text-[0.95rem] text-muted">{s.secondImage.caption}</figcaption>
            </figure>
          ) : null}
          <h3 className="h-card mt-6">How we treat each surface</h3>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {s.surfaces.map((x) => (
              <div key={x.name} className="flex items-baseline justify-between gap-4 py-3">
                <dt>{x.name}</dt>
                <dd className="text-right font-semibold text-navy">{x.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-panel px-[var(--gutter)] py-20 lg:py-28">
        <ScopePicker
          formKey={s.formKey}
          serviceName={s.name}
          intro={s.scope.intro}
          questions={s.scope.questions}
          photoWhen={s.scope.photoWhen}
          alwaysPhoto={s.scope.alwaysPhoto}
          setBy={s.scope.setBy}
        />
      </section>

      {s.problems ? (
        <section className="grid gap-x-12 gap-y-10 px-[var(--gutter)] pt-20 md:grid-cols-3 lg:pt-28">
          {s.problems.map((p) => (
            <div key={p.title}>
              <h3 className="h-card">{p.title}</h3>
              <p className="mt-2.5 max-w-[44ch]">{p.body}</p>
            </div>
          ))}
        </section>
      ) : null}

      <section className="px-[var(--gutter)] py-20 lg:py-28">
        <BookedTogether
          base={{ name: s.name, formKey: s.formKey }}
          items={related.map((r) => ({ slug: r.slug, name: r.name, formKey: r.formKey, image: r.image, blurb: r.navBlurb }))}
        />
      </section>

      <div className="border-t border-line">
        <Faq items={s.faqs} group={`${s.slug}-faq`} title={`${s.name} questions`} />
      </div>
      <CtaBand title={`Get your ${s.name.toLowerCase()} price today`} />
    </>
  );
}

function Ruled({ title, items, muted = false }: { title: string; items: string[]; muted?: boolean }) {
  return (
    <div>
      <h3 className="font-bold text-navy">{title}</h3>
      <ul className={`mt-3 divide-y divide-line border-y border-line ${muted ? "text-muted" : ""}`}>
        {items.map((i) => (
          <li key={i} className="py-2.5">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
