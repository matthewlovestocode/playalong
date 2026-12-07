/**
 * A violin voice made from recordings of a real solo violin: sustained,
 * bowed notes with vibrato from the VSCO 2 Community Edition library by
 * Versilian Studios (CC0). See SOURCES.md.
 *
 * There is a recording every three or four semitones from G3 to C7. Each
 * note plays the nearest one, pitched up or down by at most two
 * semitones, which keeps it sounding natural.
 */

const RECORDINGS = [
  // Name, MIDI note, and how far the player was from true pitch on
  // average, in cents (measured from the recordings).
  ["G3", 55, -2],
  ["A3", 57, -2],
  ["C4", 60, 5],
  ["E4", 64, 0],
  ["G4", 67, 3],
  ["A4", 69, 10],
  ["C5", 72, 7],
  ["E5", 76, 13],
  ["G5", 79, 4],
  ["A5", 81, 2],
  ["C6", 84, -10],
  ["E6", 88, 12],
  ["G6", 91, 11],
  ["A6", 93, 11],
  ["C7", 96, 3],
] as const;

export type Sample = {
  midi: number;
  cents: number;
  buffer: AudioBuffer;
  /** Where the sound begins (after the MP3 encoder's padding), in seconds. */
  start: number;
};

/** The recordings fade out over their last 0.4 s; stop before that. */
const FADE_TAIL = 0.45;
/** Where to pick up a recording again to hold a note longer than it. */
const SUSTAIN_FROM = 1.5;
/** Overlap between those pieces, so the join can't be heard. */
const CROSSFADE = 0.3;
const ATTACK = 0.015;
const RELEASE = 0.12;
/** Recordings are normalised to about −20 dBFS; this matches the click. */
const LEVEL = 1.1;

let loading: Promise<Sample[]> | null = null;

/**
 * Loads and decodes the recordings, once per page. Resolves to an empty
 * list if they can't be loaded, so playback can fall back to the synth.
 */
export function loadViolin(): Promise<Sample[]> {
  loading ??= (async () => {
    // Decoding needs an audio context but not one that plays: an offline
    // one avoids the browser's rules about starting audio.
    const decoder = new OfflineAudioContext(1, 1, 44100);
    const samples = await Promise.all(
      RECORDINGS.map(async ([name, midi, cents]) => {
        const response = await fetch(`/samples/violin/${name}.mp3`);
        if (!response.ok) throw new Error(`Couldn't load ${name}`);
        const buffer = await decoder.decodeAudioData(await response.arrayBuffer());
        return { midi, cents, buffer, start: soundStart(buffer) };
      }),
    );
    return samples;
  })().catch((cause) => {
    console.warn("Violin samples unavailable, using the synth voice.", cause);
    return [];
  });
  return loading;
}

/** The first moment the recording is audible, skipping encoder padding. */
function soundStart(buffer: AudioBuffer) {
  const data = buffer.getChannelData(0);
  let peak = 0;
  for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i]));
  const threshold = peak * 0.02;
  for (let i = 0; i < data.length; i++) {
    if (Math.abs(data[i]) > threshold) return i / buffer.sampleRate;
  }
  return 0;
}

/**
 * Plays `midi` for `seconds` from audio-clock `time` into `destination`.
 * Notes longer than the recording are held by joining further pieces of
 * its steady middle, crossfaded.
 */
export function playViolin(
  samples: Sample[],
  ctx: BaseAudioContext,
  destination: AudioNode,
  midi: number,
  time: number,
  seconds: number,
) {
  let sample = samples[0];
  for (const s of samples) {
    if (Math.abs(s.midi - midi) < Math.abs(sample.midi - midi)) sample = s;
  }
  const rate = 2 ** (((midi - sample.midi) * 100 - sample.cents) / 1200);
  const end = time + seconds;

  // How long the recording lasts at this rate, from the start and from
  // the point used to hold a note on.
  const usable = sample.buffer.duration - FADE_TAIL;
  const firstLength = (usable - sample.start) / rate;
  const holdLength = (usable - sample.start - SUSTAIN_FROM) / rate;

  const note = ctx.createGain();
  note.gain.setValueAtTime(0, time);
  note.gain.linearRampToValueAtTime(LEVEL, time + ATTACK);
  note.gain.setValueAtTime(LEVEL, end);
  note.gain.linearRampToValueAtTime(0, end + RELEASE);
  note.connect(destination);

  let at = time;
  let offset = sample.start;
  let length = firstLength;
  let first = true;
  while (at < end + RELEASE) {
    const source = ctx.createBufferSource();
    source.buffer = sample.buffer;
    source.playbackRate.value = rate;
    const piece = ctx.createGain();
    source.connect(piece).connect(note);

    // Fade in (except the first piece, which has the bow's attack) and
    // out across the overlaps with the neighbouring pieces.
    const stop = Math.min(at + length, end + RELEASE + 0.02);
    if (!first) {
      piece.gain.setValueAtTime(0, at);
      piece.gain.linearRampToValueAtTime(1, at + CROSSFADE);
    }
    if (stop < end + RELEASE) {
      piece.gain.setValueAtTime(1, stop - CROSSFADE);
      piece.gain.linearRampToValueAtTime(0, stop);
    }
    source.start(at, offset);
    source.stop(stop);

    if (stop >= end + RELEASE) break;
    at = stop - CROSSFADE;
    offset = sample.start + SUSTAIN_FROM;
    length = holdLength;
    first = false;
  }
}
