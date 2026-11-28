export type NotchEmotionId =
  | "calm-round"
  | "calm-sleek"
  | "whistle"
  | "crying"
  | "angry"
  | "blep"
  | "dizzy"
  | "blank"
  | "crown"
  | "hearts"
  | "sleepy"
  | "shock";

export type AuraKind = "none" | "angry" | "crying" | "love" | "shock" | "whistle";

export interface NotchEmotion {
  id: NotchEmotionId;
  label: string;
  kaomoji: string;
  description: string;
  gestureHint: string;
  tracksCursor: boolean;
  aura: AuraKind;
  wingExpandPx: number;
}

export const NOTCH_EMOTIONS: readonly NotchEmotion[] = [
  {
    id: "calm-round",
    label: "Calm Round",
    kaomoji: "O w O",
    description: "Googly circular eyes with dynamic cursor tracking",
    gestureHint: "Move cursor",
    tracksCursor: true,
    aura: "none",
    wingExpandPx: 26,
  },
  {
    id: "calm-sleek",
    label: "Calm Sleek",
    kaomoji: "— w —",
    description: "Sleek horizontal eyes that smoothly track your cursor",
    gestureHint: "Right-click notch",
    tracksCursor: true,
    aura: "none",
    wingExpandPx: 26,
  },
  {
    id: "whistle",
    label: "Whistle / Smirk",
    kaomoji: "¯ 3 ¯",
    description: "Curved eyebrows, pout whistle mouth, playful violet aura",
    gestureHint: "Slow slide across",
    tracksCursor: true,
    aura: "whistle",
    wingExpandPx: 36,
  },
  {
    id: "crying",
    label: "Crying",
    kaomoji: "T o T",
    description: "Weeping eyes with dripping white tears and cool cyan mist",
    gestureHint: "Hold press (650ms)",
    tracksCursor: false,
    aura: "crying",
    wingExpandPx: 42,
  },
  {
    id: "angry",
    label: "Angry Rage",
    kaomoji: "> ︿ <",
    description: "Fierce slanted brows, anger vein, fiery orange/crimson heat pulse",
    gestureHint: "Rapid triple poke",
    tracksCursor: false,
    aura: "angry",
    wingExpandPx: 44,
  },
  {
    id: "blep",
    label: "Tongue Blep",
    kaomoji: "^ 👅 ^",
    description: "Arched squint eyes with an animated blep tongue",
    gestureHint: "Single click notch",
    tracksCursor: false,
    aura: "none",
    wingExpandPx: 34,
  },
  {
    id: "dizzy",
    label: "Cat Spiral / Dizzy",
    kaomoji: "e w e",
    description: "Swirling chibi cat spiral eyes when rubbed or shaken",
    gestureHint: "Fast scrub / shake",
    tracksCursor: false,
    aura: "none",
    wingExpandPx: 38,
  },
  {
    id: "blank",
    label: "Blank / Disappointed",
    kaomoji: "• — •",
    description: "Minimalist deadpan dots and flat mouth",
    gestureHint: "Drag away & drop",
    tracksCursor: true,
    aura: "none",
    wingExpandPx: 28,
  },
  {
    id: "crown",
    label: "Crown King",
    kaomoji: "• 👑 •",
    description: "Chibi eyes with a royal crown accent",
    gestureHint: "Slide up into notch",
    tracksCursor: true,
    aura: "none",
    wingExpandPx: 40,
  },
  {
    id: "hearts",
    label: "Heart Eyes",
    kaomoji: "♡ w ♡",
    description: "Radiant romantic heart outlines with vivid magenta backlight",
    gestureHint: "Double-click notch",
    tracksCursor: true,
    aura: "love",
    wingExpandPx: 42,
  },
  {
    id: "sleepy",
    label: "Sleepy",
    kaomoji: "= w =",
    description: "Drowsy triple-horizontal line eyelids",
    gestureHint: "Idle 12s",
    tracksCursor: false,
    aura: "none",
    wingExpandPx: 24,
  },
  {
    id: "shock",
    label: "Shock",
    kaomoji: "◉ △ ◉",
    description: "Startled wide eyes with an electric cyan flash",
    gestureHint: "Fast flick into notch",
    tracksCursor: true,
    aura: "shock",
    wingExpandPx: 44,
  },
] as const;

export const EMOTION_MAP: Record<NotchEmotionId, NotchEmotion> = Object.fromEntries(
  NOTCH_EMOTIONS.map((e) => [e.id, e]),
) as Record<NotchEmotionId, NotchEmotion>;