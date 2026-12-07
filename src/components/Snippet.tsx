"use client";

import { useEffect, useRef, useState } from "react";
import type { OpenSheetMusicDisplay } from "opensheetmusicdisplay";
import { PlaybackEngine } from "@/lib/engine";
import { hiddenCursor, NoteHighlighter } from "@/lib/highlight";
import { extractScore } from "@/lib/score";

type Props = {
  /** MusicXML text of a short example. */
  source: string;
  bpm?: number;
  /** Click on every beat while it plays, to make the pulse audible. */
  metronome?: boolean;
  /** What the example shows, read out with the Play button. */
  label: string;
};

/** The example that is sounding, so starting another one stops it. */
let sounding: PlaybackEngine | null = null;

/**
 * A few bars of notation with its own Play button, for the lessons. Unlike
 * the full Player there can be several on a page.
 */
export default function Snippet({ source, bpm = 80, metronome, label }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<PlaybackEngine | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    let osmd: OpenSheetMusicDisplay | null = null;
    let cursorStep = 0;
    let highlighter: NoteHighlighter | null = null;
    const engine = new PlaybackEngine();
    engineRef.current = engine;
    engine.setOptions({
      metronome: Boolean(metronome),
      countIn: false,
      melody: true,
      loop: false,
    });
    // Light the notes only while the example plays.
    engine.onPlayingChange = (isPlaying) => {
      setPlaying(isPlaying);
      if (isPlaying) highlighter?.update();
      else highlighter?.clear();
    };
    engine.onStep = (index) => {
      const cursor = osmd?.cursor;
      if (!cursor) return;
      if (index < cursorStep) {
        cursor.reset();
        cursorStep = 0;
      }
      while (cursorStep < index) {
        cursor.next();
        cursorStep++;
      }
      highlighter?.update();
    };

    (async () => {
      try {
        const { OpenSheetMusicDisplay } = await import("opensheetmusicdisplay");
        if (cancelled) return;
        osmd = new OpenSheetMusicDisplay(container, {
          autoResize: true,
          backend: "svg",
          autoBeam: true,
          drawPartNames: false,
          drawTitle: false,
          drawSubtitle: false,
          drawComposer: false,
          drawMetronomeMarks: false,
          followCursor: false,
          cursorsOptions: [{ ...hiddenCursor, follow: false }],
        });
        await osmd.load(source);
        if (cancelled) return;
        osmd.render();
        engine.setScore(extractScore(osmd));
        engine.setBpm(bpm);
        osmd.cursor.show();
        highlighter = new NoteHighlighter(osmd);
        setReady(true);
      } catch (cause) {
        if (cancelled) return;
        console.error(cause);
        setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      if (sounding === engine) sounding = null;
      engine.dispose();
      engineRef.current = null;
      osmd?.clear();
      container.innerHTML = "";
    };
  }, [source, bpm, metronome]);

  const toggle = () => {
    const engine = engineRef.current;
    if (!engine) return;
    if (engine.isPlaying) {
      engine.stop();
      return;
    }
    if (sounding && sounding !== engine) sounding.stop();
    sounding = engine;
    void engine.play();
  };

  return (
    <figure className="rounded-xl border border-line bg-white p-3 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          disabled={!ready}
          aria-label={`${playing ? "Stop" : "Play"}: ${label}`}
          className="min-w-20 shrink-0 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-accent-dark disabled:opacity-40"
        >
          {playing ? "Stop" : "Play"}
        </button>
        <figcaption className="text-sm text-muted">{label}</figcaption>
      </div>
      {failed && (
        <p role="alert" className="p-3 text-sm text-accent">
          This example could not be drawn.
        </p>
      )}
      <div ref={containerRef} className="mt-1 min-h-20 w-full overflow-x-auto" />
    </figure>
  );
}
