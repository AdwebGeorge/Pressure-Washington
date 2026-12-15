import Icon from "./Icon";
import { proofPoints } from "@/lib/site";

// Same three proof points, same order, on every page (playbook Ch. 6.6).
export default function TrustStrip() {
  return (
    <section aria-label="Our promise" className="border-y border-line bg-panel">
      <ul className="wrap grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {proofPoints.map((p) => (
          <li key={p.key} className="flex items-start gap-4 py-6 md:px-8 md:py-8 md:first:pl-0 md:last:pr-0">
            <Icon name={p.icon} className="mt-0.5 size-8 shrink-0 text-snow" strokeWidth={1.6} />
            <div>
              <p className="font-display text-xl font-bold text-snow">{p.title}</p>
              <p className="mt-1 text-[0.98rem] text-ink/80">{p.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
