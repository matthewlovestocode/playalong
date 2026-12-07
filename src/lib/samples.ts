/**
 * Instrument voices made from recordings of real string players, from the
 * VSCO 2 Community Edition library by Versilian Studios (CC0). See
 * SOURCES.md.
 *
 * - Violin: a solo violin, sustained bowed notes with vibrato, recorded
 *   every three or four semitones from G3 to C7.
 * - Cello: a cello section, sustained with vibrato, every two or three
 *   semitones from C2 to F5.
 *
 * Each note plays the nearest recording, pitched up or down by at most two
 * semitones, which keeps it sounding natural.
 *
 * The cello section's bows take up to a second to swell to full sound, too
 * slow for an accompaniment, so its notes start from where each recording
 * is already speaking.
 */

export type InstrumentName = "violin" | "cello";

/** Instruments whose recordings start from where the note has swelled. */
const SKIP_SWELL: Record<InstrumentName, boolean> = { violin: false, cello: true };

// Name, MIDI note, and how far the players were from true pitch on
// average, in cents (measured from the recordings).
const RECORDINGS: Record<InstrumentName, readonly (readonly [string, number, number])[]> = {
  violin: [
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
  ],
  cello: [
    ["C2", 36, 0],
    ["E2", 40, -4],
    ["G2", 43, -1],
    ["B2", 47, 0],
    ["D3", 50, 0],
    ["F3", 53, 1],
    ["A3", 57, -1],
    ["C4", 60, 0],
    ["E4", 64, -1],
    ["G4", 67, 1],
    ["B4", 71, 0],
    ["D5", 74, 1],
    ["F5", 77, 1],
  ],
};

export type Sample = {
  midi: number;
  cents: number;
  buffer: AudioBuffer;
  /** Where to start playing (after the MP3 encoder's padding), in seconds. */
  start: number;
  /** Fade-in time: short to keep a bow's attack, longer when starting mid-note. */
  attack: number;
};

/** The recordings fade out over their last 0.4 s; stop before that. */
const FADE_TAIL = 0.45;
/** Where to pick up a recording again to hold a note longer than it. */
const SUSTAIN_FROM = 1.5;
/** Overlap between those pieces, so the join can't be heard. */
const CROSSFADE = 0.3;
const ATTACK = 0.015;
/** Fade-in when starting a recording part-way through its note. */
const MID_NOTE_ATTACK = 0.04;
const RELEASE = 0.12;
/** Recordings are normalised to about −20 dBFS; this matches the click. */
const LEVEL = 1.1;

const loading = new Map<InstrumentName, Promise<Sample[]>>();

/**
 * Loads and decodes an instrument's recordings, once per page. Resolves to
 * an empty list if they can't be loaded, so playback can fall back to the
 * synth.
 */
export function loadInstrument(instrument: InstrumentName): Promise<Sample[]> {
  let promise = loading.get(instrument);
  if (promise) return promise;
  promise = (async () => {
    // Decoding needs an audio context but not one that plays: an offline
    // one avoids the browser's rules about starting audio.
    const decoder = new OfflineAudioContext(1, 1, 44100);
    const samples = await Promise.all(
      RECORDINGS[instrument].map(async ([name, midi, cents]) => {
        const response = await fetch(`/samples/${instrument}/${name}.mp3`);
        if (!response.ok) throw new Error(`Couldn't load ${name}`);
        const buffer = await decoder.decodeAudioData(await response.arrayBuffer());
        const swell = SKIP_SWELL[instrument];
        return {
          midi,
          cents,
          buffer,
          start: swell ? fullSound(buffer) : soundStart(buffer),
          attack: swell ? MID_NOTE_ATTACK : ATTACK,
        };
      }),
    );
    return samples;
  })().catch((cause) => {
    console.warn(`${instrument} samples unavailable, using the synth voice.`, cause);
    return [];
  });
  loading.set(instrument, promise);
  return promise;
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
 * The first moment the recording reaches half its steady loudness (the
 * typical level from one to five seconds in), measured in 50 ms blocks.
 */
function fullSound(buffer: AudioBuffer) {
  const data = buffer.getChannelData(0);
  const block = Math.round(buffer.sampleRate * 0.05);
  const levels: number[] = [];
  for (let i = 0; i + block <= data.length; i += block) {
    let sum = 0;
    for (let j = i; j < i + block; j++) sum += data[j] * data[j];
    levels.push(Math.sqrt(sum / block));
  }
  const steady = levels.slice(20, 100).sort((a, b) => a - b);
  const typical = steady[steady.length >> 1] ?? 0;
  const index = levels.findIndex((level) => level >= typical / 2);
  return Math.max(0, index) * 0.05;
}

/**
 * Plays `midi` for `seconds` from audio-clock `time` into `destination`.
 * Notes longer than the recording are held by joining further pieces of
 * its steady middle, crossfaded.
 */
export function playSample(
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
  note.gain.linearRampToValueAtTime(LEVEL, time + sample.attack);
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
