// The menu and the price sheet both cover the page. While either is up, the page behind stays put and the 3D scene rests.
const up = new Set<string>();

export function cover(who: string, on: boolean) {
  if (on) up.add(who);
  else up.delete(who);
  const root = document.documentElement;
  root.style.overflow = up.size ? "hidden" : "";
  if (up.size) root.dataset.cover = "1";
  else delete root.dataset.cover;
}

export const PRICE_OPEN = "price-sheet-open";
