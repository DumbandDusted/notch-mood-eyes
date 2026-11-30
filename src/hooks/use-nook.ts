import { useCallback, useEffect, useState } from "react";
import { NOTCH_EMOTIONS, type NotchEmotionId } from "@/lib/notch-emotions";
import type { NotchPackId } from "@/lib/notch-packs";
import {
  FOCUS_PRESETS,
  PASSIVE_INTERVAL_MS,
  passiveReaction,
  type FocusMode,
} from "@/lib/nook-state";

export function useNook() {
  const [packId, setPackId] = useState<NotchPackId>("vintage-rubberhose");
  const [side, setSide] = useState<"right" | "left">("right");
  const [music, setMusic] = useState(false);
  const [cpu, setCpu] = useState(28);
  const [battery, setBattery] = useState(61);
  const [charging, setCharging] = useState(false);
  const [calculator, setCalculator] = useState(false);
  const [mode, setMode] = useState<FocusMode>("focus");
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);
  const [rounds, setRounds] = useState(0);
  const [previewCycle, setPreviewCycle] = useState(false);
  const [ambient, setAmbient] = useState<NotchEmotionId>("calm-round");
  const [temporary, setTemporary] = useState<{
    emotion: NotchEmotionId;
    label: string;
    until: number;
    pinned: boolean;
  } | null>(null);
  const react = useCallback((emotion: NotchEmotionId, label: string, duration = 3200) => {
    setTemporary({ emotion, label, until: Date.now() + duration, pinned: false });
  }, []);
  useEffect(() => {
    if (!temporary || temporary.pinned) return;
    const timer = window.setTimeout(
      () => setTemporary(null),
      Math.max(0, temporary.until - Date.now()),
    );
    return () => window.clearTimeout(timer);
  }, [temporary]);
  useEffect(() => {
    if (!running) return;
    const deadline = Date.now() + seconds * 1000;
    const interval = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(next);
      if (next === 0) {
        setRunning(false);
        setRounds((n) => n + 1);
        react("crown", "Focus complete!", 6000);
      }
    }, 250);
    return () => window.clearInterval(interval);
    // The deadline is recreated on pause/resume, not every tick.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, react]);
  const passive = passiveReaction({ cpu, battery, charging, calculator, music, focus: running });
  const passiveId = passive?.emotion;
  useEffect(() => {
    if (passiveId || temporary) return;
    const interval = window.setInterval(
      () => {
        setAmbient((old) => {
          const choices = NOTCH_EMOTIONS.filter((e) => e.id !== old);
          return choices[Math.floor(Math.random() * choices.length)]?.id ?? "calm-round";
        });
      },
      previewCycle ? 20_000 : PASSIVE_INTERVAL_MS,
    );
    return () => window.clearInterval(interval);
  }, [previewCycle, passiveId, temporary]);
  const setDuration = (value: number) => {
    setRunning(false);
    setMinutes(value);
    setSeconds(value * 60);
  };
  const changeMode = (next: FocusMode) => {
    setMode(next);
    setDuration(FOCUS_PRESETS[next]);
  };
  return {
    packId,
    setPackId,
    side,
    setSide,
    music,
    setMusic,
    cpu,
    setCpu,
    battery,
    setBattery,
    charging,
    setCharging,
    calculator,
    setCalculator,
    mode,
    changeMode,
    minutes,
    setDuration,
    seconds,
    running,
    rounds,
    toggleTimer: () => {
      if (seconds === 0) setSeconds(minutes * 60);
      setRunning((old) => !old);
    },
    resetTimer: () => {
      setRunning(false);
      setSeconds(minutes * 60);
    },
    previewCycle,
    setPreviewCycle,
    react,
    emotion: temporary?.emotion ?? passive?.emotion ?? ambient,
    reactionLabel: temporary?.label ?? passive?.label ?? "Just hanging out",
    sweat: !temporary && Boolean(passive?.sweat),
    pinned: Boolean(temporary?.pinned),
    pin: (emotion: NotchEmotionId) =>
      setTemporary({ emotion, label: "Expression preview", until: 0, pinned: true }),
    resume: () => setTemporary(null),
  };
}
export type NookState = ReturnType<typeof useNook>;
