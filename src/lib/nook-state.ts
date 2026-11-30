import type { NotchEmotionId } from "@/lib/notch-emotions";

export const HOLD_MS = 500;
export const PASSIVE_INTERVAL_MS = 20 * 60 * 1000;
export const TAP_WINDOW_MS = 320;
export type FocusMode = "focus" | "short" | "long";
export const FOCUS_PRESETS: Record<FocusMode, number> = { focus: 25, short: 5, long: 15 };
export const GESTURES = [
  { id: "blep", label: "Single tap / click", detail: "A cheeky little hello" },
  { id: "shock", label: "Double tap / click", detail: "Caught by surprise" },
  { id: "dizzy", label: "Triple tap", detail: "A little overwhelmed" },
  { id: "angry", label: "Click & hold · 500ms", detail: "Steaming mad" },
  { id: "whistle", label: "Swipe / rub", detail: "A playful purring smirk" },
] as const;
export function tapEmotion(count: number): NotchEmotionId {
  return count >= 3 ? "dizzy" : count === 2 ? "shock" : "blep";
}
export interface PassiveContext {
  cpu: number;
  battery: number;
  charging: boolean;
  calculator: boolean;
  music: boolean;
  focus: boolean;
}
export function passiveReaction(
  state: PassiveContext,
): { emotion: NotchEmotionId; label: string; sweat: boolean } | null {
  if (state.cpu > 70) return { emotion: "shock", label: "Working hard", sweat: true };
  if (state.battery < 20 && !state.charging)
    return { emotion: "sleepy", label: "Low battery", sweat: false };
  if (state.charging) return { emotion: "hearts", label: "Charging up", sweat: false };
  if (state.calculator) return { emotion: "sleepy", label: "Numbers… zzz", sweat: false };
  if (state.music) return { emotion: "whistle", label: "Bopping to the music", sweat: false };
  if (state.focus) return { emotion: "calm-sleek", label: "In the zone", sweat: false };
  return null;
}
export function ringPhase(seconds: number, mode: FocusMode): "cool" | "warm" | "urgent" | "break" {
  if (mode !== "focus") return "break";
  return seconds <= 5 * 60 ? "urgent" : seconds <= 15 * 60 ? "warm" : "cool";
}
export function timeLabel(seconds: number): string {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}
