"use client";

import { useState } from "react";
import ScopePicker from "../service/ScopePicker";
import type { Service } from "@/lib/services";

type Slim = Pick<Service, "slug" | "name" | "formKey" | "scope">;

// Pick a service, answer its questions, and see what sets the price. No figures are shown.
export default function PriceFactors({ services }: { services: Slim[] }) {
  const [slug, setSlug] = useState(services[0].slug);
  const s = services.find((x) => x.slug === slug) ?? services[0];
  return (
    <div>
      <div role="tablist" aria-label="Service" className="flex gap-2 overflow-x-auto pb-2">
        {services.map((x) => (
          <button key={x.slug} type="button" role="tab" aria-selected={x.slug === slug} onClick={() => setSlug(x.slug)} className="choice shrink-0 whitespace-nowrap px-4 text-[0.95rem]">
            {x.name}
          </button>
        ))}
      </div>
      <div className="mt-10">
        <ScopePicker
          key={s.slug}
          formKey={s.formKey}
          serviceName={s.name}
          intro={s.scope.intro}
          questions={s.scope.questions}
          photoWhen={s.scope.photoWhen}
          alwaysPhoto={s.scope.alwaysPhoto}
          setBy={s.scope.setBy}
          heading={`What sets the price of ${s.name.toLowerCase()}`}
        />
      </div>
    </div>
  );
}
