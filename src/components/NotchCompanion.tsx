import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { NotchFace } from "@/components/NotchFace";
import { VintageNotchFace } from "@/components/VintageNotchFace";
import { getPackEmotion } from "@/lib/notch-packs";
import { HOLD_MS, TAP_WINDOW_MS, ringPhase, tapEmotion, timeLabel } from "@/lib/nook-state";
import type { NookState } from "@/hooks/use-nook";

export function NotchCompanion({
  state,
  onExpand,
  expanded,
}: {
  state: NookState;
  onExpand: () => void;
  expanded: boolean;
}) {
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [clock, setClock] = useState("00:04");
  const wingRef = useRef<HTMLButtonElement>(null);
  const hold = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const taps = useRef(0);
  const start = useRef<{ x: number; y: number; handled: boolean } | null>(null);
  const hover = useRef({ x: 0, dir: 0, flips: 0, last: 0 });
  const current = getPackEmotion(state.packId, state.emotion);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const rect = wingRef.current?.getBoundingClientRect();
      if (!rect) return;
      setGaze({
        x: Math.max(
          -1,
          Math.min(1, (e.clientX - rect.left - rect.width / 2) / (window.innerWidth * 0.35)),
        ),
        y: Math.max(-0.5, Math.min(1, (e.clientY - 18) / (window.innerHeight * 0.45))),
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    const updateClock = () =>
      setClock(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
    updateClock();
    const clockTimer = setInterval(updateClock, 30_000);
    const blinkTimer = setInterval(() => setBlink(true), 4200);
    return () => {
      window.removeEventListener("pointermove", move);
      clearInterval(clockTimer);
      clearInterval(blinkTimer);
      if (hold.current) clearTimeout(hold.current);
      if (tapTimer.current) clearTimeout(tapTimer.current);
    };
  }, []);
  useEffect(() => {
    if (!blink) return;
    const timer = setTimeout(() => setBlink(false), 130);
    return () => clearTimeout(timer);
  }, [blink]);
  const clearHold = () => {
    if (hold.current) clearTimeout(hold.current);
    hold.current = null;
  };
  const clearTaps = () => {
    if (tapTimer.current) clearTimeout(tapTimer.current);
    taps.current = 0;
  };
  const face = (
    <Button
      ref={wingRef}
      variant="glass"
      className={`notch-wing notch-face-wing relative h-[38px] w-[78px] rounded-none border-0 bg-notch p-1 text-notch-ink hover:bg-notch ${state.music && !state.sweat ? "notch-music-bop" : ""}`}
      aria-label={`Companion: ${current.label}`}
      title={state.reactionLabel}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = { x: e.clientX, y: e.clientY, handled: false };
        clearHold();
        if (e.pointerType !== "touch")
          hold.current = setTimeout(() => {
            if (start.current) start.current.handled = true;
            clearTaps();
            state.react("angry", "Click & hold · 500ms", 3600);
          }, HOLD_MS);
      }}
      onPointerMove={(e) => {
        if (start.current) {
          if (Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 12) {
            clearHold();
            clearTaps();
            if (!start.current.handled) {
              state.react("whistle", "Swipe / rub", 3200);
              start.current.handled = true;
            }
          }
        } else {
          const now = performance.now();
          const h = hover.current;
          const dx = e.clientX - h.x;
          const dir = dx > 4 ? 1 : dx < -4 ? -1 : 0;
          if (now - h.last > 800) h.flips = 0;
          if (dir && h.dir && dir !== h.dir) h.flips++;
          if (dir) {
            h.dir = dir;
            h.x = e.clientX;
            h.last = now;
          }
          if (h.flips >= 3) {
            state.react("whistle", "Cursor rub", 3200);
            h.flips = 0;
          }
        }
      }}
      onPointerUp={() => {
        clearHold();
        const began = start.current;
        start.current = null;
        if (!began || began.handled) return;
        if (tapTimer.current) clearTimeout(tapTimer.current);
        taps.current++;
        if (taps.current >= 3) {
          clearTaps();
          state.react("dizzy", "Triple tap", 3600);
          return;
        }
        tapTimer.current = setTimeout(() => {
          const count = taps.current;
          taps.current = 0;
          state.react(tapEmotion(count), count === 2 ? "Double tap / click" : "Single tap / click");
        }, TAP_WINDOW_MS);
      }}
      onPointerCancel={() => {
        clearHold();
        clearTaps();
        start.current = null;
      }}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          state.react("blep", "A little hello");
        }
      }}
    >
      <span aria-hidden="true" className={`notch-wing-aura aura-${current.aura}`} />
      <span className="notch-face-art relative z-10 flex w-[66px] items-center justify-center">
        {state.packId === "vintage-rubberhose" ? (
          <VintageNotchFace
            emotion={state.emotion}
            gazeX={gaze.x}
            gazeY={gaze.y}
            isBlinking={blink}
          />
        ) : (
          <NotchFace emotion={state.emotion} gazeX={gaze.x} gazeY={gaze.y} isBlinking={blink} />
        )}
      </span>
      {state.sweat && (
        <svg
          aria-label="Sweating"
          viewBox="0 0 10 14"
          className="notch-sweat absolute right-1 top-2 h-4 w-3 text-aura-shock"
        >
          <path d="M5 1 C4 4 1 7 1 9 A4 4 0 0 0 9 9 C9 6 6 3 5 1Z" fill="currentColor" />
        </svg>
      )}
    </Button>
  );
  const status = (
    <Button
      variant="glass"
      onClick={onExpand}
      aria-label={expanded ? "Focus status" : "Expand Nook drawer"}
      className="notch-wing flex h-[38px] w-[78px] rounded-none border-0 bg-notch p-1 font-mono text-xs tabular-nums text-glass-text hover:bg-notch"
    >
      {state.running || state.seconds !== state.minutes * 60 ? (
        <span className="flex items-center gap-1.5">
          <span
            className={`h-1 w-1 rounded-full bg-macos-emerald ${state.running ? "animate-notch-love" : "opacity-40"}`}
          />
          {timeLabel(state.seconds)}
        </span>
      ) : state.music ? (
        <span className="flex h-4 items-center gap-1" aria-label="Music playing">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="eq-bar h-4 w-[3px] animate-nook-eq rounded-full bg-macos-pink"
            />
          ))}
        </span>
      ) : (
        clock
      )}
    </Button>
  );
  const phase = ringPhase(state.seconds, state.mode);
  const progress = state.seconds / (state.minutes * 60);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
      <div
        className={`dual-notch ring-${phase} relative flex h-[42px] w-[320px] items-start`}
        data-emotion={state.emotion}
        data-reaction={state.reactionLabel}
      >
        <div className="pointer-events-auto relative z-10 overflow-hidden rounded-bl-[16px]">
          {state.side === "right" ? status : face}
        </div>
        <div
          data-testid="hardware-cutout"
          aria-hidden="true"
          className="relative z-20 h-[38px] w-[164px] shrink-0 bg-notch"
        />
        <div className="pointer-events-auto relative z-10 overflow-hidden rounded-br-[16px]">
          {state.side === "right" ? face : status}
        </div>
        {state.seconds < state.minutes * 60 || state.running ? (
          <svg
            aria-label={`Focus ring ${Math.round(progress * 100)} percent remaining`}
            className={`notch-focus-ring pointer-events-none absolute inset-0 h-[42px] w-full ${!state.running ? "ring-paused" : ""}`}
            viewBox="0 0 320 42"
          >
            <defs>
              <linearGradient id="focus-spectrum" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" className="ring-stop-one" />
                <stop offset="50%" className="ring-stop-two" />
                <stop offset="100%" className="ring-stop-one" />
              </linearGradient>
            </defs>
            <path
              d="M1 1 V23 Q1 40 18 40 H302 Q319 40 319 23 V1"
              fill="none"
              stroke="url(#focus-spectrum)"
              strokeWidth="1.5"
              opacity=".18"
            />
            <path
              data-testid="focus-ring-progress"
              d="M1 1 V23 Q1 40 18 40 H302 Q319 40 319 23 V1"
              fill="none"
              stroke="url(#focus-spectrum)"
              strokeWidth="1.8"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray={`${progress * 100} 100`}
              className="ring-progress"
            />
            <circle className="ring-bead" r="2" />
          </svg>
        ) : null}
      </div>
    </div>
  );
}
