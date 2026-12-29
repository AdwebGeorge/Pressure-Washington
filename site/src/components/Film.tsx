"use client";

import Image from "next/image";
import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from "react";
import type { Film as Running } from "@/scene/film";
import type { FilmScript } from "@/scene/scripts";

export type FilmHandle = Pick<Running, "setPicked" | "setFocus">;

type Props = {
  script: FilmScript;
  /** A still of the first frame: shown while the scene loads, and in place of it where WebGL isn't available. */
  poster: string;
  label: string;
  hint?: string;
  initialPicked?: string[];
  ref?: Ref<FilmHandle>;
  children: ReactNode;
};

// A sticky 3D stage with the page's copy scrolling over it. Sections marked data-shot="…" drive the camera.
export default function Film({ script, poster, label, hint, initialPicked, ref, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const film = useRef<Running | null>(null);
  const pending = useRef<{ picked?: string[]; focus?: string | null }>({ picked: initialPicked });
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);

  useImperativeHandle(ref, () => ({
    setPicked(g) {
      pending.current.picked = g;
      film.current?.setPicked(g);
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
        film.current = startFilm({ root: root.current, host: host.current, script, onReady: () => setReady(true), onTouched: () => setTouched(true) });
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
      </div>
      <div className="film-copy">{children}</div>
      {hint && ready ? (
        <p className="film-hint" aria-hidden="true">
          {touched ? "That's it. Scroll to see him do the rest" : hint}
        </p>
      ) : null}
    </div>
  );
}
