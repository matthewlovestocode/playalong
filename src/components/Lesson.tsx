import Link from "next/link";
import type { ReactNode } from "react";
import { lessons, type LessonSlug } from "@/lib/lessons";

/** Page frame shared by the lessons: heading, text column, previous and next. */
export function Lesson({
  slug,
  intro,
  children,
}: {
  slug: LessonSlug;
  intro: string;
  children: ReactNode;
}) {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  const lesson = lessons[index];
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    <article className="lesson mx-auto flex max-w-3xl flex-col gap-4">
      <div>
        <Link href="/learn" className="text-sm text-muted hover:text-ink">
          ← All lessons
        </Link>
        <p className="mt-2 text-sm text-muted">
          Lesson {index + 1} of {lessons.length}
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight">
          {lesson.title}
        </h1>
        <p className="mt-2 text-lg text-muted">{intro}</p>
      </div>

      {children}

      <nav
        aria-label="Lessons"
        className="mt-6 flex flex-wrap justify-between gap-3 border-t border-line pt-5"
      >
        {previous ? (
          <Link
            href={`/learn/${previous.slug}`}
            className="rounded-full border border-line px-4 py-2 text-sm font-medium hover:bg-white"
          >
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/learn/${next.slug}`}
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper"
          >
            Next: {next.title} →
          </Link>
        ) : (
          <Link
            href="/#first-tunes"
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper"
          >
            Play your first tune →
          </Link>
        )}
      </nav>
    </article>
  );
}

const LETTERS = "CDEFGAB";
/** Half the distance between two staff lines, in SVG units. */
const HALF = 6;
/** Diatonic position of the bottom and top lines of the treble staff. */
const BOTTOM_LINE = 4 * 7 + 2; // E4
const TOP_LINE = BOTTOM_LINE + 8; // F5
const SPACING = 46;
const FIRST_NOTE = 92;

type DiagramNote = {
  /** Pitch such as "E4" or "F#5". */
  pitch: string;
  /** Text under the note; defaults to the letter name. */
  label?: string;
  /** Draw in the accent colour. */
  accent?: boolean;
};

function parse(pitch: string) {
  const match = /^([A-G])(#|b)?(\d)$/.exec(pitch);
  if (!match) throw new Error(`Bad pitch in a staff diagram: ${pitch}`);
  return {
    step: Number(match[3]) * 7 + LETTERS.indexOf(match[1]),
    sign: match[2] === "#" ? "♯" : match[2] === "b" ? "♭" : "",
    name: match[1] + (match[2] === "#" ? "♯" : match[2] === "b" ? "♭" : ""),
  };
}

/** A treble staff with labelled noteheads, drawn as a static picture. */
export function StaffDiagram({
  notes,
  caption,
}: {
  notes: DiagramNote[];
  caption: string;
}) {
  const parsed = notes.map((note) => ({ ...note, ...parse(note.pitch) }));
  const steps = parsed.map((note) => note.step);
  const top = Math.max(TOP_LINE, ...steps) + 3;
  const bottom = Math.min(BOTTOM_LINE, ...steps) - 3;
  const y = (step: number) => (top - step) * HALF + 6;
  const width = FIRST_NOTE + parsed.length * SPACING;
  const labelY = y(bottom) + 16;
  const height = labelY + 10;
  const description = `${caption}: ${parsed
    .map((note) => note.label ?? note.name)
    .join(", ")}`;

  return (
    <figure className="rounded-xl border border-line bg-white p-3 shadow-sm">
      <div className="overflow-x-auto">
        <svg
          role="img"
          aria-label={description}
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          height={height}
          className="max-w-none"
        >
          {[0, 2, 4, 6, 8].map((offset) => (
            <line
              key={offset}
              x1={8}
              x2={width - 8}
              y1={y(BOTTOM_LINE + offset)}
              y2={y(BOTTOM_LINE + offset)}
              stroke="var(--ink)"
              strokeWidth={1}
            />
          ))}
          <text
            x={12}
            y={y(BOTTOM_LINE - 2)}
            fontSize={HALF * 13}
            fill="var(--ink)"
          >
            𝄞
          </text>
          {parsed.map((note, index) => {
            const x = FIRST_NOTE + index * SPACING;
            const colour = note.accent ? "var(--accent)" : "var(--ink)";
            const ledgers: number[] = [];
            for (let s = BOTTOM_LINE - 2; s >= note.step; s -= 2) ledgers.push(s);
            for (let s = TOP_LINE + 2; s <= note.step; s += 2) ledgers.push(s);
            return (
              <g key={index}>
                {ledgers.map((s) => (
                  <line
                    key={s}
                    x1={x - 13}
                    x2={x + 13}
                    y1={y(s)}
                    y2={y(s)}
                    stroke="var(--ink)"
                    strokeWidth={1}
                  />
                ))}
                {note.sign && (
                  <text
                    x={x - 22}
                    y={y(note.step) + 6}
                    fontSize={18}
                    fill={colour}
                  >
                    {note.sign}
                  </text>
                )}
                <ellipse
                  cx={x}
                  cy={y(note.step)}
                  rx={7.5}
                  ry={5.3}
                  transform={`rotate(-20 ${x} ${y(note.step)})`}
                  fill={colour}
                />
                <text
                  x={x}
                  y={labelY}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={600}
                  fill={colour}
                >
                  {note.label ?? note.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-1 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
