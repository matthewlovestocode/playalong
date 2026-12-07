"use client";

import { useEffect, useRef, useState } from "react";
import {
  detectPitch,
  loudness,
  midiFrequency,
  nearestNote,
  type NearestNote,
} from "@/lib/pitch";

const instruments = [
  { id: "violin", name: "Violin", strings: [55, 62, 69, 76] },
  { id: "viola", name: "Viola", strings: [48, 55, 62, 69] },
  { id: "cello", name: "Cello", strings: [36, 43, 50, 57] },
] as const;

type InstrumentId = (typeof instruments)[number]["id"];

/** Samples analysed per reading: about 43 ms at 48 kHz. */
const WINDOW = 2048;
/**
 * Quieter than this (RMS, about −54 dBFS) counts as silence. Without the
 * browser's automatic gain, a laptop microphone hears an instrument across
 * the room at little more than 0.01, so this has to be low; the clarity
 * check below keeps room noise out.
 */
const SILENCE = 0.002;
/** Readings less periodic than this are bow noise or room sound. */
const MIN_CLARITY = 0.8;
/** Below this the microphone is sending nothing at all, not just quiet. */
const NO_SIGNAL = 0.0002;
/** Warn about a dead microphone after this long without any signal, in ms. */
const NO_SIGNAL_MS = 3000;
/** Within this many cents counts as in tune. */
const IN_TUNE = 5;
/** Keep showing the last note this long after the sound stops, in ms. */
const HOLD_MS = 1200;

type Reading = NearestNote & { frequency: number };

type Status = "off" | "starting" | "listening" | "denied" | "unsupported";

export default function Tuner() {
  const [status, setStatus] = useState<Status>("off");
  const [reading, setReading] = useState<Reading | null>(null);
  const [fresh, setFresh] = useState(false);
  const [level, setLevel] = useState(0);
  const [noSignal, setNoSignal] = useState(false);
  const [a4, setA4] = useState(440);
  const [instrumentId, setInstrumentId] = useState<InstrumentId>("violin");
  const [playingString, setPlayingString] = useState<number | null>(null);

  const a4Ref = useRef(a4);
  const audioRef = useRef<{
    ctx: AudioContext;
    stream: MediaStream;
    /** Held so the browser can't garbage-collect it, which silences it. */
    source: MediaStreamAudioSourceNode;
    frame: number;
  } | null>(null);
  const toneRef = useRef<{ stop: () => void } | null>(null);

  const instrument = instruments.find((i) => i.id === instrumentId)!;

  useEffect(() => {
    a4Ref.current = a4;
  }, [a4]);

  // Release the microphone and silence any tone when leaving the page.
  useEffect(
    () => () => {
      const audio = audioRef.current;
      if (audio) {
        cancelAnimationFrame(audio.frame);
        audio.stream.getTracks().forEach((track) => track.stop());
        void audio.ctx.close();
      }
      toneRef.current?.stop();
    },
    [],
  );

  async function startListening() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("unsupported");
      return;
    }
    setStatus("starting");
    // Create the audio context during the click. Made later, after the
    // permission prompt, Safari and Chrome may start it suspended, and a
    // suspended context hands the analyser nothing but silence.
    const ctx = new AudioContext();
    let stream: MediaStream;
    try {
      // Voice-call processing (echo and noise cancellation, automatic
      // gain) smears musical notes, so ask for the raw signal.
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
    } catch {
      void ctx.close();
      setStatus("denied");
      return;
    }
    await ctx.resume();

    const analyser = ctx.createAnalyser();
    analyser.fftSize = WINDOW;
    const source = ctx.createMediaStreamSource(stream);
    source.connect(analyser);
    // Some browsers only process nodes that lead to the speakers, so route
    // the analyser there through a muted gain.
    const mute = ctx.createGain();
    mute.gain.value = 0;
    analyser.connect(mute).connect(ctx.destination);
    const samples = new Float32Array(WINDOW);

    // A short median of recent frequencies steadies the needle without
    // making it slow to follow a change of note.
    const recent: number[] = [];
    let lastHeard = 0;
    let lastSignal = performance.now();
    let smoothLevel = 0;

    const tick = () => {
      if (ctx.state === "suspended") void ctx.resume();
      analyser.getFloatTimeDomainData(samples);
      const now = performance.now();
      const rms = loudness(samples);

      smoothLevel = Math.max(rms, smoothLevel * 0.9);
      setLevel(smoothLevel);
      if (rms > NO_SIGNAL) lastSignal = now;
      setNoSignal(now - lastSignal > NO_SIGNAL_MS);

      const pitch = rms > SILENCE ? detectPitch(samples, ctx.sampleRate) : null;

      if (pitch && pitch.clarity >= MIN_CLARITY) {
        recent.push(pitch.frequency);
        if (recent.length > 5) recent.shift();
        const sorted = [...recent].sort((x, y) => x - y);
        const frequency = sorted[Math.floor(sorted.length / 2)];
        lastHeard = now;
        setReading({ ...nearestNote(frequency, a4Ref.current), frequency });
        setFresh(true);
      } else {
        recent.length = 0;
        if (now - lastHeard > HOLD_MS) setFresh(false);
      }
      if (audioRef.current) audioRef.current.frame = requestAnimationFrame(tick);
    };

    audioRef.current = {
      ctx,
      stream,
      source,
      frame: requestAnimationFrame(tick),
    };
    setStatus("listening");
  }

  function stopListening() {
    const audio = audioRef.current;
    if (!audio) return;
    audioRef.current = null;
    cancelAnimationFrame(audio.frame);
    audio.stream.getTracks().forEach((track) => track.stop());
    void audio.ctx.close();
    setStatus("off");
    setFresh(false);
    setLevel(0);
    setNoSignal(false);
  }

  function stopTone() {
    toneRef.current?.stop();
    toneRef.current = null;
    setPlayingString(null);
  }

  /** Plays or stops a steady reference note for one open string. */
  function toggleTone(midi: number) {
    const same = playingString === midi;
    stopTone();
    if (same) return;

    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.value = midiFrequency(midi, a4);
    filter.type = "lowpass";
    filter.frequency.value = 1800;
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.08);
    osc.connect(filter).connect(gain).connect(ctx.destination);
    osc.start();

    toneRef.current = {
      stop: () => {
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.08);
        osc.stop(ctx.currentTime + 0.1);
        osc.onended = () => void ctx.close();
      },
    };
    setPlayingString(midi);
  }

  const listening = status === "listening";
  const shown = listening && reading;
  const cents = shown ? reading.cents : 0;
  const inTune = shown && fresh && Math.abs(cents) <= IN_TUNE;
  const nearestString = shown
    ? instrument.strings.reduce((best, s) =>
        Math.abs(s - reading.midi) < Math.abs(best - reading.midi) ? s : best,
      )
    : null;

  return (
    <div className="flex flex-col gap-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Tuner</h1>
        <p className="mt-2 text-muted">
          Play an open string and turn the peg (or the fine tuner) until the
          needle sits in the middle. The sound from your microphone is
          analysed in your browser and never leaves it.
        </p>
      </div>

      <div className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-8">
        <div className="flex flex-col items-center gap-4">
          <Gauge cents={cents} active={Boolean(shown && fresh)} inTune={Boolean(inTune)} />

          <div className="flex min-h-24 flex-col items-center" aria-live="polite">
            {shown ? (
              <>
                <p
                  className={`text-6xl font-semibold tabular-nums transition-colors ${
                    !fresh ? "text-line" : inTune ? "text-green-700" : "text-ink"
                  }`}
                >
                  {reading.name}
                  <sub className="ml-0.5 text-2xl font-medium text-muted">
                    {reading.octave}
                  </sub>
                </p>
                <p className="mt-1 text-sm tabular-nums text-muted">
                  {fresh
                    ? `${reading.frequency.toFixed(1)} Hz · ${
                        Math.abs(cents) <= IN_TUNE
                          ? "in tune"
                          : `${Math.abs(Math.round(cents))} cents ${cents < 0 ? "flat" : "sharp"}`
                      }`
                    : "Play a note"}
                </p>
              </>
            ) : (
              <p className="pt-6 text-muted">
                {status === "starting"
                  ? "Waiting for the microphone…"
                  : status === "denied"
                    ? "The microphone was blocked. Allow it in your browser’s site settings and try again."
                    : status === "unsupported"
                      ? "This browser can’t use the microphone here. It needs a secure (https) page."
                      : listening
                        ? "Listening… play a note"
                        : "Start the tuner, then play a note."}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={listening ? stopListening : startListening}
            disabled={status === "starting"}
            className="min-w-40 rounded-full bg-accent px-5 py-2 font-semibold text-white transition hover:bg-accent-dark disabled:opacity-40"
          >
            {listening ? "Stop listening" : "Start tuner"}
          </button>

          {listening && (
            <div className="flex w-full max-w-xs flex-col items-center gap-1.5">
              <div
                className="h-1.5 w-full overflow-hidden rounded-full bg-line"
                role="meter"
                aria-label="Microphone level"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(meter(level) * 100)}
              >
                <div
                  className={`h-full rounded-full ${
                    level > SILENCE ? "bg-accent" : "bg-muted"
                  }`}
                  style={{ width: `${meter(level) * 100}%` }}
                />
              </div>
              <p className="text-xs text-muted">Microphone level</p>
            </div>
          )}
          {listening && noSignal && (
            <p className="max-w-md rounded-lg bg-paper p-3 text-sm" role="alert">
              No sound is reaching the tuner. Check that the right microphone
              is chosen in your browser’s site settings, and on a Mac that the
              browser is allowed to use it under System Settings → Privacy &
              Security → Microphone. Then stop and start the tuner again.
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Open strings</h2>
            <div className="flex gap-1.5" role="group" aria-label="Instrument">
              {instruments.map((i) => (
                <button
                  key={i.id}
                  type="button"
                  aria-pressed={i.id === instrumentId}
                  onClick={() => {
                    stopTone();
                    setInstrumentId(i.id);
                  }}
                  className={`rounded-full border px-3 py-1 text-sm font-medium transition ${
                    i.id === instrumentId
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-muted hover:bg-white"
                  }`}
                >
                  {i.name}
                </button>
              ))}
            </div>
          </div>
          <p className="text-sm text-muted">
            Tap a string to hear its note, and tap again to stop it. Tune the
            A first, then the others.
          </p>
          <div className="grid grid-cols-4 gap-2">
            {instrument.strings.map((midi) => {
              const note = nearestNote(midiFrequency(midi));
              const heard = nearestString === midi && fresh;
              return (
                <button
                  key={midi}
                  type="button"
                  aria-pressed={playingString === midi}
                  onClick={() => toggleTone(midi)}
                  className={`flex flex-col items-center rounded-lg border py-3 transition ${
                    playingString === midi
                      ? "border-accent bg-accent text-white"
                      : heard
                        ? "border-ink bg-white"
                        : "border-line hover:bg-white"
                  }`}
                >
                  <span className="text-2xl font-semibold">{note.name}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      playingString === midi ? "text-white/80" : "text-muted"
                    }`}
                  >
                    {midiFrequency(midi, a4).toFixed(1)} Hz
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Reference pitch</h2>
          <p className="text-sm text-muted">
            Most music is tuned to A = 440 Hz. Some orchestras tune a little
            higher, to 442; baroque groups often use 415.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Lower the reference pitch"
              onClick={() => setA4((v) => Math.max(415, v - 1))}
              className="size-9 rounded-full border border-line text-lg font-medium hover:bg-white"
            >
              −
            </button>
            <span className="w-24 text-center tabular-nums">
              A = <strong>{a4}</strong> Hz
            </span>
            <button
              type="button"
              aria-label="Raise the reference pitch"
              onClick={() => setA4((v) => Math.min(460, v + 1))}
              className="size-9 rounded-full border border-line text-lg font-medium hover:bg-white"
            >
              +
            </button>
            {a4 !== 440 && (
              <button
                type="button"
                onClick={() => setA4(440)}
                className="text-sm text-accent underline underline-offset-2"
              >
                Reset to 440
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

/** A half-dial from 50 cents flat to 50 cents sharp. */
function Gauge({
  cents,
  active,
  inTune,
}: {
  cents: number;
  active: boolean;
  inTune: boolean;
}) {
  const angle = Math.max(-50, Math.min(50, cents)) * 1.6;
  const ticks = [-50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50];
  return (
    <svg
      viewBox="0 0 240 140"
      className="w-full max-w-sm"
      role="img"
      aria-label={
        active ? `${Math.round(cents)} cents from the note` : "Tuning gauge"
      }
    >
      {/* The in-tune zone, ±5 cents. */}
      <path
        d={arc(120, 120, 100, -IN_TUNE * 1.6, IN_TUNE * 1.6)}
        stroke={inTune ? "#15803d" : "#bbf7d0"}
        strokeWidth="14"
        fill="none"
      />
      {ticks.map((t) => {
        const [x1, y1] = polar(120, 120, t === 0 ? 84 : 90, t * 1.6);
        const [x2, y2] = polar(120, 120, 108, t * 1.6);
        return (
          <line
            key={t}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--muted)"
            strokeWidth={t % 50 === 0 ? 2 : 1}
          />
        );
      })}
      <text x="22" y="136" fontSize="11" fill="var(--muted)">
        flat
      </text>
      <text x="200" y="136" fontSize="11" fill="var(--muted)">
        sharp
      </text>
      <g
        style={{
          transform: `rotate(${angle}deg)`,
          transformOrigin: "120px 120px",
          transition: "transform 120ms linear",
        }}
      >
        <line
          x1="120"
          y1="120"
          x2="120"
          y2="28"
          stroke={!active ? "var(--line)" : inTune ? "#15803d" : "var(--accent)"}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <circle cx="120" cy="120" r="6" fill="var(--ink)" />
    </svg>
  );
}

/** Maps an RMS level to 0–1 on a decibel scale from −60 dBFS to 0. */
function meter(rms: number) {
  if (rms <= 0) return 0;
  return Math.max(0, Math.min(1, 1 + (20 * Math.log10(rms)) / 60));
}

/** A point `r` from the centre, `degrees` clockwise from straight up. */
function polar(cx: number, cy: number, r: number, degrees: number) {
  const rad = (degrees * Math.PI) / 180;
  // Rounded so the server and the browser draw identical numbers.
  const round = (n: number) => Math.round(n * 100) / 100;
  return [round(cx + r * Math.sin(rad)), round(cy - r * Math.cos(rad))] as const;
}

function arc(cx: number, cy: number, r: number, from: number, to: number) {
  const [x1, y1] = polar(cx, cy, r, from);
  const [x2, y2] = polar(cx, cy, r, to);
  return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
}
