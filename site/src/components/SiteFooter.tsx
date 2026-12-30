import Link from "next/link";
import Icon from "./Icon";
import Wordmark from "./Wordmark";
import { navServices } from "@/lib/services";
import { towns } from "@/lib/towns";
import { mailHref, site, smsHref, telHref } from "@/lib/site";

const company = [
  { href: "/about", label: "About" },
  { href: "/guarantee", label: "7-day redo guarantee" },
  { href: "/pricing", label: "How pricing works" },
  { href: "/service-areas", label: "Service areas" },
  { href: "/commercial", label: "Commercial" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/sms-terms", label: "SMS terms" },
  { href: "/photo-credits", label: "Photo credits" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="px-[var(--gutter)] grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Wordmark inverse />
          <p className="mt-6 max-w-xs text-white/80">
            The Wright way to wash.
          </p>
          <div className="mt-6 grid gap-5">
            <a href={telHref} className="tap flex items-center gap-3 font-semibold hover:underline">
              <Icon name="phone" className="size-5" /> {site.phone.display}
            </a>
            <a href={smsHref} className="tap flex items-center gap-3 font-semibold hover:underline">
              <Icon name="message" className="size-5" /> Text us
            </a>
            <a href={mailHref} className="tap flex items-center gap-3 font-semibold hover:underline">
              <Icon name="mail" className="size-5" /> {site.email}
            </a>
          </div>
        </div>
        <FooterList title="Services" links={navServices.map((s) => ({ href: s.href, label: s.name }))} />
        <FooterList title="Company" links={company} />
        <div>
          <FooterList title="Legal" links={legal} />
          <Link href="/get-your-price" className="btn btn-primary mt-8">
            Get your price
          </Link>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="px-[var(--gutter)] flex flex-col gap-2 py-6 text-[0.9rem] text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>Pressure Washington</p>
          <p>Washing in {towns.map((t) => t.name).join(", ")}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="font-display text-lg font-bold">{title}</p>
      <ul className="mt-4 grid gap-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-white/85 hover:text-white hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
