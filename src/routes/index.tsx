import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NotchCompanion } from "@/components/NotchCompanion";
import { NookDrawer } from "@/components/NookDrawer";
import { useNook } from "@/hooks/use-nook";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nook — Living Notch & Focus" },
      {
        name: "description",
        content:
          "An interactive glass notch with a living companion, gesture-driven expressions, music reactions, and a colorful Pomodoro ring.",
      },
      { property: "og:title", content: "Nook — Living Notch & Focus" },
      {
        property: "og:description",
        content:
          "A balanced desktop notch companion with expressive sticker packs, focus sessions, music, and a sleek glass menu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  const state = useNook();
  const [open, setOpen] = useState(true);
  return (
    <div className="macos-wallpaper min-h-screen overflow-x-clip text-glass-text">
      <header className="fixed inset-x-0 top-0 z-20 flex h-[38px] items-center justify-between border-b border-glass-border bg-notch/35 px-4 text-[11px] backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <span className="font-semibold">Nook</span>
          <span className="hidden text-glass-muted md:inline">Desktop</span>
        </div>
        <Wifi className="h-3.5 w-3.5 text-glass-muted" />
      </header>
      <NotchCompanion state={state} expanded={open} onExpand={() => setOpen(true)} />
      <main className="relative z-30" aria-label="Nook menu">
        <div hidden={!open}>
          <NookDrawer state={state} onCollapse={() => setOpen(false)} />
        </div>
      </main>
      {!open && (
        <div className="relative z-30 flex justify-center pt-20">
          <Button
            variant="glass"
            size="sm"
            className="rounded-full bg-notch/50 backdrop-blur-xl"
            onClick={() => setOpen(true)}
          >
            <ChevronDown /> Open Nook
          </Button>
        </div>
      )}
    </div>
  );
}
