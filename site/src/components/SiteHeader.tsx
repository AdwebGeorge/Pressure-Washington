"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import FlagMenu from "./FlagMenu";
import Icon from "./Icon";
import Wordmark from "./Wordmark";
import { cover, PRICE_OPEN } from "@/lib/cover";
import { navServices } from "@/lib/services";
import { site, telHref } from "@/lib/site";

const mainLinks = [
  { href: "/commercial", label: "Commercial" },
  { href: "/pricing", label: "Pricing" },
  { href: "/guarantee", label: "Guarantee" },
  { href: "/service-areas", label: "Service areas" },
  { href: "/about", label: "About" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  const hoverOpenedAt = useRef(-Infinity);
  const [lastPath, setLastPath] = useState(pathname);

  // Close menus on navigation.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    cover("menu", mobileOpen);
    if (!mobileOpen) return;
    const shut = () => setMobileOpen(false);
    // Turning a tablet sideways can bring the full menu bar back.
    const wide = window.matchMedia("(min-width: 1280px)");
    wide.addEventListener("change", shut);
    window.addEventListener(PRICE_OPEN, shut);
    return () => {
      cover("menu", false);
      wide.removeEventListener("change", shut);
      window.removeEventListener(PRICE_OPEN, shut);
    };
  }, [mobileOpen]);

  const openSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    if (!megaOpen) hoverOpenedAt.current = performance.now();
    setMegaOpen(true);
  };
  const closeSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 160);
  };

  const servicesActive = navServices.some((s) => pathname === s.href);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-white transition-[border-color] ${scrolled || megaOpen ? "border-b border-line" : "border-b border-white"}`}
    >
      <div className="flex h-[var(--header)] items-center gap-6 px-[var(--gutter)]">
        <Link href="/" className="shrink-0" aria-label="Pressure Washington home">
          <Wordmark />
        </Link>

        <nav className="ml-2 hidden flex-1 items-center gap-1 xl:flex" aria-label="Main">
          <div onMouseEnter={openSoon} onMouseLeave={closeSoon}>
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls="mega-services"
              // Hovering has just opened it: the click that follows must not close it again.
              onClick={() => setMegaOpen((v) => !v || performance.now() - hoverOpenedAt.current < 600)}
              className={`flex items-center gap-1 px-2.5 py-2 text-[1rem] font-semibold underline-offset-[6px] decoration-2 hover:underline 2xl:px-3 text-navy ${servicesActive ? "underline" : ""}`}
            >
              Services
              <Icon name="chevron" className={`size-4 transition-transform ${megaOpen ? "rotate-180" : ""}`} strokeWidth={2.2} />
            </button>
          </div>
          {mainLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`whitespace-nowrap px-2.5 py-2 text-[1rem] font-semibold underline-offset-[6px] decoration-2 hover:underline 2xl:px-3 text-navy ${pathname === l.href ? "underline" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <a href={telHref} className="hidden items-center gap-2 font-semibold text-navy md:max-xl:flex 2xl:flex">
            <Icon name="phone" className="size-5" />
            <span className="whitespace-nowrap">{site.phone.display}</span>
          </a>
          <Link href="/get-your-price" className="btn btn-primary hidden min-h-11 py-2 sm:inline-flex">
            Get your price
          </Link>
          <button
            type="button"
            className="flag-button xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Desktop services menu. The rounded corners matter: with a square opaque panel over it, Chromium stops painting part of the 3D canvas below. */}
      <div
        id="mega-services"
        onMouseEnter={openSoon}
        onMouseLeave={closeSoon}
        className={`absolute inset-x-0 top-full hidden overflow-hidden rounded-b border-b border-line bg-white xl:block ${megaOpen ? "visible opacity-100" : "invisible opacity-0"} transition-opacity duration-150`}
      >
        <div className="grid grid-cols-[1fr_20rem] px-[var(--gutter)] gap-10 py-8">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 xl:grid-cols-3">
            {navServices.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="group flex items-start gap-4 rounded-md p-2 -m-2 hover:bg-panel"
                  tabIndex={megaOpen ? 0 : -1}
                >
                  <span>
                    <span className="block font-display text-lg text-navy">{s.name}</span>
                    <span className="block text-[0.92rem] leading-snug text-muted">{s.blurb}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col border-l border-line pl-10">
            <p className="font-display text-lg text-navy">Managing a property?</p>
            <p className="text-[0.95rem] text-muted">Fixed-price bids, recurring schedules and one invoice.</p>
            <Link href="/commercial" className="text-link mt-2 text-[0.95rem]" tabIndex={megaOpen ? 0 : -1}>
              Commercial pressure washing
            </Link>
          </div>
        </div>
      </div>

      <FlagMenu open={mobileOpen} pathname={pathname} onPick={() => setMobileOpen(false)} />
    </header>
  );
}
