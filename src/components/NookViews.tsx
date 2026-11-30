import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  File,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { NookState } from "@/hooks/use-nook";

export function CalendarView({ state }: { state: NookState }) {
  const [month, setMonth] = useState(new Date(2026, 10, 1));
  const [day, setDay] = useState(30);
  const [events, setEvents] = useState([
    { id: 1, date: "2026-10-30", time: "09:00", text: "Deep work", type: "focus" },
    { id: 2, date: "2026-10-30", time: "11:00", text: "Design review", type: "meeting" },
  ]);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [time, setTime] = useState("14:00");
  const dateKey = `${month.getFullYear()}-${month.getMonth()}-${day}`;
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const offset = (month.getDay() + 6) % 7;
  const move = (direction: number) => {
    setMonth(new Date(month.getFullYear(), month.getMonth() + direction, 1));
    setDay(1);
  };
  return (
    <div className="grid gap-5 sm:grid-cols-[1fr_1fr]">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold">
            {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </h2>
          <div className="flex gap-1">
            <Button
              variant="glass"
              size="icon"
              aria-label="Previous month"
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </Button>
            <Button variant="glass" size="icon" aria-label="Next month" onClick={() => move(1)}>
              <ChevronRight />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {["M", "T", "W", "T", "F", "S", "S"].map((label, i) => (
            <span key={i} className="py-1 text-[10px] text-glass-muted">
              {label}
            </span>
          ))}
          {Array.from({ length: offset }, (_, i) => (
            <span key={`space-${i}`} />
          ))}
          {Array.from({ length: days }, (_, i) => (
            <Button
              key={i}
              variant="glass"
              className={`h-8 w-full border-transparent p-0 text-[11px] ${day === i + 1 ? "bg-glass-text text-notch hover:bg-glass-text/90 hover:text-notch" : "bg-transparent"}`}
              aria-label={`Select ${month.toLocaleDateString("en-US", { month: "long" })} ${i + 1}`}
              aria-pressed={day === i + 1}
              onClick={() => setDay(i + 1)}
            >
              {i + 1}
            </Button>
          ))}
        </div>
      </div>
      <div className="border-glass-border sm:border-l sm:pl-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xs font-semibold">
            {month.toLocaleDateString("en-US", { month: "short" })} {day} · Agenda
          </h3>
          <Button
            variant="glass"
            size="icon"
            aria-label="Add calendar event"
            onClick={() => setAdding(!adding)}
          >
            <Plus />
          </Button>
        </div>
        <div className="space-y-2">
          {events
            .filter((event) => event.date === dateKey)
            .sort((a, b) => a.time.localeCompare(b.time))
            .map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-3 border-l-2 border-macos-emerald bg-glass-text/5 p-3"
              >
                <span className="font-mono text-[10px] text-glass-muted">{event.time}</span>
                <span className="flex-1 text-xs">{event.text}</span>
                <Button
                  variant="glass"
                  size="icon"
                  className="h-6 w-6"
                  aria-label={`Delete event ${event.text}`}
                  onClick={() => setEvents(events.filter((item) => item.id !== event.id))}
                >
                  <Trash2 />
                </Button>
              </div>
            ))}
          {!events.some((event) => event.date === dateKey) && (
            <div className="flex flex-col items-center gap-2 py-8 text-glass-muted">
              <CalendarDays className="h-6 w-6" />
              <span className="text-xs">A little breathing room.</span>
            </div>
          )}
        </div>
        {adding && (
          <form
            className="mt-3 flex flex-wrap gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) return;
              setEvents([
                ...events,
                { id: Date.now(), date: dateKey, time, text: name.trim(), type: "meeting" },
              ]);
              setName("");
              setAdding(false);
            }}
          >
            <input
              required
              aria-label="Event name"
              className="nook-input flex-1"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Event name"
            />
            <input
              required
              aria-label="Event time"
              type="time"
              className="nook-input"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
            <Button variant="glass" size="sm" type="submit">
              <Check /> Save
            </Button>
          </form>
        )}
        <Button
          variant="glass"
          size="sm"
          className="mt-4 w-full"
          onClick={() => {
            if (!state.running) state.toggleTimer();
          }}
        >
          <Play /> {state.running ? "Focus in progress" : "Start a focus session"}
        </Button>
      </div>
    </div>
  );
}

export function TrayView() {
  const [draft, setDraft] = useState("");
  const [notes, setNotes] = useState([
    { id: 1, text: "A quieter desktop. A little more personality." },
  ]);
  const [files, setFiles] = useState<{ id: number; name: string; size: number }[]>([]);
  const [copied, setCopied] = useState<number | null>(null);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const addFiles = (items: FileList | null) => {
    if (items)
      setFiles((old) => [
        ...old,
        ...Array.from(items).map((file, i) => ({
          id: Date.now() + i,
          name: file.name,
          size: file.size,
        })),
      ]);
  };
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <h2 className="mb-3 text-sm font-semibold">Quick capture</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return;
            setNotes([{ id: Date.now(), text: draft.trim() }, ...notes]);
            setDraft("");
          }}
        >
          <textarea
            aria-label="Quick note"
            className="nook-input h-24 w-full resize-none"
            placeholder="Something worth keeping…"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <Button variant="glass" size="sm" type="submit" className="mt-2">
            <Plus /> Capture
          </Button>
        </form>
        <div className="mt-3 space-y-2">
          {notes.map((note) => (
            <div key={note.id} className="nook-glass-card flex items-start gap-2 rounded-lg p-3">
              <p className="min-w-0 flex-1 break-words text-xs leading-relaxed">{note.text}</p>
              <Button
                variant="glass"
                size="icon"
                className="h-6 w-6"
                aria-label={`Copy note ${note.id}`}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(note.text);
                    setCopied(note.id);
                    setError("");
                  } catch {
                    setError("Clipboard unavailable. Select and copy your note.");
                  }
                }}
              >
                {copied === note.id ? <Check /> : <Copy />}
              </Button>
              <Button
                variant="glass"
                size="icon"
                className="h-6 w-6"
                aria-label={`Delete note ${note.id}`}
                onClick={() => setNotes(notes.filter((item) => item.id !== note.id))}
              >
                <Trash2 />
              </Button>
            </div>
          ))}
        </div>
        {error && <p className="mt-2 text-xs text-macos-amber">{error}</p>}
      </div>
      <div>
        <h2 className="mb-3 text-sm font-semibold">Temporary tray</h2>
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            addFiles(e.dataTransfer.files);
          }}
          className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-glass-text/25 bg-glass-text/5"
        >
          <Upload className="h-5 w-5 text-glass-muted" />
          <Button variant="glass" size="sm" onClick={() => fileRef.current?.click()}>
            Add files
          </Button>
          <span className="text-[10px] text-glass-muted">This session only</span>
          <input
            ref={fileRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </div>
        <div className="mt-3 space-y-2">
          {files.map((file) => (
            <div key={file.id} className="flex items-center gap-2 rounded-lg bg-glass-text/5 p-3">
              <File className="h-4 w-4 shrink-0 text-glass-muted" />
              <span className="min-w-0 flex-1 truncate text-xs">{file.name}</span>
              <span className="text-[10px] text-glass-muted">{Math.ceil(file.size / 1024)} KB</span>
              <Button
                variant="glass"
                size="icon"
                className="h-6 w-6"
                aria-label={`Remove ${file.name}`}
                onClick={() => setFiles(files.filter((item) => item.id !== file.id))}
              >
                <Trash2 />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PrompterView() {
  const [text, setText] = useState(
    "Take a breath.\n\nGreat ideas need a little space. Today, we’re building something thoughtful — a quieter workspace, a clearer focus, and a tiny companion with a personality of its own.\n\nLet’s make the details count.\n\nThank you.",
  );
  const [editing, setEditing] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [size, setSize] = useState(24);
  const [speed, setSpeed] = useState(25);
  const [mirror, setMirror] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;
      el.scrollTop += speed / 20;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 1) setPlaying(false);
    }, 50);
    return () => window.clearInterval(interval);
  }, [playing, speed]);
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">Prompter</h2>
        <div className="flex gap-2">
          <Button
            variant="glass"
            size="sm"
            onClick={() => {
              setEditing(!editing);
              setPlaying(false);
            }}
          >
            {editing ? "Done" : "Edit script"}
          </Button>
          <Button
            variant="glass"
            size="sm"
            aria-pressed={mirror}
            onClick={() => setMirror(!mirror)}
          >
            Mirror
          </Button>
        </div>
      </div>
      {editing ? (
        <textarea
          aria-label="Prompter script"
          className="nook-input h-56 w-full resize-none"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      ) : (
        <div
          ref={scrollRef}
          className={`nook-prompter h-56 overflow-y-auto rounded-lg bg-notch/30 px-6 py-12 text-center leading-relaxed ${mirror ? "nook-mirror" : ""}`}
          style={{ fontSize: `${size}px` }}
        >
          <p className="whitespace-pre-wrap break-words">{text}</p>
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button
          variant="glass"
          size="icon"
          aria-label={playing ? "Pause prompter" : "Play prompter"}
          disabled={editing}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause /> : <Play />}
        </Button>
        <Button
          variant="glass"
          size="icon"
          aria-label="Reset prompter"
          onClick={() => {
            setPlaying(false);
            if (scrollRef.current) scrollRef.current.scrollTop = 0;
          }}
        >
          <RotateCcw />
        </Button>
        <label className="flex flex-1 items-center gap-2 text-[10px] text-glass-muted">
          Size
          <input
            aria-label="Prompter font size"
            type="range"
            min={16}
            max={40}
            value={size}
            className="nook-range min-w-16 flex-1"
            onChange={(e) => setSize(Number(e.target.value))}
          />
        </label>
        <label className="flex flex-1 items-center gap-2 text-[10px] text-glass-muted">
          Speed
          <input
            aria-label="Prompter speed"
            type="range"
            min={5}
            max={60}
            value={speed}
            className="nook-range min-w-16 flex-1"
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}

export function AgentsView({ state }: { state: NookState }) {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current);
    },
    [],
  );
  const run = (task: string) => {
    setBusy(true);
    setPrompt(task);
    state.react("calm-sleek", "Thinking…");
    if (timeout.current) clearTimeout(timeout.current);
    if (task === "Start deep focus" && !state.running) state.toggleTimer();
    timeout.current = setTimeout(() => {
      setResult(
        task === "Start deep focus"
          ? "Focus session started. One thing at a time."
          : task === "Draft a response"
            ? "Thanks for sharing this. I’ll review the details and follow up with a thoughtful response."
            : task === "Review my work"
              ? "Review checklist\n• Check the main flow\n• Simplify the rough edges\n• Confirm the final details"
              : `Rehearsal: ${task}\n\n1. Identify the key points.\n2. Organize the next steps.\n3. Leave room for a final review.`,
      );
      setBusy(false);
      state.react("crown", "All done!");
    }, 900);
  };
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold">Agents</h2>
        <span className="text-[10px] text-glass-muted">Local rehearsal · no AI connected</span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {["Summarize screen", "Draft a response", "Start deep focus", "Review my work"].map(
          (task) => (
            <Button
              key={task}
              variant="glass"
              disabled={busy}
              className="h-20 flex-col whitespace-normal text-center text-[11px]"
              onClick={() => run(task)}
            >
              <Sparkles className="text-macos-amber" />
              {task}
            </Button>
          ),
        )}
      </div>
      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (prompt.trim()) run(prompt.trim());
        }}
      >
        <input
          aria-label="Agent prompt"
          className="nook-input min-w-0 flex-1"
          placeholder="Give your agent a task…"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <Button
          type="submit"
          variant="glass"
          size="icon"
          aria-label="Run agent rehearsal"
          disabled={busy || !prompt.trim()}
        >
          <Send />
        </Button>
      </form>
      <div
        aria-live="polite"
        className="mt-3 min-h-24 whitespace-pre-wrap rounded-lg bg-notch/25 p-4 text-xs leading-relaxed text-glass-muted"
      >
        {busy ? "Thinking…" : result || "Ready when you are."}
      </div>
    </div>
  );
}
