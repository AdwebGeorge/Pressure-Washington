"use client";

import Image from "next/image";
import { useEffect, useImperativeHandle, useMemo, useRef, useState, type ReactNode, type Ref } from "react";
import type { Film as Running } from "@/scene/film";
import type { FilmScript } from "@/scene/scripts";
import { FilmState } from "./FilmTry";

export type FilmHandle = Pick<Running, "setPicked" | "setFocus" | "rewash" | "soil">;

type Props = {
  script: FilmScript;
  /** A still of the first frame: shown while the scene loads, and in place of it where WebGL isn't available. */
  poster: string;
  label: string;
  initialPicked?: string[];
  ref?: Ref<FilmHandle>;
  children: ReactNode;
};

// A sticky 3D stage with the page's copy scrolling over it. Sections marked data-shot="…" drive the camera.
export default function Film({ script, poster, label, initialPicked, ref, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const guide = useRef<HTMLDivElement>(null);
  const film = useRef<Running | null>(null);
  const pending = useRef<{ picked?: string[]; focus?: string | null }>({ picked: initialPicked });
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);

  const state = useMemo(() => ({ ready, touched }), [ready, touched]);

  useImperativeHandle(ref, () => ({
    setPicked(g) {
      pending.current.picked = g;
      film.current?.setPicked(g);
    },
    rewash(g) {
      film.current?.rewash(g);
    },
    soil() {
      pending.current.picked = [];
      film.current?.soil();
    },
    setFocus(k) {
      pending.current.focus = k;
      film.current?.setFocus(k);
    },
  }), []);

  useEffect(() => {
    let gone = false;
    // three.js is most of the download, so it loads after the page is readable.
    import("@/scene/film")
      .then(({ startFilm }) => {
        if (gone || !root.current || !host.current) return;
        film.current = startFilm({ root: root.current, host: host.current, guide: guide.current, script, onReady: () => setReady(true), onTouched: () => setTouched(true) });
        if (pending.current.picked) film.current?.setPicked(pending.current.picked);
        if (pending.current.focus) film.current?.setFocus(pending.current.focus);
      })
      .catch(() => {});
    return () => {
      gone = true;
      film.current?.dispose();
      film.current = null;
      setReady(false);
    };
  }, [script]);

  return (
    <div ref={root} className="film">
      <div className="film-stage">
        <Image src={poster} alt={label} fill preload sizes="100vw" className={`object-cover ${ready ? "invisible" : ""}`} />
        <div ref={host} className="absolute inset-0" aria-hidden="true" />
        {/* A hand that follows the water until a visitor takes over, showing the motion to make. */}
        <div ref={guide} className="film-guide" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="for-mouse">
            <path d="M9 11.5V4.4a1.5 1.5 0 0 1 3 0V10l5.2 1.2a2 2 0 0 1 1.5 2.3l-.8 4.5a3 3 0 0 1-3 2.5h-3.3a3 3 0 0 1-2.4-1.2L5 14.7a1.4 1.4 0 0 1 2-1.9l2 1.6z" />
          </svg>
          {/* On a phone there is no pointer: a fingertip with arrows says slide. */}
          <svg viewBox="0 0 120 48" className="for-touch film-guide-touch">
            <path d="M22 12 8 24l14 12M98 12l14 12-14 12" />
            <circle cx="60" cy="24" r="19" />
            <circle cx="60" cy="24" r="10" />
          </svg>
        </div>
      </div>
      <div className="film-copy">
        <FilmState value={state}>{children}</FilmState>
      </div>
    </div>
  );
}
