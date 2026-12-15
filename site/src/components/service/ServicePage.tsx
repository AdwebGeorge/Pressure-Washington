import Image from "next/image";
import CtaBand from "../CtaBand";
import Faq from "../Faq";
import Icon from "../Icon";
import JsonLd from "../JsonLd";
import PageHero from "../PageHero";
import TrustStrip from "../TrustStrip";
import BookedTogether from "./BookedTogether";
import ScopePicker from "./ScopePicker";
import { getService, type Service } from "@/lib/services";
import { site } from "@/lib/site";

export function serviceMetadata(slug: string) {
  const s = getService(slug);
  return {
    title: s.title,
    description: s.metaDescription,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { title: s.title, description: s.metaDescription, images: [s.image] },
  };
}

export default function ServicePage({ slug, seed = 5 }: { slug: string; seed?: number }) {
  const s: Service = getService(slug);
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
          areaServed: { "@type": "State", name: "Texas" },
          url: `${site.url}/${s.slug}`,
        }}
      />
      <PageHero
        crumbs={[{ href: `/${s.slug}`, label: s.name }]}
        title={s.h1}
        lead={s.lead}
        image={s.image}
        imageAlt={s.imageAlt}
        wash
        seed={seed}
      />
      <TrustStrip />

      {/* What's included */}
      <section className="wrap grid gap-12 py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 lg:py-28">
        <div>
          <h2 className="h-section max-w-[18ch]">What&apos;s included</h2>
          <div className="mt-5 grid gap-4 text-ink/85">
            {s.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            <div>
              <p className="font-semibold text-snow">Every job</p>
              <ul className="mt-3 grid gap-3">
                {s.included.map((i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Icon name="check" className="mt-0.5 size-5 shrink-0 text-snow" strokeWidth={2.4} />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-snow">Not included unless you book it</p>
              <ul className="mt-3 grid gap-3 text-ink/75">
                {s.notIncluded.map((i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Icon name="x" className="mt-0.5 size-5 shrink-0 text-muted" strokeWidth={2} />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div>
          {s.secondImage ? (
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={s.secondImage.src} alt={s.secondImage.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="border-b border-line py-3 text-[0.92rem] text-muted">{s.secondImage.caption}</figcaption>
            </figure>
          ) : null}
          <p className="mt-8 font-semibold text-snow">Surfaces we handle</p>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {s.surfaces.map((x) => (
              <li key={x.name} className="flex items-center justify-between gap-4 py-3">
                <span>{x.name}</span>
                <span className="text-[0.9rem] font-semibold text-snow">{x.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Size your job */}
      <section className="border-t border-line py-20 lg:py-28">
        <div className="wrap">
          <ScopePicker
            formKey={s.formKey}
            serviceName={s.name}
            intro={s.scope.intro}
            questions={s.scope.questions}
            photoWhen={s.scope.photoWhen}
            alwaysPhoto={s.scope.alwaysPhoto}
            setBy={s.scope.setBy}
          />
        </div>
      </section>

      {/* Process */}
      <section className="bg-panel py-20 lg:py-28">
        <div className="wrap">
          <h2 className="h-section max-w-[22ch]">How the crew does it</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {s.process.map((p, i) => (
              <li key={p.title} className="border-t-2 border-snow pt-5">
                <span className="font-display text-5xl font-bold text-snow tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-display text-2xl font-bold text-snow">{p.title}</p>
                <p className="mt-2 text-ink/80">{p.body}</p>
              </li>
            ))}
          </ol>
          {s.problems ? (
            <div className="mt-16 grid gap-6 border-t border-line pt-10 md:grid-cols-3">
              {s.problems.map((p) => (
                <div key={p.title}>
                  <p className="font-display text-xl font-bold text-snow">{p.title}</p>
                  <p className="mt-1.5 text-ink/80">{p.body}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <BookedTogether
          base={{ name: s.name, formKey: s.formKey }}
          items={related.map((r) => ({ slug: r.slug, name: r.name, formKey: r.formKey, image: r.image, blurb: r.navBlurb }))}
        />
      </section>

      <div className="border-t border-line">
        <Faq items={s.faqs} group={`${s.slug}-faq`} title={`${s.name}: questions`} />
      </div>

      <CtaBand title={`Get your ${s.name.toLowerCase()} price today.`} />
    </>
  );
}
