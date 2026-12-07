/**
 * Pitch detection for a single note (one string, one voice), using the
 * McLeod Pitch Method: a normalised autocorrelation whose first strong peak
 * gives the period of the waveform. It copes well with bowed and sung notes,
 * whose overtones often fool a plain FFT peak search.
 *
 * McLeod & Wyvill, "A Smarter Way to Find Pitch" (ICMC 2005).
 */

export type PitchReading = {
  /** Fundamental frequency in Hz. */
  frequency: number;
  /** How periodic the signal is, 0–1. Clean notes score above 0.9. */
  clarity: number;
};

/** Peaks within this fraction of the highest one count as the pitch. */
const PEAK_THRESHOLD = 0.9;

/**
 * Finds the pitch of `samples`, or returns null when there is no clear note
 * between `minFrequency` and `maxFrequency`.
 */
export function detectPitch(
  samples: Float32Array,
  sampleRate: number,
  minFrequency = 60,
  maxFrequency = 3000,
): PitchReading | null {
  const size = samples.length;
  const maxLag = Math.min(size - 1, Math.floor(sampleRate / minFrequency));
  const minLag = Math.max(2, Math.floor(sampleRate / maxFrequency));

  // Normalised square difference function: 1 at a perfect repeat, -1 at a
  // perfect inversion. The denominator shrinks as the lag grows, so it is
  // updated in place rather than summed again for every lag.
  const nsdf = new Float32Array(maxLag + 1);
  let energy = 0;
  for (let i = 0; i < size; i++) energy += samples[i] * samples[i];
  let denominator = 2 * energy;
  for (let lag = 0; lag <= maxLag; lag++) {
    if (lag > 0) {
      const a = samples[lag - 1];
      const b = samples[size - lag];
      denominator -= a * a + b * b;
    }
    let acf = 0;
    for (let i = 0; i < size - lag; i++) acf += samples[i] * samples[i + lag];
    nsdf[lag] = denominator > 0 ? (2 * acf) / denominator : 0;
  }

  // Take the highest point of each positive lobe after the curve first goes
  // negative. These are the candidate periods.
  const peaks: number[] = [];
  let lag = 1;
  while (lag < maxLag && nsdf[lag] > 0) lag++;
  while (lag < maxLag) {
    while (lag < maxLag && nsdf[lag] <= 0) lag++;
    let best = -1;
    while (lag < maxLag && nsdf[lag] > 0) {
      if (best < 0 || nsdf[lag] > nsdf[best]) best = lag;
      lag++;
    }
    if (best >= minLag) peaks.push(best);
  }
  if (peaks.length === 0) return null;

  // The first peak that is nearly as high as the highest one is the
  // fundamental; later ones are multiples of it.
  const highest = Math.max(...peaks.map((p) => nsdf[p]));
  const chosen = peaks.find((p) => nsdf[p] >= PEAK_THRESHOLD * highest)!;

  // Fit a parabola through the peak and its neighbours for a sub-sample lag.
  const left = nsdf[chosen - 1];
  const middle = nsdf[chosen];
  const right = nsdf[chosen + 1] ?? middle;
  const curve = left - 2 * middle + right;
  const shift = curve === 0 ? 0 : (0.5 * (left - right)) / curve;
  const period = chosen + shift;
  const clarity = Math.min(1, middle - 0.25 * (left - right) * shift);

  const frequency = sampleRate / period;
  if (frequency < minFrequency || frequency > maxFrequency) return null;
  return { frequency, clarity };
}

/** Root-mean-square level of the samples, roughly 0–1. */
export function loudness(samples: Float32Array): number {
  let sum = 0;
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i];
  return Math.sqrt(sum / samples.length);
}

const NOTE_NAMES = [
  "C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B",
] as const;

export type NearestNote = {
  /** MIDI note number: 69 is the A above middle C. */
  midi: number;
  name: string;
  octave: number;
  /** How far the frequency is from the note, in cents (−50 to +50). */
  cents: number;
};

/** The equal-tempered note closest to `frequency`, tuned to `a4`. */
export function nearestNote(frequency: number, a4 = 440): NearestNote {
  const exact = 69 + 12 * Math.log2(frequency / a4);
  const midi = Math.round(exact);
  return {
    midi,
    name: NOTE_NAMES[((midi % 12) + 12) % 12],
    octave: Math.floor(midi / 12) - 1,
    cents: (exact - midi) * 100,
  };
}

/** Frequency of a MIDI note, tuned to `a4`. */
export function midiFrequency(midi: number, a4 = 440): number {
  return a4 * 2 ** ((midi - 69) / 12);
}
