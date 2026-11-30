import { useEffect, useState } from "react";
import { Music2, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { timeLabel } from "@/lib/nook-state";
import type { NookState } from "@/hooks/use-nook";

const TRACKS = [
  { title: "Midnight Glass", artist: "Nook Radio · Lo-fi", duration: 224 },
  { title: "Soft Landing", artist: "Nook Radio · Ambient", duration: 186 },
  { title: "Window Seat", artist: "Nook Radio · Jazz", duration: 248 },
];
export function useMockMusic(playing: boolean) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [position, setPosition] = useState(0);
  const [volume, setVolume] = useState(65);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const track = TRACKS[trackIndex] ?? TRACKS[0];
  const next = (direction = 1) => {
    setTrackIndex((old) => (old + direction + TRACKS.length) % TRACKS.length);
    setPosition(0);
  };
  useEffect(() => {
    if (!playing || !track) return;
    const interval = window.setInterval(
      () =>
        setPosition((old) => {
          if (old + 1 < track.duration) return old + 1;
          if (!repeat)
            setTrackIndex((index) =>
              shuffle
                ? (index + 1 + Math.floor(Math.random() * 2)) % TRACKS.length
                : (index + 1) % TRACKS.length,
            );
          return 0;
        }),
      1000,
    );
    return () => window.clearInterval(interval);
  }, [playing, track, repeat, shuffle]);
  return {
    track,
    trackIndex,
    position,
    setPosition,
    volume,
    setVolume,
    shuffle,
    setShuffle,
    repeat,
    setRepeat,
    next,
    select: (index: number) => {
      setTrackIndex(index);
      setPosition(0);
    },
  };
}
export type MockMusic = ReturnType<typeof useMockMusic>;
export function NookMusic({
  state,
  player,
  expanded = false,
}: {
  state: NookState;
  player: MockMusic;
  expanded?: boolean;
}) {
  if (!player.track) return null;
  return (
    <div
      className={`nook-glass-card rounded-[18px] p-4 ${expanded ? "grid gap-6 sm:grid-cols-[1fr_220px]" : "flex h-full flex-col gap-4"}`}
    >
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`nook-album flex shrink-0 items-center justify-center overflow-hidden rounded-xl ${expanded ? "h-24 w-24" : "h-14 w-14"}`}
          >
            <Music2 className="h-7 w-7" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold">{player.track.title}</p>
            <p className="mt-1 text-[10px] text-glass-muted">{player.track.artist}</p>
            <p className="mt-1 text-[9px] uppercase tracking-widest text-glass-muted">
              Demo player
            </p>
          </div>
        </div>
        <div className="flex h-6 items-center justify-center gap-1.5" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((bar) => (
            <span
              key={bar}
              className={`eq-bar h-5 w-[3px] rounded-full ${state.music ? "animate-nook-eq bg-macos-pink" : "bg-glass-text/25"}`}
            />
          ))}
        </div>
        <div>
          <input
            aria-label="Track progress"
            type="range"
            min={0}
            max={player.track.duration}
            value={player.position}
            onChange={(e) => player.setPosition(Number(e.target.value))}
            className="nook-range w-full"
          />
          <div className="mt-1 flex justify-between font-mono text-[9px] text-glass-muted">
            <span>{timeLabel(player.position)}</span>
            <span>{timeLabel(player.track.duration)}</span>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="glass"
            size="icon"
            aria-label="Shuffle"
            aria-pressed={player.shuffle}
            className={player.shuffle ? "text-macos-emerald" : "text-glass-muted"}
            onClick={() => player.setShuffle(!player.shuffle)}
          >
            <Shuffle />
          </Button>
          <Button
            variant="glass"
            size="icon"
            aria-label="Previous track"
            onClick={() => player.next(-1)}
          >
            <SkipBack />
          </Button>
          <Button
            variant="glass"
            size="icon"
            className="rounded-full bg-glass-text text-notch hover:bg-glass-text/90"
            aria-label={state.music ? "Pause music" : "Play music"}
            onClick={() => state.setMusic(!state.music)}
          >
            {state.music ? <Pause /> : <Play />}
          </Button>
          <Button variant="glass" size="icon" aria-label="Next track" onClick={() => player.next()}>
            <SkipForward />
          </Button>
          <Button
            variant="glass"
            size="icon"
            aria-label="Repeat"
            aria-pressed={player.repeat}
            className={player.repeat ? "text-macos-emerald" : "text-glass-muted"}
            onClick={() => player.setRepeat(!player.repeat)}
          >
            <Repeat />
          </Button>
        </div>
        {expanded && (
          <label className="flex items-center gap-3">
            <Volume2 className="h-4 w-4 text-glass-muted" />
            <input
              type="range"
              aria-label="Music volume"
              min={0}
              max={100}
              value={player.volume}
              onChange={(e) => player.setVolume(Number(e.target.value))}
              className="nook-range w-full"
            />
            <span className="font-mono text-[10px] text-glass-muted">{player.volume}%</span>
          </label>
        )}
      </div>
      {expanded && (
        <div>
          <h2 className="mb-3 text-xs font-semibold">Up next</h2>
          <div className="space-y-2">
            {TRACKS.map((track, index) => (
              <Button
                key={track.title}
                variant="glass"
                className={`h-auto w-full justify-start whitespace-normal p-3 text-left ${player.trackIndex === index ? "border-macos-pink/40 bg-glass-text/10" : ""}`}
                onClick={() => {
                  player.select(index);
                  state.setMusic(true);
                }}
              >
                <Music2 className="text-macos-pink" />
                <span>
                  <span className="block text-xs">{track.title}</span>
                  <span className="text-[10px] text-glass-muted">{track.artist}</span>
                </span>
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
