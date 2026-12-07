"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { OpenSheetMusicDisplay } from "opensheetmusicdisplay";
import { PlaybackEngine } from "@/lib/engine";
import { extractScore } from "@/lib/score";

const MIN_BPM = 30;
const MAX_BPM = 200;
const DEFAULT_BPM = 90;

type Props = {
  /** MusicXML text, or a file (.musicxml, .xml or compressed .mxl). */
  source: string | Blob;
  /** Tempo to start at; falls back to the tempo written in the score. */
  bpm?: number;
  /** Leave the space below the score to the page (it has more content). */
  compact?: boolean;
};

export default function Player({ source, bpm: initialBpm, compact }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const osmdRef = useRef<OpenSheetMusicDisplay | null>(null);
  const engineRef = useRef<PlaybackEngine | null>(null);
  const cursorStep = useRef(0);

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const [stepCount, setStepCount] = useState(1);
  const [originalBpm, setOriginalBpm] = useState(initialBpm ?? DEFAULT_BPM);
  const [bpm, setBpm] = useState(initialBpm ?? DEFAULT_BPM);
  const [metronome, setMetronome] = useState(false);
  const [countIn, setCountIn] = useState(true);
  const [melody, setMelody] = useState(true);
  const [loop, setLoop] = useState(false);

  // Load and render the score, then hand its notes to the playback engine.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    const engine = new PlaybackEngine();
    engineRef.current = engine;

    engine.onPlayingChange = setPlaying;
    engine.onStep = (index) => {
      const cursor = osmdRef.current?.cursor;
      if (!cursor) return;
      if (index < cursorStep.current) {
        cursor.reset();
        cursorStep.current = 0;
      }
      while (cursorStep.current < index) {
        cursor.next();
        cursorStep.current++;
      }
      setStep(index);
    };

    (async () => {
      try {
        const { OpenSheetMusicDisplay } = await import("opensheetmusicdisplay");
        if (cancelled) return;
        const osmd = new OpenSheetMusicDisplay(container, {
          autoResize: true,
          backend: "svg",
          autoBeam: true,
          drawPartNames: false,
          followCursor: true,
          cursorsOptions: [{ type: 0, color: "#c2410c", alpha: 0.45, follow: true }],
        });
        osmdRef.current = osmd;
        await osmd.load(source);
        if (cancelled) return;
        osmd.render();
        const score = extractScore(osmd);
        osmd.cursor.show();
        cursorStep.current = 0;
        engine.setScore(score);
        const tempo = initialBpm ?? score.bpm ?? DEFAULT_BPM;
        engine.setBpm(tempo);
        setOriginalBpm(tempo);
        setBpm(tempo);
        setStepCount(Math.max(1, score.steps.length));
        setStatus("ready");
      } catch (cause) {
        if (cancelled) return;
        console.error(cause);
        setError(
          cause instanceof Error ? cause.message : "This file could not be read.",
        );
        setStatus("error");
      }
    })();

    return () => {
      cancelled = true;
      engine.dispose();
      engineRef.current = null;
      osmdRef.current?.clear();
      osmdRef.current = null;
      container.innerHTML = "";
    };
  }, [source, initialBpm]);

  useEffect(() => {
    engineRef.current?.setOptions({ metronome, countIn, melody, loop });
  }, [metronome, countIn, melody, loop, status]);

  const changeBpm = useCallback((value: number) => {
    const next = Math.max(MIN_BPM, Math.min(MAX_BPM, Math.round(value)));
    setBpm(next);
    engineRef.current?.setBpm(next);
  }, []);

  const togglePlay = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (engine.isPlaying) engine.pause();
    else void engine.play();
  }, []);

  // Space bar starts and stops playback.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code !== "Space" || event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, button, a, select, textarea")) return;
      event.preventDefault();
      togglePlay();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePlay]);

  const ready = status === "ready";

  return (
    <div className={compact ? "" : "pb-44 sm:pb-32"}>
      <div className="rounded-xl border border-line bg-white p-2 shadow-sm sm:p-6">
        {status === "loading" && (
          <p className="p-6 text-center text-muted">Engraving the score…</p>
        )}
        {status === "error" && (
          <p role="alert" className="p-6 text-center text-accent">
            Couldn’t open this score. {error}
          </p>
        )}
        <div ref={containerRef} className="min-h-24 w-full overflow-x-auto" />
      </div>

      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3">
          <input
            type="range"
            aria-label="Position in the piece"
            className="w-full accent-accent"
            min={0}
            max={stepCount - 1}
            value={step}
            disabled={!ready}
            onChange={(event) => engineRef.current?.seek(Number(event.target.value))}
          />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                disabled={!ready}
                className="min-w-24 rounded-full bg-accent px-5 py-2 font-semibold text-white transition hover:bg-accent-dark disabled:opacity-40"
              >
                {playing ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                onClick={() => engineRef.current?.stop()}
                disabled={!ready}
                className="rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:bg-white disabled:opacity-40"
              >
                Restart
              </button>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <span className="font-medium">Tempo</span>
              <input
                type="range"
                className="w-32 accent-accent sm:w-44"
                min={MIN_BPM}
                max={MAX_BPM}
                value={bpm}
                disabled={!ready}
                onChange={(event) => changeBpm(Number(event.target.value))}
              />
              <span className="w-16 tabular-nums">{bpm} bpm</span>
            </label>
            {bpm !== originalBpm && (
              <button
                type="button"
                onClick={() => changeBpm(originalBpm)}
                className="text-sm text-accent underline underline-offset-2"
              >
                Reset to {originalBpm}
              </button>
            )}

            <div className="flex flex-wrap gap-2">
              <Toggle label="Melody" on={melody} onChange={setMelody} />
              <Toggle label="Metronome" on={metronome} onChange={setMetronome} />
              <Toggle label="Count-in" on={countIn} onChange={setCountIn} />
              <Toggle label="Loop" on={loop} onChange={setLoop} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Toggle({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
        on
          ? "border-ink bg-ink text-paper"
          : "border-line text-muted hover:bg-white"
      }`}
    >
      {label}
    </button>
  );
}
