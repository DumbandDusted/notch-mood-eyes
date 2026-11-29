import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, Wifi } from "lucide-react";
import { NotchCompanion } from "@/components/NotchCompanion";
import { NookDrawer } from "@/components/NookDrawer";
import { VintageNotchFace } from "@/components/VintageNotchFace";
import { NotchFace } from "@/components/NotchFace";
import { NOTCH_EMOTIONS, type NotchEmotionId } from "@/lib/notch-emotions";
import { getPackEmotion, NOTCH_PACKS, PACK_MAP, type NotchPackId } from "@/lib/notch-packs";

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
  const [packId, setPackId] = useState<NotchPackId>("vintage-rubberhose");
  const [neutralStyle, setNeutralStyle] = useState<"calm-round" | "calm-sleek">("calm-round");
  const [side, setSide] = useState<"right" | "left">("right");
  const [emotion, setEmotion] = useState<NotchEmotionId>("calm-round");
  const [pinned, setPinned] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [lastGesture, setLastGesture] = useState("Move your cursor across the screen");
  const revertTimerRef = useRef<number | null>(null);

  const clearRevert = useCallback(() => {
    if (revertTimerRef.current) {
      window.clearTimeout(revertTimerRef.current);
      revertTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearRevert, [clearRevert]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onMove = (e: PointerEvent) => {
      const nx = Math.max(-1, Math.min(1, (e.clientX - window.innerWidth / 2) / (window.innerWidth * 0.4)));
      const ny = Math.max(-0.5, Math.min(1, (e.clientY - 24) / (window.innerHeight * 0.45)));
      setGaze({ x: nx, y: ny });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    let t1 = 0;
    let t2 = 0;
    const loop = () => {
      t1 = window.setTimeout(() => {
        setIsBlinking(true);
        t2 = window.setTimeout(() => {
          setIsBlinking(false);
          loop();
        }, 130);
      }, 2800 + Math.random() * 2400);
    };
    loop();
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [drawerOpen]);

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
      setLastGesture(`Switched neutral look to ${getPackEmotion(packId, next).kaomoji}`);
      return next;
    });
  }, [clearRevert, packId]);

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
    setLastGesture(`Previewing ${getPackEmotion(packId, id).label} (pinned)`);
  };

  const activePack = PACK_MAP[packId];
  const active = getPackEmotion(packId, emotion);

  return (
    <div className="macos-wallpaper min-h-screen overflow-x-clip text-glass-text">
      {/* Translucent macOS Menu Bar */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-[38px] items-center justify-between border-b border-glass-border bg-notch/45 px-4 text-xs font-medium text-glass-text/90 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <span className="font-semibold tracking-tight">Nook</span>
          <span className="hidden text-glass-muted sm:inline">File</span>
          <span className="hidden text-glass-muted sm:inline">Edit</span>
          <span className="hidden text-glass-muted sm:inline">View</span>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-glass-text/85">
          <Wifi className="h-3.5 w-3.5 opacity-80" />
          <span className="font-mono tabular-nums">Sun 29 Nov  10:58 PM</span>
        </div>
      </header>

      {/* Either Expanded macOS Liquid Glass Nook Drawer OR Collapsed Physical Notch + Side Wing */}
      {drawerOpen ? (
        <div className="sticky top-0 z-40">
          <NookDrawer
            side={side}
            onCollapse={() => setDrawerOpen(false)}
            wingSlot={
              <button
                type="button"
                onClick={() => handleTriggerEmotion("blep", "Poked companion in notch", 2400)}
                aria-label={`Notch companion showing ${active.label}`}
                className="flex h-[34px] w-[72px] items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95"
              >
                {packId === "vintage-rubberhose" ? (
                  <VintageNotchFace emotion={emotion} gazeX={gaze.x} gazeY={gaze.y} isBlinking={isBlinking} />
                ) : (
                  <NotchFace emotion={emotion} gazeX={gaze.x} gazeY={gaze.y} isBlinking={isBlinking} />
                )}
              </button>
            }
          />
        </div>
      ) : (
        <NotchCompanion
          packId={packId}
          emotion={emotion}
          side={side}
          locked={pinned}
          onTriggerEmotion={handleTriggerEmotion}
          onToggleNeutralStyle={handleToggleNeutralStyle}
        />
      )}

      <main className={`mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16 sm:px-6 ${drawerOpen ? "pt-8" : "pt-20"}`}>
        <section className="flex flex-col items-center text-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-glass-border bg-notch/55 px-4 py-2 text-xs backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setDrawerOpen((o) => !o)}
              className="inline-flex items-center gap-1 rounded-full bg-glass-text/14 px-2.5 py-0.5 font-medium text-glass-text transition-colors hover:bg-glass-text/22"
            >
              <ChevronDown className={`h-3 w-3 transition-transform ${drawerOpen ? "rotate-180" : ""}`} />
              {drawerOpen ? "Collapse Nook" : "Expand Nook Drawer"}
            </button>
            <span className="text-glass-muted">·</span>
            <span className="font-mono font-semibold text-glass-text">{active.kaomoji}</span>
            <span className="font-medium text-glass-text">{active.label}</span>
            <span className="text-glass-muted">·</span>
            <span className="font-mono text-glass-muted">{lastGesture}</span>
            {pinned && (
              <button
                type="button"
                onClick={() => handleSelectEmotion(neutralStyle)}
                className="ml-1 rounded-full bg-glass-text px-2.5 py-0.5 text-[11px] font-medium text-notch transition-opacity hover:opacity-90"
              >
                Resume tracking
              </button>
            )}
          </div>
        </section>

        <section aria-labelledby="packs-heading" className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="packs-heading" className="text-sm font-semibold tracking-tight text-glass-text">
              Companion Pack
            </h2>
            <span className="font-mono text-xs text-glass-muted">
              Active: {activePack.name} ({activePack.era})
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {NOTCH_PACKS.map((pack) => {
              const selected = pack.id === packId;
              return (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => {
                    setPackId(pack.id);
                    setLastGesture(`Loaded ${pack.name} pack`);
                  }}
                  aria-pressed={selected}
                  className={`flex flex-col items-start gap-1.5 rounded-[20px] border p-4 text-left backdrop-blur-xl transition-all ${
                    selected
                      ? "border-glass-text/35 bg-glass-text/16 text-glass-text shadow-[inset_0_1px_0_oklch(1_0_0/0.2)]"
                      : "border-glass-border bg-notch/40 text-glass-text/85 hover:bg-notch/55"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{pack.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1" aria-hidden="true">
                        {pack.swatches.map((color, idx) => (
                          <span
                            key={idx}
                            className="h-2.5 w-2.5 rounded-full ring-1 ring-glass-text/25"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </span>
                      <span className="font-mono text-[11px] text-glass-muted">
                        {pack.era}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs leading-relaxed text-glass-muted">
                    {pack.tagline}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="expressions-heading" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="expressions-heading" className="text-sm font-semibold tracking-tight text-glass-text">
              Expressions &amp; Gestures
            </h2>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setSide((prev) => (prev === "right" ? "left" : "right"))}
                className="font-mono text-xs text-glass-muted underline-offset-4 hover:text-glass-text hover:underline"
              >
                Wing: {side === "right" ? "Right" : "Left"}
              </button>
              <button
                type="button"
                onClick={handleToggleNeutralStyle}
                className="font-mono text-xs text-glass-muted underline-offset-4 hover:text-glass-text hover:underline"
              >
                Neutral: {getPackEmotion(packId, neutralStyle).kaomoji}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {NOTCH_EMOTIONS.map((item) => {
              const packItem = getPackEmotion(packId, item.id);
              const isActive = emotion === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectEmotion(item.id)}
                  aria-pressed={isActive}
                  className={`flex flex-col items-start gap-1.5 rounded-[18px] border p-3.5 text-left backdrop-blur-xl transition-all ${
                    isActive
                      ? "border-glass-text/35 bg-glass-text/16 text-glass-text shadow-[inset_0_1px_0_oklch(1_0_0/0.2)]"
                      : "border-glass-border bg-notch/40 text-glass-text/85 hover:bg-notch/55"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-mono text-base font-semibold">{packItem.kaomoji}</span>
                    <span className="font-mono text-[11px] text-glass-muted">
                      {packItem.gestureHint}
                    </span>
                  </div>
                  <span className="text-sm font-semibold">{packItem.label}</span>
                  <span className="text-xs leading-relaxed text-glass-muted">
                    {packItem.description}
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
