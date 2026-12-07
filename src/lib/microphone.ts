import { detectPitch, loudness, type PitchReading } from "./pitch";

/** Samples analysed per reading: about 43 ms at 48 kHz. */
export const WINDOW = 2048;
/**
 * Quieter than this (RMS, about −54 dBFS) counts as silence. Without the
 * browser's automatic gain, a laptop microphone hears an instrument across
 * the room at little more than 0.01, so this has to be low; the clarity
 * check keeps room noise out.
 */
export const SILENCE = 0.002;
/** Readings less periodic than this are bow noise or room sound. */
export const MIN_CLARITY = 0.8;

export type Microphone = {
  /**
   * How long after a sound reaches the microphone a reading reflects it, in
   * seconds: the input delay plus half the analysis window, since a new
   * note shows once it fills about half the window.
   */
  latency: number;
  /** Reads the latest window of sound: its level, and its pitch if clear. */
  read(): { rms: number; pitch: PitchReading | null };
  close(): void;
};

/**
 * Opens the microphone on `ctx`. Create and resume the context during a
 * click before calling this: made later, after the permission prompt,
 * browsers may start it suspended, and a suspended context hears nothing.
 * Throws if the browser can't record or the user says no.
 */
export async function openMicrophone(ctx: AudioContext): Promise<Microphone> {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error("unsupported");
  }
  // Voice-call processing (echo and noise cancellation, automatic gain)
  // smears musical notes, so ask for the raw signal.
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: false,
      noiseSuppression: false,
      autoGainControl: false,
    },
  });
  if (ctx.state === "suspended") await ctx.resume();

  const analyser = ctx.createAnalyser();
  analyser.fftSize = WINDOW;
  // Kept in this closure so the browser can't garbage-collect it, which
  // would silence it.
  const source = ctx.createMediaStreamSource(stream);
  source.connect(analyser);
  // Some browsers only process nodes that lead to the speakers, so route
  // the analyser there through a muted gain.
  const mute = ctx.createGain();
  mute.gain.value = 0;
  analyser.connect(mute).connect(ctx.destination);
  const samples = new Float32Array(WINDOW);
  // Browsers that report the input delay put it in the track settings;
  // 10 ms is typical of a built-in microphone.
  const settings = stream.getAudioTracks()[0]?.getSettings() as
    | (MediaTrackSettings & { latency?: number })
    | undefined;
  const inputLatency = settings?.latency ?? 0.01;

  return {
    latency: inputLatency + WINDOW / 2 / ctx.sampleRate,
    read() {
      if (ctx.state === "suspended") void ctx.resume();
      analyser.getFloatTimeDomainData(samples);
      const rms = loudness(samples);
      const pitch = rms > SILENCE ? detectPitch(samples, ctx.sampleRate) : null;
      return {
        rms,
        pitch: pitch && pitch.clarity >= MIN_CLARITY ? pitch : null,
      };
    },
    close() {
      source.disconnect();
      analyser.disconnect();
      mute.disconnect();
      stream.getTracks().forEach((track) => track.stop());
    },
  };
}
