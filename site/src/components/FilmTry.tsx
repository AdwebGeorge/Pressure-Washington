"use client";

import { createContext, useContext, useRef } from "react";
import Icon from "./Icon";

export const FilmState = createContext({ ready: false, touched: false });

// Says in plain words that the scene can be washed by hand, with a button for anyone who would rather watch.
export default function FilmTry({ wash, watch }: { wash?: string; watch: boolean }) {
  const { ready, touched } = useContext(FilmState);
  const root = useRef<HTMLDivElement>(null);

  // Lands partway through the next shot, so something is already happening when they get there.
  const next = () => {
    const film = root.current?.closest(".film");
    const shot = film?.querySelectorAll<HTMLElement>("[data-shot]")[1];
    const stage = film?.querySelector<HTMLElement>(".film-stage");
    if (!shot || !stage) return;
    const s = shot.getBoundingClientRect();
    const h = stage.clientHeight;
    const header = parseFloat(getComputedStyle(stage).top) || 0;
    window.scrollTo({ top: window.scrollY + s.top - header - h * 0.1 + 0.55 * Math.max(s.height - h * 1.05, h * 0.5) });
  };

  const say = Boolean(wash) && ready;
  if (!say && !watch) return null;
  return (
    <div ref={root} className="film-try">
      {say ? (
        <p aria-live="polite">
          {touched ? (
            "That's it, you're washing!"
          ) : (
            <>
              <span className="for-mouse">Try it: move your mouse over the {wash} to wash it.</span>
              <span className="for-touch">Slide your finger across the {wash} to wash it.</span>
            </>
          )}
        </p>
      ) : null}
      {watch ? (
        <button type="button" onClick={next} className="btn btn-secondary">
          <span className="md:hidden">Watch us</span>
          <span className="max-md:hidden">{say ? "Or watch us do it" : "Watch us do it"}</span>
          <Icon name="chevron" className="size-5" strokeWidth={2.6} />
        </button>
      ) : null}
    </div>
  );
}
