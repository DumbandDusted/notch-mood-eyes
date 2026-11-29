import { useEffect, useRef, useState } from "react";
import { type AuraKind, type NotchEmotionId } from "@/lib/notch-emotions";
import { getPackEmotion, type NotchPackId } from "@/lib/notch-packs";
import { NotchFace } from "@/components/NotchFace";
import { VintageNotchFace } from "@/components/VintageNotchFace";

interface NotchCompanionProps {
  packId: NotchPackId;
  emotion: NotchEmotionId;
  side: "right" | "left";
  locked: boolean;
  onTriggerEmotion: (emotion: NotchEmotionId, gestureLabel: string, temporaryMs?: number) => void;
  onToggleNeutralStyle: () => void;
}

function AuraBackdrop({ aura, isVintage }: { aura: AuraKind; isVintage: boolean }) {
  if (aura === "none") return null;

  if (aura === "angry") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -top-1 -bottom-4 rounded-b-[22px] blur-lg animate-notch-heat"
        style={{
          background: isVintage
            ? "radial-gradient(ellipse at 50% 30%, var(--vintage-aura-angry) 0%, var(--vintage-sepia) 58%, transparent 82%)"
            : "radial-gradient(ellipse at 50% 30%, var(--aura-angry-hot) 0%, var(--aura-angry-deep) 58%, transparent 82%)",
        }}
      />
    );
  }

  if (aura === "crying") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -top-1 -bottom-5 rounded-b-[24px] blur-lg animate-notch-mist"
        style={{
          background: isVintage
            ? "radial-gradient(ellipse at 50% 35%, var(--vintage-aura-crying) 0%, var(--vintage-sepia) 62%, transparent 84%)"
            : "radial-gradient(ellipse at 50% 35%, var(--aura-crying) 0%, var(--aura-crying-deep) 55%, transparent 82%)",
        }}
      />
    );
  }

  if (aura === "love") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -top-1 -bottom-4 rounded-b-[22px] blur-lg animate-notch-love"
        style={{
          background: isVintage
            ? "radial-gradient(ellipse at 50% 28%, var(--vintage-aura-love) 0%, transparent 78%)"
            : "radial-gradient(ellipse at 50% 28%, var(--aura-love) 0%, transparent 78%)",
        }}
      />
    );
  }

  if (aura === "shock") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -top-1 -bottom-4 rounded-b-[22px] blur-md animate-notch-shock"
        style={{
          background: isVintage
            ? "radial-gradient(ellipse at 50% 28%, var(--vintage-aura-shock) 0%, transparent 76%)"
            : "radial-gradient(ellipse at 50% 28%, var(--aura-shock) 0%, transparent 76%)",
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-4 -top-1 -bottom-4 rounded-b-[22px] blur-lg animate-notch-love"
      style={{
        background: isVintage
          ? "radial-gradient(ellipse at 50% 28%, var(--vintage-aura-whistle) 0%, transparent 78%)"
          : "radial-gradient(ellipse at 50% 28%, var(--aura-whistle) 0%, transparent 78%)",
      }}
    />
  );
}

export function NotchCompanion({
  packId,
  emotion,
  side,
  locked,
  onTriggerEmotion,
  onToggleNeutralStyle,
}: NotchCompanionProps) {
  const wingRef = useRef<HTMLDivElement | null>(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const clickTimesRef = useRef<number[]>([]);
  const singleClickTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const holdTriggeredRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number; dist: number; flips: number; lastDir: number } | null>(null);
  const lastMoveRef = useRef<{ x: number; y: number; t: number }>({ x: 0, y: 0, t: 0 });
  const idleTimerRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const isVintage = packId === "vintage-rubberhose";
  const current = getPackEmotion(packId, emotion);
  const wingWidthPx = 78 + current.wingExpandPx;

  useEffect(() => {
    const resetIdle = () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      if (!locked) {
        idleTimerRef.current = window.setTimeout(() => {
          onTriggerEmotion("sleepy", "Idle timeout");
        }, 12000);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      resetIdle();
      const rect = wingRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const maxDist = Math.max(window.innerWidth * 0.36, 280);
      const nx = Math.max(-1, Math.min(1, dx / maxDist));
      const ny = Math.max(-0.5, Math.min(1, dy / (window.innerHeight * 0.45)));
      setGaze({ x: nx, y: ny });

      const now = performance.now();
      const dt = Math.max(16, now - lastMoveRef.current.t);
      const speed = Math.hypot(e.clientX - lastMoveRef.current.x, e.clientY - lastMoveRef.current.y) / dt;
      const nearWing = Math.abs(dx) < rect.width * 0.9 && e.clientY < rect.bottom + 24;

      if (!locked && !isDraggingRef.current && nearWing && speed > 3.2) {
        onTriggerEmotion("shock", "Fast flick into side wing", 1800);
      }
      lastMoveRef.current = { x: e.clientX, y: e.clientY, t: now };
    };

    resetIdle();
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, [locked, onTriggerEmotion]);

  useEffect(() => {
    let blinkTimer = 0;
    let closeTimer = 0;
    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 2800;
      blinkTimer = window.setTimeout(() => {
        setIsBlinking(true);
        closeTimer = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 135);
      }, delay);
    };
    scheduleBlink();
    return () => {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(closeTimer);
    };
  }, []);

  const clearHold = () => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button === 2) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsPressed(true);
    isDraggingRef.current = true;
    holdTriggeredRef.current = false;
    dragStartRef.current = { x: e.clientX, y: e.clientY, dist: 0, flips: 0, lastDir: 0 };

    clearHold();
    holdTimerRef.current = window.setTimeout(() => {
      holdTriggeredRef.current = true;
      onTriggerEmotion("crying", "Long press hold", 3400);
    }, 650);
  };

  const handlePointerMoveOnNotch = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !dragStartRef.current) return;
    const d = dragStartRef.current;
    const stepX = e.clientX - d.x;
    const stepY = e.clientY - d.y;
    const moved = Math.hypot(stepX, stepY);

    if (moved > 10) {
      clearHold();
    }

    const dir = stepX > 6 ? 1 : stepX < -6 ? -1 : 0;
    if (dir !== 0 && d.lastDir !== 0 && dir !== d.lastDir) {
      d.flips += 1;
    }
    if (dir !== 0) d.lastDir = dir;
    d.dist += Math.abs(e.movementX);

    if (d.flips >= 2 || d.dist > 150) {
      onTriggerEmotion("dizzy", "Fast scrub / rub", 3200);
      d.flips = 0;
      d.dist = 0;
      holdTriggeredRef.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    clearHold();
    setIsPressed(false);
    isDraggingRef.current = false;
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start || holdTriggeredRef.current) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (dy < -18 && absY > absX) {
      onTriggerEmotion("crown", "Slide up into side wing", 3200);
      return;
    }
    if (dy > 38 && absY > absX) {
      onTriggerEmotion("blank", "Dragged away & dropped", 2800);
      return;
    }
    if (absX > 36) {
      onTriggerEmotion("whistle", "Slow slide across wing", 3000);
      return;
    }

    const now = performance.now();
    clickTimesRef.current = [...clickTimesRef.current.filter((t) => now - t < 650), now];
    if (singleClickTimerRef.current) {
      window.clearTimeout(singleClickTimerRef.current);
      singleClickTimerRef.current = null;
    }

    if (clickTimesRef.current.length >= 3) {
      clickTimesRef.current = [];
      onTriggerEmotion("angry", "Rapid triple poke", 3600);
      return;
    }
    if (clickTimesRef.current.length === 2) {
      singleClickTimerRef.current = window.setTimeout(() => {
        clickTimesRef.current = [];
        onTriggerEmotion("hearts", "Double-click on side wing", 3200);
      }, 220);
      return;
    }
    singleClickTimerRef.current = window.setTimeout(() => {
      clickTimesRef.current = [];
      onTriggerEmotion("blep", "Single poke on side wing", 2600);
    }, 240);
  };

  const isRight = side === "right";

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex justify-center pointer-events-none">
      <div className="relative flex h-[38px] items-start">
        {/* Physical hardware notch dead-zone: always dead center, never renders screen pixels */}
        <div
          aria-hidden="true"
          className={`relative z-20 flex h-[38px] w-[144px] items-center justify-center bg-notch sm:w-[164px] ${
            isRight ? "rounded-bl-[16px]" : "rounded-br-[16px]"
          }`}
        >
          {isRight ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className="pointer-events-none absolute top-0 -left-3 h-3 w-3 text-notch"
            >
              <path d="M 12 0 L 12 12 C 12 5.4 6.6 0 0 0 Z" fill="currentColor" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className="pointer-events-none absolute top-0 -right-3 h-3 w-3 text-notch"
            >
              <path d="M 0 0 L 0 12 C 0 5.4 5.4 0 12 0 Z" fill="currentColor" />
            </svg>
          )}

          <span className="h-2.5 w-2.5 rounded-full bg-notch-ink/10 ring-1 ring-notch-ink/15" />
        </div>

        {/* Tiny software companion wing on the visible screen area beside the physical notch */}
        <div
          className={`pointer-events-auto absolute top-0 z-10 ${
            isRight ? "left-full" : "right-full"
          }`}
        >
          <AuraBackdrop aura={current.aura} isVintage={isVintage} />

          <div
            ref={wingRef}
            role="button"
            tabIndex={0}
            aria-label={`Notch side companion showing ${current.label} on the ${side} of the physical notch. Click, double-click, hold, slide, or rub to change expressions.`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMoveOnNotch}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              clearHold();
              setIsPressed(false);
              isDraggingRef.current = false;
            }}
            onContextMenu={(e) => {
              e.preventDefault();
              onToggleNeutralStyle();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onTriggerEmotion("blep", "Keyboard poke", 2400);
              }
            }}
            style={{ width: `${wingWidthPx}px` }}
            className={`relative flex h-[38px] cursor-grab items-center justify-center bg-notch px-1.5 text-notch-ink shadow-md transition-[width,transform] duration-300 ease-out active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              isRight
                ? "rounded-br-[16px] border-l border-notch-ink/10"
                : "rounded-bl-[16px] border-r border-notch-ink/10"
            }`}
          >
            {isRight ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 12 12"
                className="pointer-events-none absolute top-0 -right-3 h-3 w-3 text-notch"
              >
                <path d="M 0 0 L 0 12 C 0 5.4 5.4 0 12 0 Z" fill="currentColor" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 12 12"
                className="pointer-events-none absolute top-0 -left-3 h-3 w-3 text-notch"
              >
                <path d="M 12 0 L 12 12 C 12 5.4 6.6 0 0 0 Z" fill="currentColor" />
              </svg>
            )}

            <div className={isPressed ? "w-full scale-[0.95] transition-transform duration-100" : "w-full transition-transform duration-150"}>
              {isVintage ? (
                <VintageNotchFace emotion={emotion} gazeX={gaze.x} gazeY={gaze.y} isBlinking={isBlinking} />
              ) : (
                <NotchFace emotion={emotion} gazeX={gaze.x} gazeY={gaze.y} isBlinking={isBlinking} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}