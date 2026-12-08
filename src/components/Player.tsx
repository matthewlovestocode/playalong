"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Note, OpenSheetMusicDisplay } from "opensheetmusicdisplay";
import { defaultVolume, PlaybackEngine } from "@/lib/engine";
import {
  colorNote,
  hiddenCursor,
  noteElement,
  NOTE_COLOR,
  NoteHighlighter,
} from "@/lib/highlight";
import { openMicrophone, type Microphone } from "@/lib/microphone";
import { midiFrequency, nearestNote } from "@/lib/pitch";
import {
  PracticeScorer,
  targetsFrom,
  TOLERANCE_CENTS,
  type NoteResult,
  type Target,
  type Verdict,
  verdictOf,
} from "@/lib/practice";
import { extractScore, type PartInfo } from "@/lib/score";

/**
 * How the score is drawn on screen: its size, and whether it wraps into
 * lines or runs as one long line that scrolls sideways. Saved in the browser.
 */
type Layout = { zoom: number; oneLine: boolean };
const LAYOUT_KEY = "score-layout";
const MIN_ZOOM = 0.4;
const MAX_ZOOM = 1.6;

function savedLayout(): Layout {
  try {
    const saved = JSON.parse(localStorage.getItem(LAYOUT_KEY) ?? "null") as Partial<Layout> | null;
    if (saved && typeof saved.zoom === "number") {
      return { zoom: clampZoom(saved.zoom), oneLine: Boolean(saved.oneLine) };
    }
  } catch {
    // No storage, or something unreadable in it: use the defaults.
  }
  // On a phone, start smaller, so a line holds more than one bar.
  return { zoom: window.innerWidth < 640 ? 0.6 : 1, oneLine: false };
}

function clampZoom(zoom: number) {
  return Math.round(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom)) * 10) / 10;
}

/** Sets the layout on the score, for the next render(). */
function applyLayout(osmd: OpenSheetMusicDisplay, layout: Layout) {
  osmd.Zoom = layout.zoom;
  osmd.EngravingRules.RenderSingleHorizontalStaffline = layout.oneLine;
}

const MIN_BPM = 30;
const MAX_BPM = 200;
const DEFAULT_BPM = 90;

/**
 * Printing engraves the score as pages of this size: the printable area of a
 * US Letter sheet with half-inch margins (see @page in globals.css), less a
 * little room at the foot. A4 is taller, so the same pages fit it too.
 * Width in CSS pixels (96 to the inch), so notes print at their screen size.
 */
const PRINT_WIDTH_PX = 7.5 * 96;
const PRINT_PAGE_RATIO = 9.6 / 7.5;

/** How a part is named in the address, e.g. "violin-2" for ?part=violin-2. */
function partSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/**
 * Which part is yours (played as the melody, highlighted and graded) and
 * which parts are drawn. Hidden parts still play. Indexes are score order.
 */
type PartView = { yours: number; shown: boolean[] };

/** The view the address asks for: ?part=viola&show=violin-1,viola */
function viewFromAddress(names: string[]): PartView {
  const params = new URLSearchParams(window.location.search);
  const find = (slug: string) => names.findIndex((name) => partSlug(name) === slug);
  const yours = Math.max(0, find(params.get("part") ?? ""));
  const listed = params.get("show")?.split(",").map(find).filter((index) => index >= 0);
  const shown = names.map((_, index) => (listed?.length ? listed.includes(index) : true));
  shown[yours] = true;
  return { yours, shown };
}

/** Puts the view in the address, so a link opens the same way. */
function viewToAddress(view: PartView, names: string[]) {
  const url = new URL(window.location.href);
  if (view.yours === 0) url.searchParams.delete("part");
  else url.searchParams.set("part", partSlug(names[view.yours]));
  if (view.shown.every(Boolean)) url.searchParams.delete("show");
  else {
    url.searchParams.set(
      "show",
      names.filter((_, index) => view.shown[index]).map(partSlug).join(","),
    );
  }
  // Commas read better in a shared link than %2C.
  window.history.replaceState(window.history.state, "", url.toString().replace(/%2C/g, ","));
}

/** Shows the parts in the view, engraves the score and reads it with your part first. */
function engraveParts(osmd: OpenSheetMusicDisplay, view: PartView | null) {
  osmd.Sheet.Instruments.forEach((instrument, index) => {
    instrument.Visible = !view || view.shown[index] || index === view.yours;
  });
  osmd.render();
  return extractScore(osmd, view?.yours ?? 0);
}

const verdicts: { id: Verdict; label: string; color: string }[] = [
  { id: "right", label: "Right", color: "#15803d" },
  { id: "early", label: "Early", color: "#7c3aed" },
  { id: "late", label: "Late", color: "#7c3aed" },
  { id: "sharp", label: "Sharp", color: "#d97706" },
  { id: "flat", label: "Flat", color: "#d97706" },
  { id: "wrong", label: "Wrong note", color: "#dc2626" },
  { id: "missed", label: "Not heard", color: "#9ca3af" },
];

type Tally = Record<Verdict, number>;
const emptyTally = (): Tally => ({
  right: 0,
  early: 0,
  late: 0,
  sharp: 0,
  flat: 0,
  wrong: 0,
  missed: 0,
});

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
  const micRef = useRef<Microphone | null>(null);
  const targetsRef = useRef<Target[]>([]);
  const scorerRef = useRef<PracticeScorer | null>(null);
  const resultsRef = useRef(new Map<number, NoteResult>());
  const highlighterRef = useRef<NoteHighlighter | null>(null);
  /** Colours "Check me" has given notes, which the highlight returns them to. */
  const marksRef = useRef(new Map<Note, string>());
  /** Which judged note each drawn note belongs to, for hovering. */
  const elementsRef = useRef(new Map<Element, number>());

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
  const [accompaniment, setAccompaniment] = useState(true);
  /** Every part of the score, yours first. */
  const [parts, setParts] = useState<PartInfo[]>([]);
  /** Names of the score's parts, in score order, for choosing one. */
  const [partNames, setPartNames] = useState<string[]>([]);
  /** The one part shown and played as yours, or null for the full score. */
  const [view, setView] = useState<PartView | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const layoutRef = useRef<Layout | null>(null);
  /** Volume of each part, 0 to 1, yours first. */
  const [volumes, setVolumes] = useState<number[]>([]);
  const [clickVolume, setClickVolume] = useState(1);
  const [mixing, setMixing] = useState(false);
  const [loop, setLoop] = useState(false);
  const [checking, setChecking] = useState(false);
  const [micError, setMicError] = useState("");
  const [heard, setHeard] = useState<string | null>(null);
  const [tally, setTally] = useState<Tally>(emptyTally);
  const [rhythm, setRhythm] = useState(true);
  const [hover, setHover] = useState<{
    result: NoteResult;
    target: Target;
    rect: DOMRect;
  } | null>(null);
  const rhythmRef = useRef(rhythm);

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
      highlighterRef.current?.update();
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
          cursorsOptions: [{ ...hiddenCursor, follow: true }],
        });
        osmdRef.current = osmd;
        await osmd.load(source);
        if (cancelled) return;
        // With more than one part, label each staff with its instrument.
        const instruments = osmd.Sheet.Instruments;
        osmd.setOptions({ drawPartNames: instruments.length > 1 });
        const names = instruments.map((instrument) => instrument.Name);
        const initialView = instruments.length > 1 ? viewFromAddress(names) : null;
        const initialLayout = savedLayout();
        layoutRef.current = initialLayout;
        setLayout(initialLayout);
        applyLayout(osmd, initialLayout);
        const score = engraveParts(osmd, initialView);
        setPartNames(names);
        setView(initialView);
        osmd.cursor.show();
        cursorStep.current = 0;
        const highlighter = new NoteHighlighter(osmd);
        highlighter.baseColor = (note) => marksRef.current.get(note) ?? NOTE_COLOR;
        highlighter.update();
        highlighterRef.current = highlighter;
        engine.setScore(score);
        targetsRef.current = targetsFrom(score.notes);
        resultsRef.current.clear();
        marksRef.current.clear();
        elementsRef.current.clear();
        scorerRef.current = null;
        setTally(emptyTally());
        const tempo = initialBpm ?? score.bpm ?? DEFAULT_BPM;
        engine.setBpm(tempo);
        setOriginalBpm(tempo);
        setBpm(tempo);
        setStepCount(Math.max(1, score.steps.length));
        const scoreParts = score.accompaniment.length > 0 ? score.parts : score.parts.slice(0, 1);
        setParts(scoreParts);
        setVolumes(scoreParts.map((_, part) => defaultVolume(part)));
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
      highlighterRef.current = null;
      osmdRef.current?.clear();
      osmdRef.current = null;
      container.innerHTML = "";
    };
  }, [source, initialBpm]);

  useEffect(() => {
    engineRef.current?.setOptions({
      metronome,
      countIn,
      melody,
      loop,
      // Turning the accompaniment off silences every part but yours.
      volumes: volumes.map((volume, part) => (part > 0 && !accompaniment ? 0 : volume)),
      clickVolume,
    });
  }, [metronome, countIn, melody, accompaniment, volumes, clickVolume, loop, status]);

  const changeBpm = useCallback((value: number) => {
    const next = Math.max(MIN_BPM, Math.min(MAX_BPM, Math.round(value)));
    setBpm(next);
    engineRef.current?.setBpm(next);
  }, []);

  /** Colours a judged note on the score, or back to black with null. */
  const markNote = useCallback((index: number, result: NoteResult | null) => {
    const osmd = osmdRef.current;
    const target = targetsRef.current[index];
    if (!osmd || !target) return;
    const verdict = result && verdictOf(result, rhythmRef.current);
    const color = verdict
      ? verdicts.find((v) => v.id === verdict)!.color
      : NOTE_COLOR;
    for (const note of target.notes) {
      if (!note.source) continue;
      if (result) marksRef.current.set(note.source, color);
      else marksRef.current.delete(note.source);
      colorNote(osmd, note.source, color);
      const element = noteElement(osmd, note.source);
      if (element && result) elementsRef.current.set(element, index);
      else if (element) elementsRef.current.delete(element);
    }
  }, []);

  // Resizing the window engraves the score again, in black: put the marks
  // and the highlight back once it has settled.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        elementsRef.current.clear();
        setHover(null);
        for (const [index, result] of resultsRef.current) markNote(index, result);
        highlighterRef.current?.refresh();
      }, 600);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [markNote]);

  // Printing: engrave the score as separate pages at the printed width, so
  // nothing runs off the right edge and page breaks fall between systems.
  // Afterwards, go back to one continuous score sized to the window.
  useEffect(() => {
    const engrave = (pages: boolean) => {
      const osmd = osmdRef.current;
      const container = containerRef.current;
      if (!osmd || !container || status !== "ready") return;
      container.style.width = pages ? `${PRINT_WIDTH_PX}px` : "";
      if (pages) osmd.setCustomPageFormat(PRINT_WIDTH_PX, PRINT_WIDTH_PX * PRINT_PAGE_RATIO);
      else osmd.setPageFormat("Endless");
      // Print at full size in wrapped lines, whatever the screen shows.
      const screen = layoutRef.current ?? { zoom: 1, oneLine: false };
      applyLayout(osmd, pages ? { zoom: 1, oneLine: false } : screen);
      osmd.render();
      elementsRef.current.clear();
      setHover(null);
      for (const [index, result] of resultsRef.current) markNote(index, result);
      // The blue playing note is for the screen, not the printed copy.
      if (pages) highlighterRef.current?.clear();
      else highlighterRef.current?.refresh();
    };
    const before = () => engrave(true);
    const after = () => engrave(false);
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, [markNote, status]);

  /** Draws the score at another size or layout, keeping marks and the highlight. */
  const changeLayout = useCallback(
    (next: Layout) => {
      const osmd = osmdRef.current;
      if (!osmd) return;
      const tidy = { zoom: clampZoom(next.zoom), oneLine: next.oneLine };
      layoutRef.current = tidy;
      setLayout(tidy);
      try {
        localStorage.setItem(LAYOUT_KEY, JSON.stringify(tidy));
      } catch {
        // Not saved: it still applies to this page.
      }
      applyLayout(osmd, tidy);
      osmd.render();
      elementsRef.current.clear();
      setHover(null);
      for (const [index, result] of resultsRef.current) markNote(index, result);
      highlighterRef.current?.refresh();
      // Bring the playing note back into view.
      osmd.cursor.update();
    },
    [markNote],
  );

  /** Shows the details of the judged note under the pointer, if any. */
  const showDetail = useCallback((event: React.PointerEvent | React.MouseEvent) => {
    let element = event.target as Element | null;
    while (element && element !== event.currentTarget) {
      const index = elementsRef.current.get(element);
      const result = index === undefined ? undefined : resultsRef.current.get(index);
      if (index !== undefined && result) {
        setHover({
          result,
          target: targetsRef.current[index],
          rect: element.getBoundingClientRect(),
        });
        return;
      }
      element = element.parentElement;
    }
    setHover(null);
  }, []);

  // The details are placed beside the note, so hide them on scrolling.
  useEffect(() => {
    if (!hover) return;
    const hide = () => setHover(null);
    window.addEventListener("scroll", hide, { passive: true, capture: true });
    return () => window.removeEventListener("scroll", hide, { capture: true });
  }, [hover]);

  /** Counts the marks on the score. */
  const updateTally = useCallback(() => {
    const next = emptyTally();
    for (const r of resultsRef.current.values()) {
      next[verdictOf(r, rhythmRef.current)]++;
    }
    setTally(next);
  }, []);

  /** Turns rhythm checking on or off, and re-marks the notes already played. */
  const changeRhythm = useCallback(
    (on: boolean) => {
      rhythmRef.current = on;
      setRhythm(on);
      for (const [index, result] of resultsRef.current) markNote(index, result);
      updateTally();
    },
    [markNote, updateTally],
  );

  const clearMarks = useCallback(() => {
    for (const index of resultsRef.current.keys()) markNote(index, null);
    resultsRef.current.clear();
    elementsRef.current.clear();
    scorerRef.current = null;
    setHover(null);
    setTally(emptyTally());
  }, [markNote]);

  /** Changes which part is yours and which parts are drawn. */
  const changeView = useCallback(
    (next: PartView) => {
      const osmd = osmdRef.current;
      const engine = engineRef.current;
      if (!osmd || !engine) return;
      engine.pause();
      clearMarks();
      const score = engraveParts(osmd, next);
      osmd.cursor.reset();
      cursorStep.current = 0;
      engine.setScore(score);
      targetsRef.current = targetsFrom(score.notes);
      highlighterRef.current?.refresh();
      setStep(0);
      setStepCount(Math.max(1, score.steps.length));
      // The mixer lists your part first: keep the other parts' volumes by name.
      setVolumes(
        score.parts.map((part, index) => {
          const old = parts.findIndex((p) => p.name === part.name);
          return index > 0 && old > 0 ? (volumes[old] ?? defaultVolume(index)) : defaultVolume(index);
        }),
      );
      setParts(score.parts);
      setView(next);
      viewToAddress(next, osmd.Sheet.Instruments.map((instrument) => instrument.Name));
    },
    [clearMarks, parts, volumes],
  );

  const togglePlay = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (engine.isPlaying) {
      engine.pause();
      return;
    }
    // Starting again from the top: a fresh attempt.
    if (micRef.current && cursorStep.current === 0) clearMarks();
    void engine.play();
  }, [clearMarks]);

  const toggleChecking = useCallback(
    async (on: boolean) => {
      setMicError("");
      if (!on) {
        micRef.current?.close();
        micRef.current = null;
        setChecking(false);
        setHeard(null);
        return;
      }
      const engine = engineRef.current;
      if (!engine) return;
      try {
        // Uses the playback clock, so readings line up with the score.
        const ctx = engine.context;
        void ctx.resume();
        micRef.current = await openMicrophone(ctx);
      } catch (cause) {
        setMicError(
          cause instanceof Error && cause.message === "unsupported"
            ? "This browser can’t use the microphone here. It needs a secure (https) page."
            : "The microphone was blocked. Allow it in your browser’s site settings and try again.",
        );
        return;
      }
      setChecking(true);
      // The tune's own sound would be heard as your playing.
      setMelody(false);
    },
    [],
  );

  // While checking and playing, read the microphone every frame and hand
  // the pitch, placed at its moment in the score, to the scorer.
  useEffect(() => {
    const engine = engineRef.current;
    const mic = micRef.current;
    if (!checking || !playing || !engine || !mic) return;
    scorerRef.current ??= new PracticeScorer(targetsRef.current);
    const scorer = scorerRef.current;
    scorer.onResult = (index, result) => {
      resultsRef.current.set(index, result);
      markNote(index, result);
      updateTally();
    };
    // Readings are placed when the sound was made, not when it was read.
    // The player follows what they hear, which reaches them after the
    // speaker delay, and the microphone adds its own delay on the way back.
    const ctx = engine.context;
    const delay = mic.latency + (ctx.baseLatency || 0) + (ctx.outputLatency || 0);

    let frame = 0;
    const tick = () => {
      const { pitch, rms } = mic.read();
      const midi = pitch ? 69 + 12 * Math.log2(pitch.frequency / 440) : null;
      if (pitch) {
        const note = nearestNote(pitch.frequency);
        setHeard(`${note.name}${note.octave}`);
      } else {
        setHeard(null);
      }
      const time = ctx.currentTime - delay;
      const pos = engine.positionAt(time);
      if (pos !== null) {
        scorer.add({ pos, time, midi, rms, secondsPerWhole: 240 / engine.tempo });
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      scorer.finish();
      setHeard(null);
    };
  }, [checking, playing, markNote, updateTally]);

  // Release the microphone when leaving the page.
  useEffect(() => () => micRef.current?.close(), []);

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
    <div className={compact ? "" : "pb-44 sm:pb-32 print:pb-0"}>
      {micError && (
        <p role="alert" className="mb-3 rounded-lg border border-line bg-white p-3 text-sm text-accent print:hidden">
          {micError}
        </p>
      )}
      {checking && (
        <CheckPanel
          tally={tally}
          heard={heard}
          playing={playing}
          melody={melody}
          accompaniment={accompaniment && parts.length > 1}
          rhythm={rhythm}
          onRhythmChange={changeRhythm}
          onClear={clearMarks}
        />
      )}
      {view && partNames.length > 1 && (
        <PartsPanel names={partNames} view={view} disabled={!ready} onChange={changeView} />
      )}
      <div className="relative rounded-xl border border-line bg-white p-2 shadow-sm sm:p-6 print:border-0 print:p-0 print:shadow-none">
        {layout && (
          <LayoutControls layout={layout} disabled={!ready} onChange={changeLayout} />
        )}
        {status === "loading" && (
          <p className="p-6 text-center text-muted print:hidden">
            Engraving the score…
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="p-6 text-center text-accent">
            Couldn’t open this score. {error}
          </p>
        )}
        <div
          ref={containerRef}
          className="osmd-score min-h-24 w-full overflow-x-auto print:overflow-visible"
          onPointerOver={showDetail}
          onPointerLeave={() => setHover(null)}
          onClick={showDetail}
        />
        {hover && (
          <NoteDetail
            result={hover.result}
            target={hover.target}
            rect={hover.rect}
            rhythm={rhythm}
          />
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-paper/95 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3">
          {mixing && (
            <MixPanel
              parts={parts}
              volumes={volumes}
              muted={parts.map((_, part) => (part === 0 ? !melody : !accompaniment))}
              onVolumeChange={(part, volume) =>
                setVolumes((current) => current.map((v, i) => (i === part ? volume : v)))
              }
              clickVolume={clickVolume}
              onClickVolumeChange={setClickVolume}
              onReset={() => {
                setVolumes(parts.map((_, part) => defaultVolume(part)));
                setClickVolume(1);
              }}
            />
          )}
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
              <Toggle
                label={!view || view.yours === 0 ? "Melody" : (parts[0]?.name ?? "Melody")}
                on={melody}
                onChange={setMelody}
              />
              {parts.length > 1 && (
                <Toggle
                  label={parts.length === 2 ? parts[1].name : "Accompaniment"}
                  on={accompaniment}
                  onChange={setAccompaniment}
                />
              )}
              <Toggle label="Metronome" on={metronome} onChange={setMetronome} />
              <Toggle label="Count-in" on={countIn} onChange={setCountIn} />
              <Toggle label="Loop" on={loop} onChange={setLoop} />
              <Toggle
                label="Check me"
                on={checking}
                onChange={(on) => void toggleChecking(on)}
              />
              <Toggle label="Mix" on={mixing} onChange={setMixing} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Zoom and line layout, at the top of the score. */
function LayoutControls({
  layout,
  disabled,
  onChange,
}: {
  layout: Layout;
  disabled: boolean;
  onChange: (layout: Layout) => void;
}) {
  const button =
    "flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-sm font-medium transition hover:bg-paper disabled:opacity-40";
  return (
    <div
      role="toolbar"
      aria-label="Score view"
      className="mb-2 flex flex-wrap items-center justify-end gap-x-3 gap-y-2 text-sm print:hidden"
    >
      <div className="flex items-center rounded-full border border-line">
        <button
          type="button"
          aria-label="Zoom out"
          title="Zoom out"
          disabled={disabled || layout.zoom <= MIN_ZOOM}
          onClick={() => onChange({ ...layout, zoom: layout.zoom - 0.1 })}
          className={button}
        >
          −
        </button>
        <button
          type="button"
          title="Reset zoom"
          disabled={disabled}
          onClick={() => onChange({ ...layout, zoom: 1 })}
          className={`${button} w-14 tabular-nums`}
        >
          {Math.round(layout.zoom * 100)}%
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          title="Zoom in"
          disabled={disabled || layout.zoom >= MAX_ZOOM}
          onClick={() => onChange({ ...layout, zoom: layout.zoom + 0.1 })}
          className={button}
        >
          +
        </button>
      </div>
      <div className="flex items-center rounded-full border border-line p-0.5" role="group" aria-label="Layout">
        {[
          { oneLine: false, label: "Lines" },
          { oneLine: true, label: "One line" },
        ].map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={layout.oneLine === option.oneLine}
            disabled={disabled}
            onClick={() => onChange({ ...layout, oneLine: option.oneLine })}
            className={`rounded-full px-3 py-1 font-medium transition disabled:opacity-40 ${
              layout.oneLine === option.oneLine ? "bg-ink text-paper" : "hover:bg-paper"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * For a score with several parts: which one you play, and which are drawn
 * (on screen and in print). Hidden parts still play along.
 */
function PartsPanel({
  names,
  view,
  disabled,
  onChange,
}: {
  names: string[];
  view: PartView;
  disabled: boolean;
  onChange: (view: PartView) => void;
}) {
  const shownCount = view.shown.filter(Boolean).length;
  const setShown = (shown: boolean[]) => onChange({ ...view, shown });
  return (
    <section
      aria-label="Parts"
      className="mb-3 flex flex-col gap-3 rounded-xl border border-line bg-white p-3 text-sm shadow-sm sm:p-4 print:hidden"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
        <label className="flex shrink-0 items-center gap-2">
          <span className="font-semibold">You play</span>
          <select
            value={view.yours}
            disabled={disabled}
            onChange={(event) => {
              const yours = Number(event.target.value);
              // Showing just your part keeps showing just your (new) part.
              const justMine = shownCount === 1;
              onChange({
                yours,
                shown: view.shown.map((on, i) => i === yours || (on && !justMine)),
              });
            }}
            className="rounded-full border border-line bg-paper px-3 py-1.5 text-ink"
          >
            {names.map((name, index) => (
              <option key={index} value={index}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="flex min-w-0 flex-wrap items-center gap-1.5" disabled={disabled}>
          <legend className="sr-only">Parts shown on the score</legend>
          <span aria-hidden="true" className="mr-1 font-semibold">
            Show
          </span>
          {names.map((name, index) => {
            const yours = index === view.yours;
            const on = view.shown[index] || yours;
            return (
              <label
                key={index}
                title={yours ? "Your part is always shown" : undefined}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1 font-medium transition ${
                  yours
                    ? "cursor-default border-accent bg-accent/10 text-accent"
                    : on
                      ? "cursor-pointer border-ink bg-white"
                      : "cursor-pointer border-line text-muted hover:border-ink/40"
                }`}
              >
                {yours ? (
                  <span
                    aria-hidden="true"
                    className="flex size-3.5 items-center justify-center rounded-[3px] bg-accent text-[10px] leading-none text-white"
                  >
                    ✓
                  </span>
                ) : (
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={(event) =>
                      setShown(view.shown.map((v, i) => (i === index ? event.target.checked : v)))
                    }
                    className="size-3.5 accent-accent"
                  />
                )}
                {name}
                {yours && <span className="text-xs font-normal">(you)</span>}
              </label>
            );
          })}
          <span className="mx-1 h-4 w-px bg-line" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setShown(names.map(() => true))}
            disabled={shownCount === names.length}
            className="rounded-full px-2.5 py-1 font-medium text-accent hover:bg-paper disabled:text-muted disabled:opacity-60"
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setShown(names.map((_, i) => i === view.yours))}
            disabled={shownCount === 1}
            className="rounded-full px-2.5 py-1 font-medium text-accent hover:bg-paper disabled:text-muted disabled:opacity-60"
          >
            Just mine
          </button>
        </fieldset>
      </div>
      <p className="text-xs text-muted">
        Hidden parts still play: set their volume, or turn them off, in Mix. Print
        prints the parts shown.
      </p>
    </section>
  );
}

/** A volume slider for each part, and one for the clicks. */
function MixPanel({
  parts,
  volumes,
  muted,
  onVolumeChange,
  clickVolume,
  onClickVolumeChange,
  onReset,
}: {
  parts: PartInfo[];
  volumes: number[];
  muted: boolean[];
  onVolumeChange: (part: number, volume: number) => void;
  clickVolume: number;
  onClickVolumeChange: (volume: number) => void;
  onReset: () => void;
}) {
  const rows = [
    ...parts.map((part, index) => ({
      label: index === 0 ? `${part.name} (your part)` : part.name,
      volume: volumes[index] ?? defaultVolume(index),
      muted: muted[index],
      onChange: (volume: number) => onVolumeChange(index, volume),
    })),
    {
      label: "Metronome and count-in",
      volume: clickVolume,
      muted: false,
      onChange: onClickVolumeChange,
    },
  ];
  return (
    <div className="flex flex-col gap-2 border-b border-line pb-3 text-sm">
      <div className="flex items-center justify-between">
        <p className="font-medium">Mix</p>
        <button
          type="button"
          onClick={onReset}
          className="text-accent underline underline-offset-2"
        >
          Reset
        </button>
      </div>
      <div className="grid grid-cols-[minmax(0,12rem)_1fr_3.5rem] items-center gap-x-3 gap-y-2">
        {rows.map((row) => (
          <label key={row.label} className="contents">
            <span className="truncate">{row.label}</span>
            <input
              type="range"
              className="w-full accent-accent"
              min={0}
              max={100}
              value={Math.round(row.volume * 100)}
              onChange={(event) => row.onChange(Number(event.target.value) / 100)}
            />
            <span className="text-right tabular-nums text-muted">
              {row.muted ? "off" : `${Math.round(row.volume * 100)}%`}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

/** Live feedback and the running tally while your playing is checked. */
function CheckPanel({
  tally,
  heard,
  playing,
  melody,
  accompaniment,
  rhythm,
  onRhythmChange,
  onClear,
}: {
  tally: Tally;
  heard: string | null;
  playing: boolean;
  melody: boolean;
  accompaniment: boolean;
  rhythm: boolean;
  onRhythmChange: (on: boolean) => void;
  onClear: () => void;
}) {
  const judged = Object.values(tally).reduce((a, b) => a + b, 0);
  return (
    <div className="mb-3 flex flex-col gap-2 rounded-xl border border-line bg-white p-4 text-sm shadow-sm print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="font-medium" aria-live="polite">
          {judged > 0 ? (
            <>
              {tally.right} of {judged} notes right
              <span className="ml-1 font-normal text-muted">
                ({Math.round((tally.right / judged) * 100)}%)
              </span>
            </>
          ) : playing ? (
            "Listening…"
          ) : (
            "Press Play and play along. Each note is marked as you go."
          )}
        </p>
        <div className="flex items-center gap-4">
          {playing && (
            <p className="tabular-nums text-muted">
              Hearing: <strong className="text-ink">{heard ?? "–"}</strong>
            </p>
          )}
          <Toggle label="Rhythm" on={rhythm} onChange={onRhythmChange} />
        </div>
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        {verdicts
          .filter((v) => rhythm || (v.id !== "early" && v.id !== "late"))
          .map((v) => (
          <li key={v.id} className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block size-2.5 rounded-full"
              style={{ background: v.color }}
            />
            {v.label}
            <span className="tabular-nums text-muted">{tally[v.id]}</span>
          </li>
          ))}
        {judged > 0 && (
          <li className="ml-auto">
            <button
              type="button"
              onClick={onClear}
              className="text-accent underline underline-offset-2"
            >
              Clear marks
            </button>
          </li>
        )}
      </ul>
      <p className="text-xs text-muted">
        {rhythm
          ? "Each note is checked for pitch, and for starting on time. Turn Rhythm off to check pitch only. "
          : "Only the pitch of each note is checked, not when it starts. "}
        {melody
          ? "The tune is playing aloud, so the microphone may hear it as you: wear headphones."
          : accompaniment
            ? "Your part is silent and the accompaniment plays; wear headphones so the microphone hears only you."
            : "The tune’s own sound is off so the microphone hears only you; turn Melody on if you wear headphones."}
      </p>
    </div>
  );
}

const midiName = (midi: number) => {
  const note = nearestNote(midiFrequency(midi));
  return `${note.name}${note.octave}`;
};

/** Furthest the chart reaches either side, in milliseconds and cents. */
const CHART_MS = 250;
const CHART_CENTS = 50;

/**
 * How one judged note went: a chart with timing across (early to late) and
 * pitch up and down (flat to sharp), and the numbers in words.
 */
function NoteDetail({
  result,
  target,
  rect,
  rhythm,
}: {
  result: NoteResult;
  target: Target;
  rect: DOMRect;
  rhythm: boolean;
}) {
  const verdict = verdicts.find((v) => v.id === verdictOf(result, rhythm))!;
  const expected = target.midis.map(midiName).join(" + ");
  const tuned = result.pitch === "right" || result.pitch === "sharp" || result.pitch === "flat";

  const width = 216;
  const height = tuned ? 286 : 96;
  const left = Math.max(8, Math.min(window.innerWidth - width - 8, rect.left + rect.width / 2 - width / 2));
  const above = rect.top - height - 10 > 8;
  const top = above ? rect.top - height - 10 : rect.bottom + 10;

  const ms = result.offsetMs;
  const msText = ms ? `${Math.abs(ms)} ms ${ms < 0 ? "early" : "late"}` : "";
  const timingText =
    ms === null
      ? "Couldn’t tell when it started"
      : Math.abs(ms) <= (result.toleranceMs ?? 0)
        ? ms
          ? `On time (${msText})`
          : "On time"
        : msText;
  const { cents } = result;
  const centsText = cents ? `${Math.abs(cents)} cents ${cents < 0 ? "flat" : "sharp"}` : "";
  const pitchText =
    Math.abs(cents) <= TOLERANCE_CENTS
      ? cents
        ? `In tune (${centsText})`
        : "In tune"
      : centsText;

  return (
    <div
      role="tooltip"
      className="pointer-events-none fixed z-20 rounded-lg border border-line bg-white p-3 text-sm shadow-lg"
      style={{ left, top, width }}
    >
      <p className="flex items-baseline justify-between gap-2">
        <strong className="text-base">{expected}</strong>
        <span className="font-medium" style={{ color: verdict.color }}>
          {verdict.label}
        </span>
      </p>
      {result.pitch === "wrong" && (
        <p className="mt-1 text-muted">
          Heard {result.heard !== null ? midiName(result.heard) : "another note"} instead.
        </p>
      )}
      {result.pitch === "missed" && (
        <p className="mt-1 text-muted">No clear note was heard while it should have sounded.</p>
      )}
      {tuned && (
        <>
          <Quadrant result={result} />
          <p className="tabular-nums">{pitchText}</p>
          <p className="tabular-nums">
            {timingText}
            {!rhythm && result.offsetMs !== null && (
              <span className="text-muted"> · rhythm not checked</span>
            )}
          </p>
        </>
      )}
    </div>
  );
}

/** The chart: early–late across, flat–sharp up and down, the allowance shaded. */
function Quadrant({ result }: { result: NoteResult }) {
  // The plot, with room around it for the axis labels.
  const pad = 16;
  const plot = 128;
  const size = plot + pad * 2;
  const mid = size / 2;
  const reach = plot / 2 - 6;
  const x = (ms: number) =>
    mid + (Math.max(-CHART_MS, Math.min(CHART_MS, ms)) / CHART_MS) * reach;
  const y = (cents: number) =>
    mid -
    (Math.max(-CHART_CENTS, Math.min(CHART_CENTS, cents)) / CHART_CENTS) * reach;
  const tolMs = result.toleranceMs ?? 0;
  const dotY = y(result.cents);
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto my-1 block w-44" aria-hidden="true">
      <rect x={pad} y={pad} width={plot} height={plot} rx="6" fill="var(--paper)" stroke="var(--line)" />
      <rect
        x={x(-tolMs)}
        y={y(TOLERANCE_CENTS)}
        width={x(tolMs) - x(-tolMs)}
        height={y(-TOLERANCE_CENTS) - y(TOLERANCE_CENTS)}
        fill="#dcfce7"
        stroke="#86efac"
      />
      <line x1={mid} y1={pad} x2={mid} y2={pad + plot} stroke="var(--line)" />
      <line x1={pad} y1={mid} x2={pad + plot} y2={mid} stroke="var(--line)" />
      <text x={mid} y={pad - 5} textAnchor="middle" fontSize="9" fill="var(--muted)">sharp</text>
      <text x={mid} y={size - 4} textAnchor="middle" fontSize="9" fill="var(--muted)">flat</text>
      <text x={pad - 5} y={mid} textAnchor="middle" fontSize="9" fill="var(--muted)" transform={`rotate(-90 ${pad - 5} ${mid})`}>early</text>
      <text x={size - pad + 5} y={mid} textAnchor="middle" fontSize="9" fill="var(--muted)" transform={`rotate(90 ${size - pad + 5} ${mid})`}>late</text>
      {result.offsetMs !== null ? (
        <circle cx={x(result.offsetMs)} cy={dotY} r="5" fill="var(--ink)" />
      ) : (
        // Start not found: only the pitch is known.
        <line x1={pad + 6} y1={dotY} x2={pad + plot - 6} y2={dotY} stroke="var(--ink)" strokeWidth="2" strokeDasharray="3 3" />
      )}
    </svg>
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
