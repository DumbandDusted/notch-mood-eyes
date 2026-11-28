import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { NotchCompanion } from "@/components/NotchCompanion";
import { EMOTION_MAP, NOTCH_EMOTIONS, type NotchEmotionId } from "@/lib/notch-emotions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NotchPals — Interactive Notch Eyes Mock" },
      {
        name: "description",
        content: "Move your cursor, poke, double-click, hold, or rub the top notch to trigger expressive googly eyes and ambient rim auras.",
      },
      { property: "og:title", content: "NotchPals — Interactive Notch Eyes Mock" },
      {
        property: "og:description",
        content: "Move your cursor, poke, double-click, hold, or rub the top notch to trigger expressive googly eyes and ambient rim auras.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [neutralStyle, setNeutralStyle] = useState<"calm-round" | "calm-sleek">("calm-round");
  const [side, setSide] = useState<"right" | "left">("right");
  const [emotion, setEmotion] = useState<NotchEmotionId>("calm-round");
  const [pinned, setPinned] = useState(false);
  const [lastGesture, setLastGesture] = useState("Move your cursor across the screen");
  const revertTimerRef = useRef<number | null>(null);

  const clearRevert = useCallback(() => {
    if (revertTimerRef.current) {
      window.clearTimeout(revertTimerRef.current);
      revertTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearRevert, [clearRevert]);

  const handleTriggerEmotion = useCallback(
    (next: NotchEmotionId, gestureLabel: string, temporaryMs?: number) => {
      clearRevert();
      setPinned(false);
      setEmotion(next);
      setLastGesture(gestureLabel);
      if (temporaryMs) {
        revertTimerRef.current = window.setTimeout(() => {
          setEmotion(neutralStyle);
          setLastGesture("Tracking cursor");
        }, temporaryMs);
      }
    },
    [clearRevert, neutralStyle],
  );

  const handleToggleNeutralStyle = useCallback(() => {
    clearRevert();
    setPinned(false);
    setNeutralStyle((prev) => {
      const next = prev === "calm-round" ? "calm-sleek" : "calm-round";
      setEmotion(next);
      setLastGesture(`Switched neutral eyes to ${EMOTION_MAP[next].kaomoji}`);
      return next;
    });
  }, [clearRevert]);

  const handleSelectEmotion = (id: NotchEmotionId) => {
    clearRevert();
    if (id === "calm-round" || id === "calm-sleek") {
      setNeutralStyle(id);
      setPinned(false);
      setEmotion(id);
      setLastGesture("Tracking cursor");
      return;
    }
    setPinned(true);
    setEmotion(id);
    setLastGesture(`Previewing ${EMOTION_MAP[id].label} (pinned)`);
  };

  const active = EMOTION_MAP[emotion];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NotchCompanion
        emotion={emotion}
        side={side}
        locked={pinned}
        onTriggerEmotion={handleTriggerEmotion}
        onToggleNeutralStyle={handleToggleNeutralStyle}
      />

      <header className="h-[38px] border-b border-border/70 bg-card/70 backdrop-blur-md" aria-hidden="true" />

      <main className="mx-auto flex max-w-4xl flex-col gap-10 px-4 pt-12 pb-16 sm:px-6">
        <section className="flex flex-col items-center text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Notch Companion Mock
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Interact with the notch above
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            The center is the physical camera cutout (no screen pixels). The tiny companion lives in the screen wing right beside it—move your cursor, or click, double-click, triple-poke, hold, rub, or slide on the wing.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-full border border-border bg-card px-4 py-2 text-sm shadow-xs">
            <span className="font-mono font-semibold text-foreground">{active.kaomoji}</span>
            <span className="font-medium text-foreground">{active.label}</span>
            <span className="text-muted-foreground">·</span>
            <span className="font-mono text-xs text-muted-foreground">{lastGesture}</span>
            {pinned && (
              <button
                type="button"
                onClick={() => handleSelectEmotion(neutralStyle)}
                className="ml-1 rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Resume tracking
              </button>
            )}
          </div>
        </section>

        <section aria-labelledby="expressions-heading" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="expressions-heading" className="text-base font-semibold tracking-tight">
              Expressions &amp; Gestures
            </h2>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setSide((prev) => (prev === "right" ? "left" : "right"))}
                className="font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Wing: {side === "right" ? "Right" : "Left"}
              </button>
              <button
                type="button"
                onClick={handleToggleNeutralStyle}
                className="font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Neutral: {EMOTION_MAP[neutralStyle].kaomoji}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {NOTCH_EMOTIONS.map((item) => {
              const isActive = emotion === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectEmotion(item.id)}
                  aria-pressed={isActive}
                  className={`flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-colors ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-card-foreground hover:bg-accent"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-mono text-base font-semibold">{item.kaomoji}</span>
                    <span
                      className={`font-mono text-[11px] ${
                        isActive ? "text-primary-foreground/80" : "text-muted-foreground"
                      }`}
                    >
                      {item.gestureHint}
                    </span>
                  </div>
                  <span className="text-sm font-semibold">{item.label}</span>
                  <span
                    className={`text-xs leading-relaxed ${
                      isActive ? "text-primary-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    {item.description}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
