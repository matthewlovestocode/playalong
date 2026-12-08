import type { Note, OpenSheetMusicDisplay } from "opensheetmusicdisplay";

/**
 * Colour of the notes being played. Blue, to stand apart from the green,
 * orange and red marks "Check me" leaves on notes already played.
 */
export const PLAYING_COLOR = "#2563eb";
/** Colour notes are engraved in. */
export const NOTE_COLOR = "#000000";

/**
 * The cursor is kept, so the page can scroll to follow it, but drawn fully
 * transparent: the notes it is on are coloured instead.
 */
export const hiddenCursor = {
  type: 0,
  color: PLAYING_COLOR,
  alpha: 0,
} as const;

type Colorable = {
  sourceNote?: Note;
  setColor?: (color: string) => void;
  getSVGGElement?: () => SVGGElement;
};

/** Colours one note of the score, without engraving it again. */
export function colorNote(
  osmd: OpenSheetMusicDisplay,
  note: Note,
  color: string,
) {
  const graphical = osmd.EngravingRules.GNote(note) as unknown as
    | Colorable
    | undefined;
  graphical?.setColor?.(color);
}

/** The SVG group a note of the score is drawn in, if it has been drawn. */
export function noteElement(
  osmd: OpenSheetMusicDisplay,
  note: Note,
): SVGGElement | null {
  const graphical = osmd.EngravingRules.GNote(note) as unknown as
    | Colorable
    | undefined;
  return graphical?.getSVGGElement?.() ?? null;
}

/**
 * Colours the notes under the cursor, and puts the ones it has left back to
 * their own colour: black, or what `baseColor` says (e.g. a practice mark).
 */
export class NoteHighlighter {
  private lit: Colorable[] = [];
  private osmd: OpenSheetMusicDisplay;
  baseColor: (note: Note) => string = () => NOTE_COLOR;

  constructor(osmd: OpenSheetMusicDisplay) {
    this.osmd = osmd;
  }

  /** Call after the cursor has moved. */
  update() {
    this.clear();
    // Notes of hidden parts have nothing drawn.
    const notes = (this.osmd.cursor.GNotesUnderCursor() as unknown as (Colorable | undefined)[])
      .filter((note): note is Colorable => Boolean(note));
    for (const note of notes) note.setColor?.(PLAYING_COLOR);
    this.lit = notes;
  }

  /** Colours the notes under the cursor again after the score is redrawn. */
  refresh() {
    this.lit = [];
    this.update();
  }

  clear() {
    for (const note of this.lit) {
      note.setColor?.(note.sourceNote ? this.baseColor(note.sourceNote) : NOTE_COLOR);
    }
    this.lit = [];
  }
}
