"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { cover, PRICE_OPEN } from "@/lib/cover";
import { track } from "@/lib/track";
import Icon from "./Icon";
import Jet from "./Jet";
import QuoteForm from "./quote/QuoteForm";

const PAGE = "/get-your-price";

// Every "Get your price" link opens the form right here, over whatever page the visitor is on. The link still
// goes to the full page when opened in a new tab, shared, or without JavaScript.
export default function PriceSheet() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const isOpen = useRef(false);
  const [form, setForm] = useState<{ query: string } | null>(null);

  const hide = useCallback(() => {
    const d = dialog.current;
    if (!d || !isOpen.current) return;
    isOpen.current = false;
    d.dataset.leaving = "1";
    cover("price", false);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      if (isOpen.current) return;
      delete d.dataset.leaving;
      d.close();
    }, calm ? 0 : 300);
  }, []);

  // Closing goes through the browser's Back, so the phone's own Back button closes the sheet too.
  const close = () => {
    if (window.history.state?.priceSheet) window.history.back();
    else hide();
  };

  useEffect(() => {
    if (pathname === PAGE) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      const d = dialog.current;
      if (!a || !d || a.target === "_blank") return;
      const url = new URL(a.href);
      if (url.origin !== window.location.origin || url.pathname !== PAGE) return;
      e.preventDefault();
      if (isOpen.current) return;
      isOpen.current = true;
      delete d.dataset.leaving;
      const query = url.search.slice(1);
      // Answers already typed are kept, unless this link brings its own.
      setForm((f) => (f && (!query || f.query === query) ? f : { query }));
      window.dispatchEvent(new Event(PRICE_OPEN));
      cover("price", true);
      window.history.pushState({ ...window.history.state, priceSheet: true }, "");
      if (!d.open) d.showModal();
      title.current?.focus({ preventScroll: true });
      track("price_sheet_open", { from: pathname });
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", hide);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", hide);
    };
  }, [pathname, hide]);

  return (
    <dialog
      ref={dialog}
      className="price-sheet"
      aria-labelledby="price-sheet-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div className="price-sheet-body">
        <div className="price-sheet-stripes" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <div className="price-sheet-head">
          <Image src="/brand/mark-white.png" alt="" width={918} height={900} sizes="160px" loading="eager" className="price-sheet-mark" />
          <div className="relative min-w-0 flex-1 self-center">
            <h2 ref={title} id="price-sheet-title" tabIndex={-1} className="price-sheet-title">
              Get your price
              <span aria-hidden="true">Get your price</span>
            </h2>
            <p className="mt-2 text-[1rem] leading-snug md:text-[1.125rem]">Three quick questions. We&apos;ll call you today with one fixed price.</p>
            <Jet className="price-sheet-jet" />
          </div>
          <button type="button" onClick={close} className="price-sheet-close">
            <Icon name="x" className="size-6" strokeWidth={2.6} />
            Close
          </button>
        </div>
        <div className="price-sheet-form">{form ? <QuoteForm key={form.query} sheet query={form.query} /> : null}</div>
      </div>
    </dialog>
  );
}
