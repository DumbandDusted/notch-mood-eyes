import { useState, type ReactNode } from "react";
import {
  AlignLeft,
  Calendar,
  Check,
  ChevronUp,
  ExternalLink,
  Inbox,
  LayoutGrid,
  Music2,
  Pause,
  Play,
  Plus,
  Shuffle,
  SkipBack,
  SkipForward,
  Sparkles,
} from "lucide-react";
import { NookFocusCard } from "@/components/NookFocusCard";

type NookTab = "nook" | "music" | "calendar" | "tray" | "prompter" | "agents";

interface TodoItem {
  id: string;
  text: string;
  done: boolean;
}

const INITIAL_TODOS: TodoItem[] = [
  { id: "1", text: "Ship the v2 ring", done: false },
  { id: "2", text: "Review spec D7", done: false },
  { id: "3", text: "Instrument idle CPU", done: false },
  { id: "4", text: "Tag v2-phase-1", done: false },
  { id: "5", text: "Physical-screen pass", done: false },
];

const TABS: readonly { id: NookTab; label: string; icon: typeof LayoutGrid }[] = [
  { id: "nook", label: "Nook", icon: LayoutGrid },
  { id: "music", label: "Music", icon: Music2 },
  { id: "calendar", label: "Calendar", icon: Calendar },
  { id: "tray", label: "Tray", icon: Inbox },
  { id: "prompter", label: "Prompter", icon: AlignLeft },
  { id: "agents", label: "Agents", icon: Sparkles },
];

interface NookDrawerProps {
  onCollapse: () => void;
  wingSlot: ReactNode;
  side: "right" | "left";
}

export function NookDrawer({ onCollapse, wingSlot, side }: NookDrawerProps) {
  const [activeTab, setActiveTab] = useState<NookTab>("nook");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [todos, setTodos] = useState<TodoItem[]>(INITIAL_TODOS);
  const [newTodo, setNewTodo] = useState("");
  const [addingTodo, setAddingTodo] = useState(false);

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTodo.trim();
    if (!trimmed) return;
    setTodos((prev) => [{ id: String(Date.now()), text: trimmed, done: false }, ...prev]);
    setNewTodo("");
    setAddingTodo(false);
  };

  const remainingCount = todos.filter((t) => !t.done).length;

  return (
    <div className="relative mx-auto w-[calc(100%-40px)] max-w-[784px] pt-0">
      {/* Concave jet-black shoulder fillets connecting the drawer to the physical top screen bezel */}
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        className="pointer-events-none absolute top-0 -left-[18px] h-[18px] w-[18px] text-notch"
      >
        <path d="M 18 0 L 18 18 C 18 8.1 9.9 0 0 0 Z" fill="currentColor" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        className="pointer-events-none absolute top-0 -right-[18px] h-[18px] w-[18px] text-notch"
      >
        <path d="M 0 0 L 0 18 C 0 8.1 8.1 0 18 0 Z" fill="currentColor" />
      </svg>

      <div className="nook-notch-glass relative overflow-hidden rounded-b-[32px] text-glass-text">
        {/* Pure jet-black top 38px band hiding the physical hardware camera cutout */}
        <div className="relative flex h-[38px] items-center justify-center px-5">
          {/* Center physical hardware notch dead-zone (camera lens only, no screen pixels) */}
          <div
            aria-hidden="true"
            className="flex h-full w-[144px] items-center justify-center sm:w-[164px]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-notch-ink/10 ring-1 ring-notch-ink/15" />
          </div>

          {/* Animated companion sits strictly in the screen area beside the center camera cutout */}
          <div
            className={`absolute top-0 flex h-[38px] items-center ${
              side === "right" ? "left-[calc(50%+86px)]" : "right-[calc(50%+86px)]"
            }`}
          >
            {wingSlot}
          </div>

          <button
            type="button"
            onClick={onCollapse}
            aria-label="Collapse Nook drawer to notch"
            className="absolute right-4 inline-flex items-center gap-1 rounded-full bg-glass-text/8 px-2.5 py-1 text-[10px] font-medium text-glass-muted transition-colors hover:bg-glass-text/16 hover:text-glass-text"
          >
            <ChevronUp className="h-3 w-3" />
            <span className="hidden sm:inline">Collapse</span>
          </button>
        </div>

        {/* Smooth black-to-glass content area */}
        <div className="px-4 pt-2 pb-3.5 sm:px-5">
          {activeTab === "nook" ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-[206px_1fr_214px]">
              {/* Left Column: Music Player */}
              <div className="nook-glass-card flex flex-col justify-between gap-3 rounded-[20px] p-3.5">
                <div className="flex items-start gap-3">
                  <div
                    className="relative h-16 w-16 shrink-0 rounded-[14px] shadow-md"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--macos-pink) 0%, var(--macos-magenta) 100%)",
                    }}
                  >
                    <span className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-macos-coral text-glass-text shadow-sm ring-2 ring-notch/60">
                      <Music2 className="h-2.5 w-2.5" />
                    </span>
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <p className="truncate text-xs font-semibold text-glass-text">
                      {isPlaying ? "Midnight Glass" : "Not playing"}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-glass-muted">
                      {isPlaying ? "Nook Radio · Lo-fi" : "Apple Music"}
                    </p>
                  </div>
                </div>

                {/* Equalizer pill */}
                <div className="flex h-7 items-center justify-center gap-1.5 rounded-full bg-notch/35 px-3">
                  {[0, 1, 2, 3, 4].map((bar) => (
                    <span
                      key={bar}
                      className={`w-[3px] rounded-full bg-glass-text/55 transition-all ${
                        isPlaying ? "h-4 animate-nook-eq bg-macos-pink" : "h-2.5"
                      }`}
                      style={isPlaying ? { animationDelay: `${bar * 0.12}s` } : undefined}
                    />
                  ))}
                </div>

                {/* Transport controls */}
                <div className="flex items-center justify-center gap-3 rounded-full bg-glass-text/6 py-1.5">
                  <button
                    type="button"
                    aria-label="Previous track"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-glass-muted transition-colors hover:bg-glass-text/10 hover:text-glass-text"
                  >
                    <SkipBack className="h-3.5 w-3.5 fill-current" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? "Pause music" : "Play music"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-glass-text text-notch shadow-sm transition-transform hover:scale-105 active:scale-95"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Next track"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-glass-muted transition-colors hover:bg-glass-text/10 hover:text-glass-text"
                  >
                    <SkipForward className="h-3.5 w-3.5 fill-current" />
                  </button>
                </div>

                {/* Shuffle + Open micro-pills */}
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsShuffle((s) => !s)}
                    aria-pressed={isShuffle}
                    className={`inline-flex h-7 items-center justify-center gap-1.5 rounded-full text-[11px] font-medium transition-colors ${
                      isShuffle
                        ? "bg-glass-text/18 text-glass-text"
                        : "bg-glass-text/7 text-glass-muted hover:bg-glass-text/12 hover:text-glass-text"
                    }`}
                  >
                    <Shuffle className="h-3 w-3" />
                    Shuffle
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-7 items-center justify-center gap-1.5 rounded-full bg-glass-text/7 text-[11px] font-medium text-glass-muted transition-colors hover:bg-glass-text/12 hover:text-glass-text"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Open
                  </button>
                </div>
              </div>

              {/* Center Column: Telemetry + Focus Timer */}
              <NookFocusCard />

              {/* Right Column: To-dos */}
              <div className="nook-glass-card flex flex-col justify-between rounded-[20px] p-3.5">
                <div>
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-glass-text">To-dos</span>
                    <span className="rounded-full bg-glass-text/10 px-2 py-0.5 font-mono text-[10px] tabular-nums text-glass-muted">
                      {remainingCount}
                    </span>
                  </div>
                  <ul className="space-y-1">
                    {todos.slice(0, 5).map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => toggleTodo(item.id)}
                          className="group flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors hover:bg-glass-text/8"
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              item.done
                                ? "border-macos-emerald bg-macos-emerald text-notch"
                                : "border-glass-text/30 group-hover:border-glass-text/60"
                            }`}
                          >
                            {item.done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                          </span>
                          <span
                            className={`truncate ${
                              item.done ? "text-glass-muted/60 line-through" : "text-glass-text/90"
                            }`}
                          >
                            {item.text}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {addingTodo ? (
                  <form onSubmit={handleAddTodo} className="mt-2 flex items-center gap-1.5">
                    <input
                      type="text"
                      value={newTodo}
                      onChange={(e) => setNewTodo(e.target.value)}
                      placeholder="New task…"
                      autoFocus
                      className="h-7 w-full rounded-full border border-glass-border bg-notch/50 px-2.5 text-xs text-glass-text placeholder:text-glass-muted/60 focus:outline-none focus:ring-1 focus:ring-macos-amber"
                    />
                    <button
                      type="submit"
                      className="inline-flex h-7 shrink-0 items-center justify-center rounded-full bg-macos-amber px-2.5 text-[11px] font-semibold text-notch"
                    >
                      Add
                    </button>
                  </form>
                ) : (
                  <button
                    type="button"
                    onClick={() => setAddingTodo(true)}
                    className="mt-2 inline-flex h-7 w-full items-center justify-center gap-1.5 rounded-full bg-glass-text/7 text-[11px] font-medium text-macos-amber transition-colors hover:bg-glass-text/12"
                  >
                    <Plus className="h-3 w-3" />
                    Add a task
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="nook-glass-card flex h-[238px] flex-col items-center justify-center rounded-[20px] text-center">
              <p className="text-sm font-semibold capitalize text-glass-text">{activeTab}</p>
              <p className="mt-1 max-w-xs text-xs text-glass-muted">
                Frontend preview tab — switch back to Nook for the full Liquid Glass notch dashboard.
              </p>
            </div>
          )}

          {/* Bottom Liquid Glass Navigation Capsule */}
          <nav
            aria-label="Nook sections"
            className="mt-3 flex justify-center overflow-x-auto"
          >
            <div className="inline-flex items-center gap-1 rounded-full border border-glass-border bg-notch/45 p-1">
              {TABS.map(({ id, label, icon: Icon }) => {
                const selected = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    aria-current={selected ? "page" : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-all ${
                      selected
                        ? "bg-glass-text/16 text-glass-text shadow-[inset_0_1px_0_oklch(1_0_0/0.18)]"
                        : "text-glass-muted hover:bg-glass-text/8 hover:text-glass-text"
                    }`}
                  >
                    <Icon className="h-3 w-3 opacity-80" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}