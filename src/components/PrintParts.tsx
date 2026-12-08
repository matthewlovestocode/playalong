"use client";

import { useState } from "react";

/** Asks the Player on the page to print just some of the score's parts. */
export const PRINT_PARTS_EVENT = "player:print-parts";
export type PrintPartsDetail = {
  /** Indexes of the parts to print, in score order; null prints them all. */
  parts: number[] | null;
};

/**
 * For a piece with several parts: tick the ones to print, e.g. one for each
 * player, the two violins together, or all of them as the full score.
 */
export default function PrintParts({ parts }: { parts: string[] }) {
  const [ticked, setTicked] = useState(() => parts.map(() => true));
  const chosen = parts.flatMap((_, index) => (ticked[index] ? [index] : []));
  const all = chosen.length === parts.length;

  const label =
    chosen.length === 0
      ? "Print"
      : all
        ? "Print full score"
        : chosen.length === 1
          ? `Print ${parts[chosen[0]]} part`
          : `Print ${chosen.length} parts`;

  const print = () =>
    window.dispatchEvent(
      new CustomEvent<PrintPartsDetail>(PRINT_PARTS_EVENT, {
        detail: { parts: all ? null : chosen },
      }),
    );

  return (
    <fieldset className="flex flex-col gap-3 rounded-xl bg-paper p-3 sm:flex-row sm:items-center sm:justify-between">
      <legend className="sr-only">Parts to print</legend>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <span aria-hidden="true" className="text-sm font-semibold whitespace-nowrap">
          Print parts
        </span>
        <ul className="flex flex-wrap gap-1.5">
          {parts.map((name, index) => (
            <li key={name}>
              <label
                className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                  ticked[index]
                    ? "border-ink bg-white"
                    : "border-line bg-transparent text-muted hover:border-ink/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={ticked[index]}
                  onChange={(event) =>
                    setTicked((current) =>
                      current.map((on, i) => (i === index ? event.target.checked : on)),
                    )
                  }
                  className="size-3.5 accent-accent"
                />
                {name}
              </label>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={print}
        disabled={chosen.length === 0}
        className="shrink-0 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition hover:bg-ink/85 disabled:opacity-40"
      >
        {label}
      </button>
    </fieldset>
  );
}
