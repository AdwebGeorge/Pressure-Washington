// Analytics stub. Events from the quote-form spec, section 5. Wire to the chosen analytics tool.
type Win = Window & { dataLayer?: Record<string, unknown>[] };

export function track(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as Win;
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...data });
}
