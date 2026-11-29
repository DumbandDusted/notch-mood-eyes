import { useEffect, useState } from "react";
import { ChevronDown, Pause, Play, RotateCcw } from "lucide-react";

type FocusMode = "focus" | "short" | "long";

const MODE_PRESETS: Record<FocusMode, { label: string; minutes: number }> = {
  focus: { label: "Focus", minutes: 25 },
  short: { label: "Short Break", minutes: 5 },
  long: { label: "Long Break", minutes: 15 },
};

const CPU_BARS = [62, 68, 74, 70, 78, 84, 88, 92, 95, 91, 86, 82, 85, 89, 84, 79, 82, 88];
const RULER_TICKS = [0, 10, 20, 30, 40, 50, 60];

export function NookFocusCard() {
  const [mode, setMode] = useState<FocusMode>("focus");
  const [minutes, setMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const handleModeChange = (next: FocusMode) => {
    setMode(next);
    setRunning(false);
    const preset = MODE_PRESETS[next].minutes;
    setMinutes(preset);
    setSecondsLeft(preset * 60);
  };

  const handleScrub = (nextMinutes: number) => {
    setRunning(false);
    setMinutes(nextMinutes);
    setSecondsLeft(nextMinutes * 60);
  };

  const minsStr = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secsStr = String(secondsLeft % 60).padStart(2, "0");
  const needlePct = Math.max(1, Math.min(99, (minutes / 60) * 100));

  return (
    <div className="flex flex-col gap-2.5">
      {/* Telemetry row: CPU + Battery */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="nook-glass-card flex flex-col justify-between rounded-[18px] px-3.5 py-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-glass-muted">
              CPU
            </span>
            <span className="font-mono text-xs font-semibold tabular-nums text-macos-emerald">
              88%
            </span>
          </div>
          <div className="mt-2 flex h-5 items-end gap-[3px]" aria-hidden="true">
            {CPU_BARS.map((val, idx) => (
              <span
                key={idx}
                className="flex-1 rounded-full transition-all"
                style={{
                  height: `${Math.max(24, val)}%`,
                  background:
                    val > 88
                      ? "var(--macos-coral)"
                      : val > 76
                        ? "var(--macos-amber)"
                        : "var(--macos-emerald)",
                  opacity: 0.9,
                }}
              />
            ))}
          </div>
        </div>

        <div className="nook-glass-card flex flex-col justify-between rounded-[18px] px-3.5 py-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-glass-muted">
              Battery
            </span>
            <span className="font-mono text-xs font-semibold tabular-nums text-macos-amber">
              61%
            </span>
          </div>
          <div className="mt-2 flex h-5 items-center">
            <div className="h-2 w-full overflow-hidden rounded-full bg-glass-text/10">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: "61%",
                  background: "linear-gradient(90deg, var(--macos-amber), var(--macos-emerald))",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Focus Timer Card */}
      <div className="nook-glass-card flex flex-1 flex-col justify-between gap-3 rounded-[20px] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center rounded-full bg-glass-text/8 p-0.5">
            {(Object.keys(MODE_PRESETS) as FocusMode[]).map((key) => {
              const active = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleModeChange(key)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-all ${
                    active
                      ? "bg-glass-text text-notch shadow-xs"
                      : "text-glass-muted hover:text-glass-text"
                  }`}
                >
                  {MODE_PRESETS[key].label}
                </button>
              );
            })}
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-glass-text/8 px-2 py-0.5 font-mono text-[11px] text-glass-muted">
            0 <span aria-hidden="true">🍅</span>
          </span>
        </div>

        <div className="flex items-center justify-between text-[11px] text-glass-muted">
          <span>Round 1 · long break in 3</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-glass-text/8 px-2 py-0.5 text-[10px] font-medium text-glass-text/85">
            Custom <ChevronDown className="h-3 w-3 opacity-70" />
          </span>
        </div>

        {/* Interactive macOS Ruler Scrubber */}
        <div className="relative rounded-[14px] border border-glass-border bg-notch/35 px-3 pt-2.5 pb-2">
          <div className="flex items-center justify-between font-mono text-[9px] tabular-nums text-glass-muted">
            {RULER_TICKS.map((tick) => (
              <span
                key={tick}
                className={tick === minutes ? "font-semibold text-glass-text" : ""}
              >
                {tick}
              </span>
            ))}
          </div>
          <div className="relative mt-1.5 flex h-4 items-end justify-between">
            {Array.from({ length: 25 }).map((_, i) => (
              <span
                key={i}
                className={`w-[1.5px] rounded-full ${
                  i % 4 === 0 ? "h-3 bg-glass-text/30" : "h-1.5 bg-glass-text/15"
                }`}
              />
            ))}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 h-4 w-[2.5px] -translate-x-1/2 rounded-full bg-glass-text shadow-[0_0_8px_var(--glass-text)] transition-[left] duration-150"
              style={{ left: `${needlePct}%` }}
            />
          </div>
          <input
            type="range"
            min={5}
            max={60}
            step={5}
            value={minutes}
            aria-label="Focus duration in minutes"
            onChange={(e) => handleScrub(Number(e.target.value))}
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>

        {/* Controls + Tabular Readout */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-macos-emerald px-4 text-xs font-semibold text-notch transition-transform hover:brightness-105 active:scale-[0.97]"
            >
              {running ? (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Start
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(minutes * 60);
              }}
              aria-label="Reset timer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-glass-border bg-glass-text/8 text-glass-muted transition-colors hover:bg-glass-text/15 hover:text-glass-text"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className="font-mono text-2xl font-medium tracking-tight tabular-nums text-glass-text">
            {minsStr}:{secsStr}
          </span>
        </div>
      </div>
    </div>
  );
}