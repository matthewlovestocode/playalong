import type { Note, OpenSheetMusicDisplay } from "opensheetmusicdisplay";

/**
 * Everything the playback engine needs to know about a score.
 * All positions and lengths are measured in whole notes (a quarter = 0.25).
 */
export type NoteEvent = {
  pos: number;
  dur: number;
  midi: number;
  /** The note in the score, for marking it after it is played. */
  source?: Note;
};

export type ScoreData = {
  /** Position of every cursor step, in playing order (repeats unrolled). */
  steps: number[];
  notes: NoteEvent[];
  /** Total length of the piece. */
  total: number;
  measureLen: number;
  /** Length of one metronome beat. */
  beatLen: number;
  beatsPerMeasure: number;
  /** Length of the pickup measure, or 0 if the piece starts on a downbeat. */
  pickupLen: number;
  /** Tempo written in the score (quarter notes per minute), if any. */
  bpm: number | null;
};

/** Walks a rendered score once and collects the notes and cursor steps. */
export function extractScore(osmd: OpenSheetMusicDisplay): ScoreData {
  const steps: number[] = [];
  const notes: NoteEvent[] = [];
  let total = 0;

  osmd.cursor.reset();
  const iterator = osmd.cursor.Iterator;
  while (!iterator.EndReached) {
    const pos = iterator.CurrentEnrolledTimestamp.RealValue;
    steps.push(pos);
    for (const entry of iterator.CurrentVoiceEntries) {
      if (entry.IsGrace) continue;
      for (const note of entry.Notes) {
        let dur = note.Length.RealValue;
        total = Math.max(total, pos + dur);
        if (note.isRest() || note.IsCueNote) continue;
        const tie = note.NoteTie;
        if (tie) {
          // Only the first note of a tie sounds, for the tie's whole length.
          if (tie.StartNote !== note) continue;
          dur = tie.Duration.RealValue;
        }
        // OSMD's halfTone is 12 below the MIDI note number.
        notes.push({ pos, dur, midi: note.halfTone + 12, source: note });
      }
    }
    iterator.moveToNext();
  }
  osmd.cursor.reset();
  notes.sort((a, b) => a.pos - b.pos);

  const sheet = osmd.Sheet;
  const first = sheet.SourceMeasures[0];
  const signature = first?.ActiveTimeSignature;
  const numerator = signature?.Numerator ?? 4;
  const denominator = signature?.Denominator ?? 4;
  const measureLen = numerator / denominator;
  // Compound meters (6/8, 9/8, 12/8) are counted in dotted quarters.
  const compound = denominator === 8 && numerator > 3 && numerator % 3 === 0;
  const beatLen = compound ? 3 / 8 : 1 / denominator;
  const firstLen = first?.Duration.RealValue ?? measureLen;

  return {
    steps,
    notes,
    total,
    measureLen,
    beatLen,
    beatsPerMeasure: Math.round(measureLen / beatLen),
    pickupLen: firstLen < measureLen - 1e-6 ? firstLen : 0,
    bpm: sheet.HasBPMInfo ? Math.round(sheet.DefaultStartTempoInBpm) : null,
  };
}
