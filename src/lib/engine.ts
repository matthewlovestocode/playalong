import { loadInstrument, playSample, type InstrumentName, type Sample } from "./samples";
import type { ScoreData } from "./score";

const EPS = 1e-6;
/** How far ahead of the audio clock notes are scheduled, in seconds. */
const LOOKAHEAD = 0.2;
const TICK_MS = 40;
/** Wait at most this long for the recordings before using the synth. */
const SAMPLE_WAIT_MS = 5000;

export type EngineOptions = {
  metronome: boolean;
  countIn: boolean;
  loop: boolean;
  /** Play your part (part 0); off mutes it whatever its volume. */
  melody: boolean;
  /**
   * Volume of each part, from 0 to 1, yours first; an accompanying part
   * set to 0 is silent. Parts not listed play at their default volume.
   */
  volumes: number[];
  /** Volume of the metronome and count-in clicks, from 0 to 1. */
  clickVolume: number;
};

/** A note to play: of your part (the melody) or of an accompanying one. */
type Event = {
  pos: number;
  dur: number;
  midi: number;
  instrument: InstrumentName;
  /** Which part: 0 for yours, then each accompanying part. */
  part: number;
};

/** Default volume of each part: the accompaniment sits a little below yours. */
export function defaultVolume(part: number) {
  return part === 0 ? 1 : 0.7;
}

/**
 * Plays a score with the Web Audio API and reports which cursor step is
 * sounding. Positions are in whole notes; `bpm` is quarter notes per minute.
 *
 * Notes are scheduled a fraction of a second ahead on the audio clock, so
 * timing stays steady even when the page is busy rendering.
 */
export class PlaybackEngine {
  onStep: (index: number) => void = () => {};
  onPlayingChange: (playing: boolean) => void = () => {};

  private ctx: AudioContext | null = null;
  private bus: GainNode | null = null;
  /** One per part, yours first. */
  private partGains: GainNode[] = [];
  private clickGain: GainNode | null = null;
  private score: ScoreData | null = null;
  /** Every note to play, melody and accompaniment, in order. */
  private events: Event[] = [];
  private options: EngineOptions = {
    metronome: false,
    countIn: true,
    loop: false,
    melody: true,
    volumes: [],
    clickVolume: 1,
  };
  private bpm = 90;
  private playing = false;
  /** Recordings of each instrument; missing until loaded (or if they can't be). */
  private voices = new Map<InstrumentName, Sample[]>();

  /** Step the cursor rests on while paused, and where play() starts from. */
  private step = 0;
  private startPos = 0;
  private anchorTime = 0;
  private anchorPos = 0;
  private nextNote = 0;
  private nextClick = 0;
  /** Added to note positions on each pass when looping. */
  private loopBase = 0;
  private countInEnd = 0;
  private timer: ReturnType<typeof setInterval> | null = null;
  private raf = 0;

  setScore(score: ScoreData) {
    this.stop();
    this.score = score;
    this.events = [
      ...score.notes.map((n) => ({
        ...n,
        instrument: score.parts[0]?.instrument ?? ("violin" as const),
        part: 0,
      })),
      ...score.accompaniment,
    ].sort((a, b) => a.pos - b.pos);
    // Start fetching the recordings now, so Play is instant.
    for (const instrument of this.instruments()) {
      void loadInstrument(instrument).then((samples) => this.voices.set(instrument, samples));
    }
  }

  /** The instruments the score needs. */
  private instruments() {
    return new Set(this.events.map((e) => e.instrument));
  }

  setOptions(options: Partial<EngineOptions>) {
    this.options = { ...this.options, ...options };
    const { ctx } = this;
    if (!ctx) return;
    this.partGains.forEach((node, part) =>
      node.gain.setTargetAtTime(this.volumeOf(part), ctx.currentTime, 0.02),
    );
    this.clickGain?.gain.setTargetAtTime(this.options.clickVolume, ctx.currentTime, 0.02);
  }

  /** How loud a part plays now, from the options. */
  private volumeOf(part: number) {
    if (part === 0 && !this.options.melody) return 0;
    return this.options.volumes[part] ?? defaultVolume(part);
  }

  setBpm(bpm: number) {
    if (this.playing && this.ctx) {
      // Re-anchor so the position stays continuous across the tempo change.
      const now = this.ctx.currentTime;
      this.anchorPos = this.posAt(now);
      this.anchorTime = now;
    }
    this.bpm = bpm;
  }

  /** Current tempo, in quarter notes per minute. */
  get tempo() {
    return this.bpm;
  }

  get isPlaying() {
    return this.playing;
  }

  /**
   * The audio context playback runs on, created if needed. Call this from a
   * click handler the first time, so the browser lets it start.
   */
  get context(): AudioContext {
    this.ctx ??= new AudioContext();
    return this.ctx;
  }

  /**
   * Where in the score playback was at audio-clock `time`, in whole notes
   * (wrapped round when looping), or null when stopped or still counting in.
   */
  positionAt(time: number): number | null {
    const { score } = this;
    if (!this.playing || !score) return null;
    let pos = this.posAt(time);
    if (pos < this.startPos) return null;
    if (this.options.loop && score.total > 0) pos %= score.total;
    return pos;
  }

  async play() {
    const score = this.score;
    if (!score || this.playing || score.steps.length === 0) return;
    this.ctx ??= new AudioContext();
    const ctx = this.ctx;
    if (ctx.state !== "running") await ctx.resume();
    const missing = [...this.instruments()].filter((i) => !this.voices.get(i)?.length);
    if (missing.length > 0) {
      const timeout = new Promise<void>((resolve) => setTimeout(resolve, SAMPLE_WAIT_MS));
      const loaded = Promise.all(
        missing.map(async (i) => this.voices.set(i, await loadInstrument(i))),
      );
      await Promise.race([loaded, timeout]);
    }
    if (this.playing || this.score !== score) return;

    this.bus = ctx.createGain();
    this.bus.connect(ctx.destination);
    const partCount = Math.max(1, score.parts.length);
    this.partGains = Array.from({ length: partCount }, (_, part) => {
      const node = ctx.createGain();
      node.gain.value = this.volumeOf(part);
      node.connect(this.bus!);
      return node;
    });
    this.clickGain = ctx.createGain();
    this.clickGain.gain.value = this.options.clickVolume;
    this.clickGain.connect(this.bus);

    const from = score.steps[this.step] ?? 0;
    this.startPos = from;
    this.loopBase = 0;
    this.nextNote = this.events.findIndex((n) => n.pos >= from - EPS);
    if (this.nextNote < 0) this.nextNote = this.events.length;

    // A count-in is one full measure of clicks. If the piece starts with a
    // pickup, the pickup takes the place of the end of that measure.
    let lead = 0;
    if (this.options.countIn) {
      lead =
        from < score.pickupLen - EPS
          ? score.measureLen - score.pickupLen + from
          : score.measureLen;
    }
    this.countInEnd = from;
    this.anchorPos = from - lead;
    this.anchorTime = ctx.currentTime + 0.12;
    this.nextClick = Math.ceil(
      (this.anchorPos - score.pickupLen) / score.beatLen - EPS,
    );

    this.playing = true;
    this.onPlayingChange(true);
    this.timer = setInterval(() => this.tick(), TICK_MS);
    this.tick();
    const frame = () => {
      if (!this.playing) return;
      this.reportStep();
      this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
  }

  pause() {
    if (!this.playing) return;
    this.halt();
    this.onPlayingChange(false);
  }

  /** Stops and returns to the beginning. */
  stop() {
    this.halt();
    this.step = 0;
    this.onStep(0);
    this.onPlayingChange(false);
  }

  /** Jumps to a cursor step, continuing to play if already playing. */
  seek(index: number) {
    const wasPlaying = this.playing;
    this.halt();
    const last = (this.score?.steps.length ?? 1) - 1;
    this.step = Math.max(0, Math.min(index, last));
    this.onStep(this.step);
    if (wasPlaying) void this.play();
  }

  dispose() {
    this.halt();
    void this.ctx?.close();
    this.ctx = null;
  }

  private halt() {
    this.playing = false;
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    cancelAnimationFrame(this.raf);
    const { ctx, bus } = this;
    if (ctx && bus) {
      // Fade out quickly, which also silences anything already scheduled.
      bus.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
      setTimeout(() => bus.disconnect(), 150);
    }
    this.bus = null;
    this.partGains = [];
    this.clickGain = null;
  }

  private posAt(time: number) {
    return this.anchorPos + ((time - this.anchorTime) * this.bpm) / 240;
  }

  private timeAt(pos: number) {
    return this.anchorTime + ((pos - this.anchorPos) * 240) / this.bpm;
  }

  private tick() {
    const { score, ctx } = this;
    if (!score || !ctx || !this.playing) return;
    const now = ctx.currentTime;
    const horizon = this.posAt(now + LOOKAHEAD);
    const { loop } = this.options;

    const { events } = this;
    for (;;) {
      if (this.nextNote >= events.length) {
        if (!loop || events.length === 0) break;
        this.loopBase += score.total;
        this.nextNote = 0;
      }
      const note = events[this.nextNote];
      const pos = note.pos + this.loopBase;
      if (pos >= horizon) break;
      const seconds = (note.dur * 240) / this.bpm;
      this.playNote(note, Math.max(this.timeAt(pos), now), seconds);
      this.nextNote++;
    }

    for (;;) {
      const pos = score.pickupLen + this.nextClick * score.beatLen;
      if (pos >= horizon) break;
      if (!loop && pos >= score.total - EPS) break;
      if (this.options.metronome || pos < this.countInEnd - EPS) {
        const beat =
          ((this.nextClick % score.beatsPerMeasure) + score.beatsPerMeasure) %
          score.beatsPerMeasure;
        this.playClick(Math.max(this.timeAt(pos), now), beat === 0);
      }
      this.nextClick++;
    }

    if (!loop && this.posAt(now) >= score.total) this.stop();
  }

  private reportStep() {
    const { score, ctx } = this;
    if (!score || !ctx) return;
    let pos = this.posAt(ctx.currentTime);
    let index: number;
    if (pos < this.startPos) {
      index = this.step; // still counting in
    } else {
      if (this.options.loop && score.total > 0) pos %= score.total;
      // Last step that starts at or before the current position.
      let lo = 0;
      let hi = score.steps.length - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (score.steps[mid] <= pos + EPS) lo = mid;
        else hi = mid - 1;
      }
      index = lo;
    }
    if (index !== this.step) {
      this.step = index;
      this.onStep(index);
    }
  }

  private playNote(note: Event, time: number, seconds: number) {
    const { ctx } = this;
    const destination = this.partGains[note.part];
    if (!ctx || !destination) return;
    const samples = this.voices.get(note.instrument);
    if (samples?.length) {
      // Held almost to the next note; its release overlaps the next attack,
      // so notes join up as they do under one bow.
      playSample(samples, ctx, destination, note.midi, time, Math.max(0.08, seconds - 0.02));
      return;
    }
    this.playSynth(destination, note.midi, time, seconds);
  }

  /**
   * The fallback voice, used if the recordings can't be loaded: a filtered
   * sawtooth with vibrato.
   */
  private playSynth(destination: AudioNode, midi: number, time: number, seconds: number) {
    const { ctx } = this;
    if (!ctx) return;
    const frequency = 440 * 2 ** ((midi - 69) / 12);
    const end = time + Math.max(0.08, seconds * 0.94);

    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.value = frequency;

    const vibrato = ctx.createOscillator();
    vibrato.frequency.value = 5.5;
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(0, time);
    depth.gain.setValueAtTime(0, time + 0.18);
    depth.gain.linearRampToValueAtTime(frequency * 0.006, time + 0.45);
    vibrato.connect(depth).connect(osc.frequency);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = Math.min(6000, frequency * 5);
    filter.Q.value = 0.7;

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0, time);
    amp.gain.linearRampToValueAtTime(0.22, time + 0.04);
    amp.gain.setValueAtTime(0.22, end);
    amp.gain.linearRampToValueAtTime(0, end + 0.07);

    osc.connect(filter).connect(amp).connect(destination);
    osc.start(time);
    vibrato.start(time);
    osc.stop(end + 0.1);
    vibrato.stop(end + 0.1);
  }

  private playClick(time: number, accent: boolean) {
    const { ctx, clickGain } = this;
    if (!ctx || !clickGain) return;
    const osc = ctx.createOscillator();
    osc.type = "square";
    osc.frequency.value = accent ? 1760 : 1175;
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(accent ? 0.2 : 0.12, time);
    amp.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
    osc.connect(amp).connect(clickGain);
    osc.start(time);
    osc.stop(time + 0.06);
  }
}
