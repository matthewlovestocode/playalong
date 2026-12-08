"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { tuneToMusicXml } from "@/lib/musicxml";
import Player from "./Player";

const STORAGE_KEY = "playalong.composition";

type Piece = {
  title: string;
  fifths: number;
  time: [number, number];
  bpm: number;
  /** The tune in the app's text notation, without bar lines. */
  notes: string;
};

const EMPTY: Piece = {
  title: "My tune",
  fifths: 0,
  time: [4, 4],
  bpm: 90,
  notes: "",
};

const KEYS: [number, string][] = [
  [-6, "G♭ major / E♭ minor"],
  [-5, "D♭ major / B♭ minor"],
  [-4, "A♭ major / F minor"],
  [-3, "E♭ major / C minor"],
  [-2, "B♭ major / G minor"],
  [-1, "F major / D minor"],
  [0, "C major / A minor"],
  [1, "G major / E minor"],
  [2, "D major / B minor"],
  [3, "A major / F♯ minor"],
  [4, "E major / C♯ minor"],
  [5, "B major / G♯ minor"],
  [6, "F♯ major / D♯ minor"],
];

const TIMES: [number, number][] = [
  [2, 4],
  [3, 4],
  [4, 4],
  [2, 2],
  [3, 8],
  [6, 8],
];

/** Note lengths in divisions, 24 to a quarter note, longest first. */
const LENGTHS: [number, string][] = [
  [96, "w"],
  [72, "h."],
  [48, "h"],
  [36, "q."],
  [24, "q"],
  [18, "e."],
  [12, "e"],
  [9, "s."],
  [6, "s"],
  [3, "t"],
];
const BASE: Record<string, number> = { w: 96, h: 48, q: 24, e: 12, s: 6, t: 3 };

const DURATIONS: { code: string; label: string; key: string }[] = [
  { code: "w", label: "Whole", key: "1" },
  { code: "h", label: "Half", key: "2" },
  { code: "q", label: "Quarter", key: "3" },
  { code: "e", label: "Eighth", key: "4" },
  { code: "s", label: "Sixteenth", key: "5" },
];

type Accidental = "key" | "#" | "b" | "n";
const ACCIDENTALS: { code: Accidental; label: string }[] = [
  { code: "key", label: "In key" },
  { code: "#", label: "♯" },
  { code: "b", label: "♭" },
  { code: "n", label: "♮" },
];

const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
const SEMITONES = [0, 2, 4, 5, 7, 9, 11];
const SHARP_ORDER = ["F", "C", "G", "D", "A", "E", "B"];
const FLAT_ORDER = ["B", "E", "A", "D", "G", "C", "F"];

/** Staff positions the picker offers: G3 (open G string) up to E6. */
const LOWEST_STEP = 3 * 7 + 4;
const STEP_COUNT = 20;

function keyAccidental(letter: string, fifths: number): string {
  if (fifths > 0 && SHARP_ORDER.slice(0, fifths).includes(letter)) return "#";
  if (fifths < 0 && FLAT_ORDER.slice(0, -fifths).includes(letter)) return "b";
  return "";
}

function tokenLength(token: string): number {
  const match = /:([whqest])(3)?(\.)?/.exec(token);
  if (!match) return /^(?:[A-G]|r)/.test(token) ? 24 : 0;
  let length = BASE[match[1]];
  if (match[2]) length = (length * 2) / 3;
  if (match[3]) length *= 1.5;
  return length;
}

/** Splits a length into note values, longest first. */
function decompose(length: number): string[] {
  const out: string[] = [];
  let rest = length;
  for (const [size, code] of LENGTHS) {
    while (rest >= size - 1e-9) {
      out.push(code);
      rest -= size;
    }
  }
  return out;
}

function measureLength([beats, beatType]: [number, number]): number {
  return (beats * 96) / beatType;
}

/** Divisions already used in the bar that is currently being filled. */
function usedInBar(notes: string, time: [number, number]): number {
  const total = notes
    .split(/\s+/)
    .reduce((sum, token) => sum + tokenLength(token), 0);
  return total % measureLength(time);
}

/**
 * Notation for one new note, tied across bar lines where it does not fit in
 * what is left of the current bar.
 */
function notate(
  pitch: string | null,
  length: number,
  notes: string,
  time: [number, number],
): string[] {
  const measure = measureLength(time);
  let room = measure - usedInBar(notes, time);
  const codes: string[] = [];
  let left = length;
  while (left > 1e-9) {
    const part = Math.min(left, room);
    codes.push(...decompose(part));
    left -= part;
    room = measure;
  }
  return codes.map((code, index) =>
    pitch
      ? `${pitch}:${code}${index < codes.length - 1 ? "~" : ""}`
      : `r:${code}`,
  );
}

function toXml(piece: Piece): string {
  // Fill the last bar with rests so it is drawn at full width.
  const measure = measureLength(piece.time);
  const used = usedInBar(piece.notes, piece.time);
  const missing = used > 0 || !piece.notes.trim() ? measure - used : 0;
  const padding = decompose(missing).map((code) => `r:${code}`);
  return tuneToMusicXml({
    slug: "composition",
    title: piece.title || "Untitled",
    composer: "",
    key: "",
    fifths: piece.fifths,
    time: piece.time,
    bpm: piece.bpm,
    level: "Easy",
    notes: `${piece.notes} ${padding.join(" ")}`,
  });
}

function load(): Piece {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) return { ...EMPTY, ...(JSON.parse(saved) as Partial<Piece>) };
  } catch {
    // Unreadable or blocked storage: start with an empty page.
  }
  return EMPTY;
}

const noop = () => () => {};

export default function Composer() {
  // The saved tune lives in the browser, so wait for it before drawing.
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  if (!mounted) return <p className="text-muted">Loading your tune…</p>;
  return <Editor />;
}

function Editor() {
  const [piece, setPiece] = useState<Piece>(load);
  const [duration, setDuration] = useState("q");
  const [dotted, setDotted] = useState(false);
  const [accidental, setAccidental] = useState<Accidental>("key");
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(piece));
    } catch {
      // Saving is a convenience; composing still works without it.
    }
  }, [piece]);

  const { xml, error } = useMemo(() => {
    try {
      return { xml: toXml(piece), error: "" };
    } catch (cause) {
      return {
        xml: null,
        error: cause instanceof Error ? cause.message : "Cannot read the notes.",
      };
    }
  }, [piece]);
  // Keep showing the last score that worked while the text has a mistake.
  const [shown, setShown] = useState(xml);
  if (xml && xml !== shown) setShown(xml);

  const length = BASE[duration] * (dotted ? 1.5 : 1);

  const add = useCallback(
    (pitch: string | null) => {
      setPiece((current) => ({
        ...current,
        notes: [
          current.notes.trim(),
          ...notate(pitch, length, current.notes, current.time),
        ]
          .filter(Boolean)
          .join(" "),
      }));
    },
    [length],
  );

  const spell = useCallback(
    (letter: string, octave: number) => {
      const sign =
        accidental === "key"
          ? keyAccidental(letter, piece.fifths)
          : accidental === "n"
            ? ""
            : accidental;
      return `${letter}${sign}${octave}`;
    },
    [accidental, piece.fifths],
  );

  const addStep = (step: number) => {
    const absolute = LOWEST_STEP + step;
    add(spell(LETTERS[absolute % 7], Math.floor(absolute / 7)));
  };

  /** Adds a note by letter name, in the octave nearest the previous note. */
  const addLetter = useCallback(
    (letter: string) => {
      const previous = [...piece.notes.matchAll(/([A-G])(?:##|bb|#|b)?(\d)/g)].pop();
      const index = LETTERS.indexOf(letter);
      let octave = 4;
      if (previous) {
        const last =
          Number(previous[2]) * 12 + SEMITONES[LETTERS.indexOf(previous[1])];
        octave = [-1, 0, 1]
          .map((shift) => Number(previous[2]) + shift)
          .sort(
            (a, b) =>
              Math.abs(a * 12 + SEMITONES[index] - last) -
              Math.abs(b * 12 + SEMITONES[index] - last),
          )[0];
      }
      // Stay on the violin: nothing below the open G string.
      if (octave * 7 + index < LOWEST_STEP) octave++;
      add(spell(letter, Math.min(octave, 6)));
    },
    [add, piece.notes, spell],
  );

  const undo = useCallback(() => {
    setPiece((current) => {
      const tokens = current.notes.trim().split(/\s+/).filter(Boolean);
      tokens.pop();
      // A note split over a bar line was one click, so remove all of it.
      while (tokens.length && tokens[tokens.length - 1].endsWith("~")) {
        tokens.pop();
      }
      return { ...current, notes: tokens.join(" ") };
    });
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target instanceof Element && target.closest("input, select, textarea")) return;
      const key = event.key.toLowerCase();
      const chosen = DURATIONS.find((d) => d.key === key);
      if (chosen) setDuration(chosen.code);
      else if (key === ".") setDotted((on) => !on);
      else if (key === "r") add(null);
      else if (key === "backspace") undo();
      else if (key.length === 1 && "abcdefg".includes(key)) {
        addLetter(key.toUpperCase());
      } else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [add, addLetter, undo]);

  const download = () => {
    if (!xml) return;
    const url = URL.createObjectURL(
      new Blob([xml], { type: "application/vnd.recordare.musicxml+xml" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `${piece.title.trim() || "tune"}.musicxml`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const clear = () => {
    if (!piece.notes.trim() || window.confirm("Erase every note in this tune?")) {
      setPiece((current) => ({ ...current, notes: "" }));
    }
  };

  const field = "rounded-lg border border-line bg-white px-3 py-2 text-sm";
  const chip = (on: boolean) =>
    `rounded-full border px-3 py-1.5 text-sm font-medium transition ${
      on ? "border-ink bg-ink text-paper" : "border-line bg-white hover:border-accent"
    }`;

  return (
    <div className="flex flex-col gap-6 pb-44 sm:pb-32">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight">Compose</h1>
        <p className="mt-2 text-muted">
          Click the staff to write a note, then press Play to hear it. Your tune
          is saved in this browser.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <label className="flex flex-col gap-1 text-sm font-medium">
          Title
          <input
            className={field}
            value={piece.title}
            onChange={(event) => setPiece({ ...piece, title: event.target.value })}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Key
          <select
            className={field}
            value={piece.fifths}
            onChange={(event) =>
              setPiece({ ...piece, fifths: Number(event.target.value) })
            }
          >
            {KEYS.map(([fifths, name]) => (
              <option key={fifths} value={fifths}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Time
          <select
            className={field}
            value={piece.time.join("/")}
            onChange={(event) => {
              const [beats, beatType] = event.target.value.split("/").map(Number);
              setPiece({ ...piece, time: [beats, beatType] });
            }}
          >
            {TIMES.map((time) => (
              <option key={time.join("/")}>{time.join("/")}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Tempo (bpm)
          <input
            type="number"
            min={30}
            max={200}
            className={`${field} w-24`}
            value={piece.bpm}
            onChange={(event) =>
              setPiece({
                ...piece,
                bpm: Math.max(30, Math.min(200, Number(event.target.value) || 90)),
              })
            }
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="text-sm text-accent">
          {error}. The score shows the last version that worked.
        </p>
      )}

      {shown && <Player source={shown} compact />}

      <div className="flex flex-col gap-5 rounded-xl border border-line bg-white p-4 sm:flex-row sm:p-5">
        <StaffPicker
          hover={hover}
          onHover={setHover}
          onPick={addStep}
          label={(step) => {
            const absolute = LOWEST_STEP + step;
            return spell(LETTERS[absolute % 7], Math.floor(absolute / 7))
              .replace("#", "♯")
              .replace(/b(?=\d)/, "♭");
          }}
        />

        <div className="flex flex-1 flex-col gap-4">
          <Row label="Length">
            {DURATIONS.map((d) => (
              <button
                key={d.code}
                type="button"
                aria-pressed={duration === d.code}
                onClick={() => setDuration(d.code)}
                className={chip(duration === d.code)}
              >
                {d.label}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={dotted}
              onClick={() => setDotted(!dotted)}
              className={chip(dotted)}
            >
              Dotted
            </button>
          </Row>
          <Row label="Accidental">
            {ACCIDENTALS.map((a) => (
              <button
                key={a.code}
                type="button"
                aria-pressed={accidental === a.code}
                aria-label={
                  { key: "In key", "#": "Sharp", b: "Flat", n: "Natural" }[a.code]
                }
                onClick={() => setAccidental(a.code)}
                className={chip(accidental === a.code)}
              >
                {a.label}
              </button>
            ))}
          </Row>
          <Row label="Add">
            {LETTERS.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => addLetter(letter)}
                className={chip(false)}
              >
                {letter}
              </button>
            ))}
            <button
              type="button"
              onClick={() => add(null)}
              className={chip(false)}
            >
              Rest
            </button>
          </Row>
          <Row label="Edit">
            <button
              type="button"
              onClick={undo}
              disabled={!piece.notes.trim()}
              className={`${chip(false)} disabled:opacity-40`}
            >
              Delete last note
            </button>
            <button type="button" onClick={clear} className={chip(false)}>
              Clear
            </button>
            <button
              type="button"
              onClick={download}
              disabled={!xml}
              className={`${chip(false)} disabled:opacity-40`}
            >
              Download MusicXML
            </button>
          </Row>
          <p className="text-sm text-muted">
            Keyboard: A–G add a note, R a rest, 1–5 choose the length, . dots
            it, Backspace deletes. A note too long for the bar is tied over the
            bar line.
          </p>
        </div>
      </div>

      <details className="rounded-xl border border-line p-4">
        <summary className="cursor-pointer text-sm font-medium">
          Edit as text
        </summary>
        <p className="mt-2 text-sm text-muted">
          The same notes in this site’s text notation: pitch and octave, then a
          length (w, h, q, e, s), for example <code>F#4:e</code> or{" "}
          <code>r:h</code>. Repeats are <code>|:</code> and <code>:|</code>.
        </p>
        <textarea
          aria-label="Notes as text"
          className="mt-2 h-32 w-full rounded-lg border border-line bg-white p-3 font-mono text-sm"
          spellCheck={false}
          value={piece.notes}
          onChange={(event) => setPiece({ ...piece, notes: event.target.value })}
        />
      </details>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-20 text-sm font-medium text-muted">{label}</span>
      {children}
    </div>
  );
}

const STEP_HEIGHT = 7;
const PICKER_WIDTH = 190;
const PICKER_HEIGHT = (STEP_COUNT + 3) * STEP_HEIGHT;
const stepY = (step: number) => PICKER_HEIGHT - (step + 2) * STEP_HEIGHT;
/** Steps of the five staff lines: E4, G4, B4, D5, F5. */
const STAFF_LINES = [5, 7, 9, 11, 13];

/** A treble staff to click on: each line and space writes that note. */
function StaffPicker({
  hover,
  onHover,
  onPick,
  label,
}: {
  hover: number | null;
  onHover: (step: number | null) => void;
  onPick: (step: number) => void;
  label: (step: number) => string;
}) {
  const stepAt = (event: React.MouseEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const y = ((event.clientY - box.top) / box.height) * PICKER_HEIGHT;
    const step = Math.round((PICKER_HEIGHT - y) / STEP_HEIGHT - 2);
    return Math.max(0, Math.min(STEP_COUNT - 1, step));
  };
  // Ledger lines needed to reach a note outside the staff.
  const ledgers: number[] = [];
  if (hover !== null) {
    for (let step = 3; step >= hover; step -= 2) ledgers.push(step);
    for (let step = 15; step <= hover; step += 2) ledgers.push(step);
  }
  const noteX = 120;

  return (
    <div className="flex shrink-0 flex-col items-center gap-1">
      <svg
        role="img"
        aria-label="Staff: click a line or space to add that note"
        viewBox={`0 0 ${PICKER_WIDTH} ${PICKER_HEIGHT}`}
        width={PICKER_WIDTH}
        height={PICKER_HEIGHT}
        className="cursor-pointer touch-manipulation select-none rounded-lg bg-paper"
        onMouseMove={(event) => onHover(stepAt(event))}
        onMouseLeave={() => onHover(null)}
        onClick={(event) => onPick(stepAt(event))}
      >
        {STAFF_LINES.map((step) => (
          <line
            key={step}
            x1={12}
            x2={PICKER_WIDTH - 12}
            y1={stepY(step)}
            y2={stepY(step)}
            stroke="var(--ink)"
            strokeWidth={1}
          />
        ))}
        <text x={14} y={stepY(3)} fontSize={STEP_HEIGHT * 13} fill="var(--ink)">
          𝄞
        </text>
        {ledgers.map((step) => (
          <line
            key={step}
            x1={noteX - 16}
            x2={noteX + 16}
            y1={stepY(step)}
            y2={stepY(step)}
            stroke="var(--ink)"
            strokeWidth={1}
          />
        ))}
        {hover !== null && (
          <ellipse
            cx={noteX}
            cy={stepY(hover)}
            rx={STEP_HEIGHT * 1.25}
            ry={STEP_HEIGHT * 0.9}
            transform={`rotate(-20 ${noteX} ${stepY(hover)})`}
            fill="var(--accent)"
          />
        )}
      </svg>
      <p className="h-5 text-sm text-muted" aria-live="polite">
        {hover !== null ? label(hover) : "Click the staff"}
      </p>
    </div>
  );
}
