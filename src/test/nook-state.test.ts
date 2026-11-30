import { describe, expect, it } from "vitest";
import {
  HOLD_MS,
  PASSIVE_INTERVAL_MS,
  tapEmotion,
  passiveReaction,
  ringPhase,
} from "@/lib/nook-state";

const idle = {
  cpu: 28,
  battery: 61,
  charging: false,
  calculator: false,
  music: false,
  focus: false,
};
describe("Notch interaction rules", () => {
  it("requires a 500ms click and hold", () => expect(HOLD_MS).toBe(500));
  it("cycles passive emotions every twenty minutes", () =>
    expect(PASSIVE_INTERVAL_MS).toBe(1_200_000));
  it("maps a single tap to blep", () => expect(tapEmotion(1)).toBe("blep"));
  it("maps a double tap to shock", () => expect(tapEmotion(2)).toBe("shock"));
  it("maps a triple tap to dizzy", () => expect(tapEmotion(3)).toBe("dizzy"));
  it("sweats above 70 percent CPU", () => {
    expect(passiveReaction({ ...idle, cpu: 71 })?.sweat).toBe(true);
    expect(passiveReaction({ ...idle, cpu: 70 })).toBeNull();
  });
  it("gets sleepy when calculator is open", () =>
    expect(passiveReaction({ ...idle, calculator: true })?.emotion).toBe("sleepy"));
  it("bops when music is playing", () =>
    expect(passiveReaction({ ...idle, music: true })?.emotion).toBe("whistle"));
  it("rests below twenty percent battery", () =>
    expect(passiveReaction({ ...idle, battery: 19 })?.emotion).toBe("sleepy"));
  it("shifts ring colors for the remaining focus time", () => {
    expect(ringPhase(1500, "focus")).toBe("cool");
    expect(ringPhase(900, "focus")).toBe("warm");
    expect(ringPhase(300, "focus")).toBe("urgent");
    expect(ringPhase(300, "short")).toBe("break");
  });
});
