import type { Note, OpenSheetMusicDisplay } from "opensheetmusicdisplay";
import type { InstrumentName } from "./samples";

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

/** A note of another instrument's part, played along with yours. */
export type AccompanimentEvent = NoteEvent & {
  instrument: InstrumentName;
  /** Which part it belongs to: its index in `parts`. */
  part: number;
};

/** One instrument's part of the score. */
export type PartInfo = { name: string; instrument: InstrumentName };

export type ScoreData = {
  /** Position of every cursor step, in playing order (repeats unrolled). */
  steps: number[];
  /** The notes of your part: the instrument chosen as yours. */
  notes: NoteEvent[];
  /** The notes of every other instrument's part. */
  accompaniment: AccompanimentEvent[];
  /** Every part, yours first, then the others in score order. */
  parts: PartInfo[];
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

/**
 * Walks a rendered score once and collects the notes and cursor steps.
 * `yours` is the index of the instrument you play (the first by default).
 */
export function extractScore(osmd: OpenSheetMusicDisplay, yours = 0): ScoreData {
  const steps: number[] = [];
  const notes: NoteEvent[] = [];
  const accompaniment: AccompanimentEvent[] = [];
  let total = 0;
  const instruments = osmd.Sheet.Instruments;
  const solo = instruments[yours] ?? instruments[0];
  // Your part first, then the rest in score order.
  const order = [solo, ...instruments.filter((instrument) => instrument !== solo)];
  const parts: PartInfo[] = order.map((instrument) => ({
    name: instrument.Name,
    instrument: voiceFor(instrument.Name),
  }));

  osmd.cursor.reset();
  const iterator = osmd.cursor.Iterator;
  let first = true;
  while (!iterator.EndReached) {
    const pos = iterator.CurrentEnrolledTimestamp.RealValue;
    // The cursor only stops where a shown part has something, so with parts
    // hidden, a moment when only they play is not a step (but still sounds).
    if (first || iterator.CurrentVisibleVoiceEntries().length > 0) steps.push(pos);
    first = false;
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
        const event = { pos, dur, midi: note.halfTone + 12, source: note };
        const instrument = note.ParentStaff?.ParentInstrument;
        if (!instrument || instrument === solo) notes.push(event);
        else {
          const part = order.indexOf(instrument);
          accompaniment.push({ ...event, part, instrument: parts[part]?.instrument ?? "violin" });
        }
      }
    }
    iterator.moveToNext();
  }
  osmd.cursor.reset();
  notes.sort((a, b) => a.pos - b.pos);
  accompaniment.sort((a, b) => a.pos - b.pos);

  const sheet = osmd.Sheet;
  const opening = sheet.SourceMeasures[0];
  const signature = opening?.ActiveTimeSignature;
  const numerator = signature?.Numerator ?? 4;
  const denominator = signature?.Denominator ?? 4;
  const measureLen = numerator / denominator;
  // Compound meters (6/8, 9/8, 12/8) are counted in dotted quarters.
  const compound = denominator === 8 && numerator > 3 && numerator % 3 === 0;
  const beatLen = compound ? 3 / 8 : 1 / denominator;
  const firstLen = opening?.Duration.RealValue ?? measureLen;

  return {
    steps,
    notes,
    accompaniment,
    parts,
    total,
    measureLen,
    beatLen,
    beatsPerMeasure: Math.round(measureLen / beatLen),
    pickupLen: firstLen < measureLen - 1e-6 ? firstLen : 0,
    bpm: sheet.HasBPMInfo ? Math.round(sheet.DefaultStartTempoInBpm) : null,
  };
}

/** Which recordings to play a part with, going by its name. */
function voiceFor(name: string): InstrumentName {
  // The viola plays on the cello's recordings, which reach well into its range.
  return /cello|viola|bass|basso|fagott|bassoon|continuo/i.test(name) ? "cello" : "violin";
}
