import { ArrowLeftRight, BookOpen, Check, Layers, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { NotchFace } from "@/components/NotchFace";
import { VintageNotchFace } from "@/components/VintageNotchFace";
import { NOTCH_EMOTIONS } from "@/lib/notch-emotions";
import { getPackEmotion, NOTCH_PACKS } from "@/lib/notch-packs";
import { GESTURES } from "@/lib/nook-state";
import type { NookState } from "@/hooks/use-nook";

export function NookControls({
  state,
  panel,
  setPanel,
  trayOnly = false,
}: {
  state: NookState;
  panel: "guide" | "packs" | null;
  setPanel: (panel: "guide" | "packs" | null) => void;
  trayOnly?: boolean;
}) {
  return (
    <>
      {!trayOnly && (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="glass"
            size="sm"
            aria-expanded={panel === "guide"}
            onClick={() => setPanel(panel === "guide" ? null : "guide")}
          >
            <BookOpen /> Emotions
          </Button>
          <Button
            variant="glass"
            size="sm"
            aria-expanded={panel === "packs"}
            onClick={() => setPanel(panel === "packs" ? null : "packs")}
          >
            <Layers /> Packs
          </Button>
          <Button
            variant="glass"
            size="icon"
            className="h-8 w-8"
            title="Swap companion side"
            aria-label="Swap companion side"
            onClick={() => state.setSide(state.side === "right" ? "left" : "right")}
          >
            <ArrowLeftRight />
          </Button>
          {state.pinned && (
            <Button variant="glass" size="sm" onClick={state.resume}>
              Resume reactions
            </Button>
          )}
        </div>
      )}
      {trayOnly && panel && (
        <section
          className="nook-control-tray mt-3 border-y border-glass-border py-4"
          aria-label={panel === "guide" ? "Emotions guide" : "Sticker packs"}
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold">
              {panel === "guide" ? "Emotions & gestures" : "Sticker packs"}
            </h2>
            <Button
              variant="glass"
              size="icon"
              className="h-7 w-7"
              aria-label="Close controls"
              onClick={() => setPanel(null)}
            >
              <X />
            </Button>
          </div>
          {panel === "packs" ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {NOTCH_PACKS.map((pack) => (
                <Button
                  key={pack.id}
                  variant="glass"
                  aria-pressed={state.packId === pack.id}
                  className={`h-auto min-h-20 justify-start whitespace-normal p-3 text-left ${state.packId === pack.id ? "border-aura-shock/60 bg-glass-text/12" : ""}`}
                  onClick={() => state.setPackId(pack.id)}
                >
                  <span className="nook-expression-preview flex h-10 w-16 shrink-0 items-center justify-center rounded-lg bg-notch">
                    {pack.id === "vintage-rubberhose" ? (
                      <VintageNotchFace
                        emotion="calm-round"
                        gazeX={0}
                        gazeY={0}
                        isBlinking={false}
                      />
                    ) : (
                      <NotchFace emotion="calm-round" gazeX={0} gazeY={0} isBlinking={false} />
                    )}
                  </span>
                  <span className="flex-1">
                    <span className="block text-xs font-semibold">{pack.name}</span>
                    <span className="text-[10px] text-glass-muted">{pack.era}</span>
                  </span>
                  {state.packId === pack.id && <Check />}
                </Button>
              ))}
            </div>
          ) : (
            <>
              <div className="mb-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
                {GESTURES.map((gesture) => (
                  <div key={gesture.id}>
                    <p className="text-[11px] font-medium">{gesture.label}</p>
                    <p className="mt-0.5 text-[10px] text-glass-muted">{gesture.detail}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {NOTCH_EMOTIONS.map((item) => {
                  const expression = getPackEmotion(state.packId, item.id);
                  return (
                    <Button
                      key={item.id}
                      variant="glass"
                      aria-pressed={state.emotion === item.id}
                      onClick={() => state.pin(item.id)}
                      className={`h-auto flex-col gap-1 whitespace-normal px-1 py-2 ${state.emotion === item.id ? "border-aura-shock/60 bg-glass-text/12" : ""}`}
                    >
                      <span className="nook-expression-preview flex h-9 w-16 items-center justify-center rounded-lg bg-notch">
                        {state.packId === "vintage-rubberhose" ? (
                          <VintageNotchFace
                            emotion={item.id}
                            gazeX={0}
                            gazeY={0}
                            isBlinking={false}
                          />
                        ) : (
                          <NotchFace emotion={item.id} gazeX={0} gazeY={0} isBlinking={false} />
                        )}
                      </span>
                      <span className="text-center text-[10px]">{expression.label}</span>
                    </Button>
                  );
                })}
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-glass-muted">
                <label htmlFor="fast-cycle">
                  Passive cycle · {state.previewCycle ? "20 seconds preview" : "20 minutes"}
                </label>
                <Switch
                  id="fast-cycle"
                  checked={state.previewCycle}
                  onCheckedChange={state.setPreviewCycle}
                />
              </div>
            </>
          )}
        </section>
      )}
    </>
  );
}
