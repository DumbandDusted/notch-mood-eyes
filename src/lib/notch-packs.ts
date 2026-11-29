import { EMOTION_MAP, type NotchEmotion, type NotchEmotionId } from "@/lib/notch-emotions";

export type NotchPackId = "vintage-rubberhose" | "classic-googly";

export interface NotchPack {
  id: NotchPackId;
  name: string;
  era: string;
  tagline: string;
  swatches: readonly [string, string, string];
  emotionOverrides?: Partial<
    Record<NotchEmotionId, Pick<NotchEmotion, "label" | "kaomoji" | "description">>
  >;
}

export const NOTCH_PACKS: readonly NotchPack[] = [
  {
    id: "vintage-rubberhose",
    name: "Vintage Rubberhose",
    era: "1930s Ink",
    tagline: "Pie-cut eyes, twitching snout, rubbery brows & full-face cartoon bounce",
    swatches: ["var(--vintage-ink)", "var(--vintage-sepia)", "var(--vintage-aura-angry)"],
    emotionOverrides: {
      "calm-round": {
        label: "Pie-Cut Cheer",
        kaomoji: "◔ ◡ ◔",
        description: "Bouncy pie-cut pupils, arched brows, button snout & animated cartoon grin",
      },
      "calm-sleek": {
        label: "Sly Side-Eye",
        kaomoji: "¬ ‿ ¬",
        description: "Half-lidded rubberhose glance with a smug animated smirk",
      },
      whistle: {
        label: "Steamboat Whistle",
        kaomoji: "◔ 3 ◔ ♪",
        description: "Quirked brow, puckered whistle mouth & drifting musical note in sepia glow",
      },
      crying: {
        label: "Toon Waterworks",
        kaomoji: "◕ Д ◕",
        description: "Sobbing squash-and-stretch face with wobbly lip & pouring teardrops",
      },
      angry: {
        label: "Steaming Mad",
        kaomoji: "◣ 皿 ◢",
        description: "Wedged cartoon lids, gritted teeth, vibrating shake & vermilion heat pulse",
      },
      blep: {
        label: "Cheeky Tongue",
        kaomoji: "◠ 👅 ◠",
        description: "Happy crescent eyes with a wide grin and wiggling cartoon tongue",
      },
      dizzy: {
        label: "Hypno-Spiral",
        kaomoji: "@ ~ @",
        description: "Spinning 1930s hypnotic spirals with a wobbly dizzy mouth",
      },
      blank: {
        label: "Deadpan Droop",
        kaomoji: "⊖ — ⊖",
        description: "Heavy half-moon lids and flat unimpressed rubberhose frown",
      },
      crown: {
        label: "Toon Royalty",
        kaomoji: "◔ 👑 ◔",
        description: "Tall bean eyes, bouncing gold crown & proud wide grin",
      },
      hearts: {
        label: "Swooning Hearts",
        kaomoji: "♥ ◡ ♥",
        description: "Pulsing retro heart pupils, fluttering lashes & rosy blush glow",
      },
      sleepy: {
        label: "Snoozing Toon",
        kaomoji: "◡ o ◡ z",
        description: "Closed half-moon lids with slow breathing bounce and snoring mouth",
      },
      shock: {
        label: "Eye-Popping Shock",
        kaomoji: "◉ O ◉ !",
        description: "Popped wide scleras, dropped cartoon jaw & warm projector flash",
      },
    },
  },
  {
    id: "classic-googly",
    name: "Classic Googly",
    era: "Minimal",
    tagline: "Crisp circular eyes & neon ambient rim glows",
    swatches: ["var(--notch-ink)", "var(--aura-shock)", "var(--aura-love)"],
  },
] as const;

export const PACK_MAP: Record<NotchPackId, NotchPack> = Object.fromEntries(
  NOTCH_PACKS.map((p) => [p.id, p]),
) as Record<NotchPackId, NotchPack>;

export function getPackEmotion(packId: NotchPackId, emotionId: NotchEmotionId): NotchEmotion {
  const base = EMOTION_MAP[emotionId];
  const override = PACK_MAP[packId].emotionOverrides?.[emotionId];
  return override ? { ...base, ...override } : base;
}