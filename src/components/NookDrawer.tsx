import { useState } from "react";
import {
  AlignLeft,
  Calendar,
  Check,
  ChevronUp,
  Cpu,
  Inbox,
  LayoutGrid,
  Music2,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { NookFocusCard } from "@/components/NookFocusCard";
import { NookControls } from "@/components/NookControls";
import { NookMusic, useMockMusic } from "@/components/NookMusic";
import { AgentsView, CalendarView, PrompterView, TrayView } from "@/components/NookViews";
import type { NookState } from "@/hooks/use-nook";

const TABS = [
  { id: "nook", label: "Nook", icon: LayoutGrid },
  { id: "music", label: "Music", icon: Music2 },
  { id: "calendar", label: "Calendar", icon: Calendar },
  { id: "tray", label: "Tray", icon: Inbox },
  { id: "prompter", label: "Prompter", icon: AlignLeft },
  { id: "agents", label: "Agents", icon: Sparkles },
] as const;
type NookTab = (typeof TABS)[number]["id"];

export function NookDrawer({ state, onCollapse }: { state: NookState; onCollapse: () => void }) {
  const [activeTab, setActiveTab] = useState<NookTab>("nook");
  const [panel, setPanel] = useState<"guide" | "packs" | null>(null);
  const [simulator, setSimulator] = useState(false);
  const [todos, setTodos] = useState([
    { id: 1, text: "Finish the little details", done: false },
    { id: 2, text: "A moment of deep focus", done: false },
    { id: 3, text: "Take a proper break", done: false },
  ]);
  const [task, setTask] = useState("");
  const player = useMockMusic(state.music);
  return (
    <div className="relative mx-auto w-[calc(100%-40px)] max-w-[840px]">
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        className="pointer-events-none absolute -left-[18px] top-0 h-[18px] w-[18px] text-notch"
      >
        <path d="M18 0 V18 C18 8 10 0 0 0Z" fill="currentColor" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        className="pointer-events-none absolute -right-[18px] top-0 h-[18px] w-[18px] text-notch"
      >
        <path d="M0 0 V18 C0 8 8 0 18 0Z" fill="currentColor" />
      </svg>
      <div className="nook-notch-glass overflow-hidden rounded-b-[32px] text-glass-text">
        <div className="h-12" aria-hidden="true" />
        <div className="px-4 pb-4 sm:px-5">
          <div className="flex items-center justify-between gap-2">
            <NookControls state={state} panel={panel} setPanel={setPanel} />
            <Button
              variant="glass"
              size="icon"
              className="h-8 w-8 shrink-0 rounded-full"
              aria-label="Collapse Nook drawer to notch"
              title="Collapse"
              onClick={onCollapse}
            >
              <ChevronUp />
            </Button>
          </div>
          {/* The control tray spans the menu, not the header action row. */}
          {panel && (
            <div className="contents">
              <NookControlsTray state={state} panel={panel} setPanel={setPanel} />
            </div>
          )}
          <div className="mt-4">
            <section hidden={activeTab !== "nook"} aria-label="Nook dashboard">
              <div className="nook-dashboard-grid grid gap-3">
                <NookMusic state={state} player={player} />
                <NookFocusCard state={state} />
                <div className="nook-glass-card flex flex-col rounded-[18px] p-4">
                  <div className="mb-3 flex justify-between">
                    <h2 className="text-xs font-semibold">To-dos</h2>
                    <span className="font-mono text-[10px] text-glass-muted">
                      {todos.filter((todo) => !todo.done).length}
                    </span>
                  </div>
                  <ul className="flex-1 space-y-1">
                    {todos.map((todo) => (
                      <li key={todo.id} className="flex items-center gap-1">
                        <Button
                          variant="glass"
                          className="h-auto min-h-9 min-w-0 flex-1 justify-start whitespace-normal border-transparent bg-transparent p-1 text-left text-[11px]"
                          aria-pressed={todo.done}
                          onClick={() => {
                            setTodos(
                              todos.map((item) =>
                                item.id === todo.id ? { ...item, done: !item.done } : item,
                              ),
                            );
                            if (!todo.done) state.react("crown", "Task complete!");
                          }}
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${todo.done ? "border-macos-emerald bg-macos-emerald text-notch" : "border-glass-text/30"}`}
                          >
                            {todo.done && <Check className="h-3 w-3" />}
                          </span>
                          <span className={todo.done ? "text-glass-muted line-through" : ""}>
                            {todo.text}
                          </span>
                        </Button>
                        <Button
                          variant="glass"
                          size="icon"
                          className="h-6 w-6 shrink-0 border-transparent bg-transparent text-glass-muted"
                          aria-label={`Delete task ${todo.text}`}
                          onClick={() => setTodos(todos.filter((item) => item.id !== todo.id))}
                        >
                          <Trash2 />
                        </Button>
                      </li>
                    ))}
                  </ul>
                  <form
                    className="mt-3 flex gap-1.5"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!task.trim()) return;
                      setTodos([...todos, { id: Date.now(), text: task.trim(), done: false }]);
                      setTask("");
                    }}
                  >
                    <input
                      aria-label="New task"
                      className="nook-input w-full min-w-0"
                      placeholder="Add a task…"
                      value={task}
                      onChange={(e) => setTask(e.target.value)}
                    />
                    <Button
                      variant="glass"
                      size="icon"
                      className="h-8 w-8 shrink-0 text-macos-amber"
                      aria-label="Add task"
                      type="submit"
                    >
                      <Plus />
                    </Button>
                  </form>
                </div>
              </div>
            </section>
            <section hidden={activeTab !== "music"} aria-label="Music player">
              <NookMusic state={state} player={player} expanded />
            </section>
            <section hidden={activeTab !== "calendar"} className="nook-view" aria-label="Calendar">
              <CalendarView state={state} />
            </section>
            <section hidden={activeTab !== "tray"} className="nook-view" aria-label="Tray">
              <TrayView />
            </section>
            <section hidden={activeTab !== "prompter"} className="nook-view" aria-label="Prompter">
              <PrompterView />
            </section>
            <section hidden={activeTab !== "agents"} className="nook-view" aria-label="Agents">
              <AgentsView state={state} />
            </section>
          </div>
          <nav
            aria-label="Nook sections"
            className="nook-dock mt-4 flex items-center justify-between gap-1 rounded-full border border-glass-border bg-notch/70 p-1"
          >
            {TABS.map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant="glass"
                className={`nook-dock-tab h-9 flex-1 rounded-full border-transparent bg-transparent px-2 text-[11px] ${activeTab === id ? "nook-dock-active" : "text-glass-muted"}`}
                aria-current={activeTab === id ? "page" : undefined}
                title={label}
                onClick={() => setActiveTab(id)}
              >
                <Icon />
                <span>{label}</span>
              </Button>
            ))}
          </nav>
          <div className="mt-3 flex items-center justify-between gap-2 text-[10px] text-glass-muted">
            <span className="min-w-0 truncate" aria-live="polite">
              {state.reactionLabel}
            </span>
            <Button
              variant="glass"
              size="sm"
              className="h-6 shrink-0 border-0 bg-transparent px-1 text-[10px] text-glass-muted"
              aria-expanded={simulator}
              onClick={() => setSimulator(!simulator)}
            >
              <Cpu /> Mac states · demo
            </Button>
          </div>
          {simulator && (
            <section
              aria-label="Mac state simulator"
              className="mt-3 border-t border-glass-border pt-3"
            >
              <div className="grid grid-cols-2 gap-4">
                <label className="text-[11px] text-glass-muted">
                  CPU load · {state.cpu}%
                  <input
                    type="range"
                    aria-label="Simulated CPU load"
                    min={0}
                    max={100}
                    className="nook-range mt-2 w-full"
                    value={state.cpu}
                    onChange={(e) => state.setCpu(Number(e.target.value))}
                  />
                </label>
                <label className="text-[11px] text-glass-muted">
                  Battery · {state.battery}%
                  <input
                    type="range"
                    aria-label="Simulated battery level"
                    min={0}
                    max={100}
                    className="nook-range mt-2 w-full"
                    value={state.battery}
                    onChange={(e) => state.setBattery(Number(e.target.value))}
                  />
                </label>
                <label
                  className="flex items-center justify-between gap-2 text-[11px] text-glass-muted"
                  htmlFor="charging"
                >
                  Charger connected
                  <Switch
                    id="charging"
                    checked={state.charging}
                    onCheckedChange={state.setCharging}
                  />
                </label>
                <label
                  className="flex items-center justify-between gap-2 text-[11px] text-glass-muted"
                  htmlFor="calculator"
                >
                  Calculator open
                  <Switch
                    id="calculator"
                    checked={state.calculator}
                    onCheckedChange={state.setCalculator}
                  />
                </label>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  variant="glass"
                  size="sm"
                  onClick={() => state.react("shock", "A meeting in two minutes!")}
                >
                  Meeting soon
                </Button>
                <Button
                  variant="glass"
                  size="sm"
                  onClick={() => state.react("crying", "Wi-Fi went away…")}
                >
                  Wi-Fi lost
                </Button>
                <Button
                  variant="glass"
                  size="sm"
                  onClick={() => state.react("hearts", "Welcome back!")}
                >
                  Welcome back
                </Button>
                <Button
                  variant="glass"
                  size="sm"
                  onClick={() => {
                    state.setCpu(28);
                    state.setBattery(61);
                    state.setCharging(false);
                    state.setCalculator(false);
                    state.resume();
                  }}
                >
                  Reset states
                </Button>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function NookControlsTray(props: {
  state: NookState;
  panel: "guide" | "packs";
  setPanel: (panel: "guide" | "packs" | null) => void;
}) {
  return <NookControls {...props} trayOnly />;
}
