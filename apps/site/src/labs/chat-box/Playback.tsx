import { useEffect, useRef, useState } from "react";
import { Button } from "@labs/ui/components/Button";
import { Cluster } from "@labs/ui/components/Cluster";
import { Stack } from "@labs/ui/components/Stack";

const seconds = 6;
const gap = (t: number) => t >= 2.25 && t < 3;
const melody = [64, 71, 74, 78, 76, 71, 69, 66, 62, 69, 73, 76, 74, 69, 66, 62];

// Both recordings use the same phrase. Only the reported version loses two beats.
function phrase(context: AudioContext, broken: boolean) {
  const rate = context.sampleRate;
  const buffer = context.createBuffer(1, seconds * rate, rate);
  const samples = buffer.getChannelData(0);
  function pluck(
    note: number,
    start: number,
    volume: number,
    duration: number,
  ) {
    const frequency = 440 * 2 ** ((note - 69) / 12);
    for (let i = 0; i < duration * rate; i++) {
      const index = Math.round(start * rate) + i;
      if (index >= samples.length) break;
      const t = i / rate,
        angle = 2 * Math.PI * frequency * t;
      const envelope = Math.min(1, t * 120) * Math.exp((-6 * t) / duration);
      samples[index] =
        samples[index]! +
        volume * envelope * (Math.sin(angle) + 0.2 * Math.sin(2 * angle));
    }
  }
  melody.forEach((note, i) => {
    const start = (i * seconds) / melody.length;
    pluck(note, start, 0.16, 1.3);
    pluck(note, start + 0.1875, 0.035, 0.9);
    if (i % 4 === 0) pluck([40, 36, 38, 43][i / 4]!, start, 0.18, 2.1);
  });
  for (let i = 0; i < samples.length; i++) {
    const t = i / rate;
    const gain = broken
      ? Math.max(0, Math.min(1, Math.max(2.25 - t, t - 3) * 100))
      : 1;
    samples[i] = samples[i]! * gain * Math.min(1, (seconds - t) * 15);
  }
  return buffer;
}

type Take = "Reported" | "Original";
export function Playback() {
  const player = useRef<AudioContext | null>(null);
  const [take, setTake] = useState<Take>("Reported");
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  function stop() {
    const context = player.current;
    player.current = null;
    if (context) void context.close();
  }
  useEffect(() => stop, []);
  async function play(next: Take) {
    stop();
    setPlaying(false);
    setProgress(0);
    setError(false);
    if (playing && take === next) return;
    setTake(next);
    let context: AudioContext | undefined;
    try {
      context = new AudioContext();
      player.current = context;
      await context.resume();
      if (player.current !== context) return;
      const source = context.createBufferSource();
      source.buffer = phrase(context, next === "Reported");
      source.connect(context.destination);
      const start = context.currentTime;
      source.onended = () => {
        if (player.current !== context) return;
        setPlaying(false);
        setProgress(1);
        stop();
      };
      source.start();
      setPlaying(true);
      const tick = () => {
        if (!context || player.current !== context) return;
        setProgress((context.currentTime - start) / seconds);
        requestAnimationFrame(tick);
      };
      tick();
    } catch {
      if (context && player.current !== context) return;
      stop();
      setError(true);
    }
  }
  return (
    <Stack gap="md">
      <Cluster justify="between">
        <strong>Night Train</strong>
        <span className="demo-caption">0:06</span>
      </Cluster>
      <svg
        viewBox="0 0 240 40"
        role="img"
        aria-label={
          take === "Reported"
            ? "Audio drops out just before three seconds"
            : "Continuous audio"
        }
      >
        {Array.from({ length: 64 }, (_, i) => {
          const height =
            take === "Reported" && gap((i * seconds) / 64)
              ? 1
              : Math.round((17 - (i % 4) * 4) * (0.76 + 0.2 * Math.sin(i)));
          return (
            <path
              key={i}
              d={`M${2 + i * 3.74} ${20 - height}v${height * 2}`}
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity={i / 64 < progress ? 1 : 0.42}
            />
          );
        })}
      </svg>
      <Cluster gap="sm">
        {(["Reported", "Original"] as const).map((item) => (
          <Button
            key={item}
            size="sm"
            variant={take === item ? "solid" : "outline"}
            onClick={() => void play(item)}
          >
            {playing && item === take
              ? "Stop"
              : item === "Reported"
                ? "Play report"
                : "Play original"}
          </Button>
        ))}
      </Cluster>
      <span className="demo-caption">
        {error
          ? "Audio is unavailable. Compare the gaps in the waveforms."
          : "Can you hear where the music cuts out?"}
      </span>
    </Stack>
  );
}
