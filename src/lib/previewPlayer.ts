import { defaultVolume, PlaybackEngine } from "./engine";
import type { Preview } from "./preview";
import type { ScoreData } from "./score";

/**
 * Plays the start of a tune from the library, with its accompaniment, one
 * tune at a time. Components follow it with useSyncExternalStore.
 */
export type PreviewState = {
  slug: string | null;
  status: "idle" | "loading" | "playing";
};

/** How much of a piece a preview plays. */
const PREVIEW_SECONDS = 30;

let engine: PlaybackEngine | null = null;
let state: PreviewState = { slug: null, status: "idle" };
let request = 0;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

export function subscribePreview(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function previewState() {
  return state;
}

export const idlePreview: PreviewState = { slug: null, status: "idle" };

function setState(next: PreviewState) {
  state = next;
  for (const listener of listeners) listener();
}

export function stopPreview() {
  request++;
  clearTimeout(timer);
  engine?.stop();
  if (state.status !== "idle") setState(idlePreview);
}

/** Starts a tune's preview, or stops it if it is the one playing. */
export async function togglePreview(slug: string) {
  if (state.slug === slug && state.status !== "idle") {
    stopPreview();
    return;
  }
  stopPreview();
  const id = ++request;
  setState({ slug, status: "loading" });
  engine ??= new PlaybackEngine();
  const player = engine;
  // Inside the click, so the browser lets the sound start.
  void player.context.resume();
  try {
    const response = await fetch(`/previews/${slug}.json`);
    if (!response.ok) throw new Error(`No preview for ${slug}`);
    const preview = (await response.json()) as Preview;
    if (id !== request) return;
    player.onPlayingChange = (playing) => {
      // The piece ended before the preview's time was up.
      if (!playing && id === request && state.status === "playing") stopPreview();
    };
    player.setScore(toScore(preview));
    player.setBpm(preview.bpm);
    player.setOptions({
      metronome: false,
      countIn: false,
      loop: false,
      melody: true,
      volumes: preview.parts.map((_, part) => defaultVolume(part)),
    });
    // Waits for the recordings the first time.
    await player.play();
    if (id !== request) {
      player.stop();
      return;
    }
    setState({ slug, status: "playing" });
    timer = setTimeout(() => {
      if (id === request) stopPreview();
    }, PREVIEW_SECONDS * 1000);
  } catch (cause) {
    console.error(cause);
    if (id === request) setState(idlePreview);
  }
}

function toScore(preview: Preview): ScoreData {
  const [yours, ...others] = preview.parts;
  const notes = yours.notes.map(([pos, dur, midi]) => ({ pos, dur, midi }));
  const accompaniment = others.flatMap((part, index) =>
    part.notes.map(([pos, dur, midi]) => ({
      pos,
      dur,
      midi,
      instrument: part.instrument,
      part: index + 1,
    })),
  );
  const steps = [...new Set([...notes, ...accompaniment].map((note) => note.pos))].sort(
    (a, b) => a - b,
  );
  return {
    steps: steps.length ? steps : [0],
    notes,
    accompaniment,
    parts: preview.parts.map((part) => ({ name: part.name, instrument: part.instrument })),
    total: preview.length,
    // Only the metronome uses these, and it is off.
    measureLen: 1,
    beatLen: 0.25,
    beatsPerMeasure: 4,
    pickupLen: 0,
    bpm: preview.bpm,
  };
}
