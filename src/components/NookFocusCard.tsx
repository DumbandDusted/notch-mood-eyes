import { Pause, Play, RotateCcw, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FOCUS_PRESETS, timeLabel, type FocusMode } from "@/lib/nook-state";
import type { NookState } from "@/hooks/use-nook";

export function NookFocusCard({ state }: { state: NookState }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="nook-glass-card rounded-[14px] p-3">
          <div className="flex justify-between text-[10px]">
            <span className="text-glass-muted">CPU</span>
            <span className={state.cpu > 70 ? "text-macos-coral" : "text-macos-emerald"}>
              {state.cpu}%
            </span>
          </div>
          <div className="mt-2 flex h-6 items-end gap-1" aria-hidden="true">
            {[35, 55, 45, 70, 60, 80, 68, 90, 76, 65, 85, 70].map((value, i) => (
              <span
                key={i}
                className={`flex-1 rounded-sm ${state.cpu > 70 ? "bg-macos-coral/80" : "bg-macos-emerald/65"}`}
                style={{ height: `${(value * state.cpu) / 100 + 12}%` }}
              />
            ))}
          </div>
        </div>
        <div className="nook-glass-card rounded-[14px] p-3">
          <div className="flex justify-between text-[10px]">
            <span className="text-glass-muted">Battery</span>
            <span className="text-macos-amber">
              {state.battery}%{state.charging ? " ↗" : ""}
            </span>
          </div>
          <progress
            className="nook-battery mt-5 h-1.5 w-full"
            max={100}
            value={state.battery}
            aria-label="Battery level"
          />
        </div>
      </div>
      <div className="nook-glass-card flex flex-1 flex-col gap-4 rounded-[18px] p-4">
        <div className="flex flex-wrap gap-1 rounded-full bg-notch/25 p-1">
          {(Object.keys(FOCUS_PRESETS) as FocusMode[]).map((mode) => (
            <Button
              key={mode}
              variant="glass"
              size="sm"
              aria-pressed={state.mode === mode}
              className={`h-6 flex-1 rounded-full border-transparent px-2 text-[10px] ${state.mode === mode ? "bg-glass-text text-notch hover:bg-glass-text/90 hover:text-notch" : "bg-transparent text-glass-muted"}`}
              onClick={() => state.changeMode(mode)}
            >
              {mode === "focus" ? "Focus" : mode === "short" ? "Short break" : "Long break"}
            </Button>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-[10px] text-glass-muted">
            <Timer className="h-3 w-3" /> Round {state.rounds + 1}
          </span>
          <span className="text-[10px] text-glass-muted">{state.rounds} completed</span>
        </div>
        <div className="text-center font-mono text-4xl font-medium tabular-nums" aria-live="off">
          {timeLabel(state.seconds)}
        </div>
        <label className="text-[10px] text-glass-muted">
          <span className="flex justify-between">
            <span>Duration</span>
            <span>{state.minutes} min</span>
          </span>
          <input
            className="nook-range mt-2 w-full"
            aria-label="Focus duration in minutes"
            type="range"
            min={1}
            max={60}
            step={1}
            value={state.minutes}
            onChange={(e) => state.setDuration(Number(e.target.value))}
          />
        </label>
        <div className="flex justify-center gap-2">
          <Button
            variant="glass"
            size="sm"
            className="rounded-full bg-macos-emerald px-5 text-notch hover:bg-macos-emerald/85 hover:text-notch"
            onClick={state.toggleTimer}
          >
            {state.running ? <Pause /> : <Play />}
            {state.running ? "Pause" : "Start"}
          </Button>
          <Button
            variant="glass"
            size="icon"
            className="h-8 w-8 rounded-full"
            aria-label="Reset timer"
            onClick={state.resetTimer}
          >
            <RotateCcw />
          </Button>
        </div>
      </div>
    </div>
  );
}
