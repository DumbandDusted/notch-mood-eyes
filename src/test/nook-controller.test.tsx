import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useNook } from "@/hooks/use-nook";

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});
describe("Shared notch controller", () => {
  it("keeps counting until paused and resumes from remaining time", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useNook());
    act(() => result.current.toggleTimer());
    act(() => vi.advanceTimersByTime(2000));
    expect(result.current.seconds).toBe(1498);
    act(() => result.current.toggleTimer());
    act(() => vi.advanceTimersByTime(5000));
    expect(result.current.seconds).toBe(1498);
    act(() => result.current.toggleTimer());
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.seconds).toBe(1497);
  });
  it("celebrates completed focus and stops the countdown", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useNook());
    act(() => result.current.setDuration(1));
    act(() => result.current.toggleTimer());
    act(() => vi.advanceTimersByTime(60_000));
    expect(result.current.seconds).toBe(0);
    expect(result.current.running).toBe(false);
    expect(result.current.rounds).toBe(1);
    expect(result.current.emotion).toBe("crown");
  });
  it("changes to a different ambient emotion after exactly twenty minutes", () => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0);
    const { result } = renderHook(() => useNook());
    act(() => vi.advanceTimersByTime(1_199_999));
    expect(result.current.emotion).toBe("calm-round");
    act(() => vi.advanceTimersByTime(1));
    expect(result.current.emotion).toBe("calm-sleek");
  });
  it("lets a gesture temporarily override music then returns to music", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useNook());
    act(() => result.current.setMusic(true));
    expect(result.current.emotion).toBe("whistle");
    act(() => result.current.react("blep", "tap"));
    expect(result.current.emotion).toBe("blep");
    act(() => vi.advanceTimersByTime(3200));
    expect(result.current.emotion).toBe("whistle");
  });
});
