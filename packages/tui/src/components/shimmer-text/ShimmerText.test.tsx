import { describe, it, expect, vi, afterEach } from "vitest";

vi.hoisted(() => {
  process.env.FORCE_COLOR = "3";
});

import { render } from "ink-testing-library";
import { ShimmerText, getShimmerCharStyle } from "../../index.js";

const stripAnsi = (s: string) => s.replace(/\x1B\[[0-9;]*m/g, "");

describe("@abhijat/tui ShimmerText", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("self-animates smoothly on its own clock when `now` is not provided", async () => {
    const prevTerm = process.env.TERM;
    const prevMotion = process.env.REDUCED_MOTION;
    const prevTuiMotion = process.env.TUI_REDUCED_MOTION;
    const prevNoColor = process.env.NO_COLOR;
    process.env.TERM = "xterm-256color";
    delete process.env.REDUCED_MOTION;
    delete process.env.TUI_REDUCED_MOTION;
    delete process.env.NO_COLOR;

    vi.useFakeTimers();
    vi.setSystemTime(new Date(0));

    try {
      const instance = render(<ShimmerText text="Shimmering" haloColor="#38BDF8" />);
      const firstFrame = instance.lastFrame() ?? "";

      await vi.advanceTimersByTimeAsync(500);
      const laterFrame = instance.lastFrame() ?? "";

      expect(stripAnsi(firstFrame)).toBe("Shimmering");
      expect(stripAnsi(laterFrame)).toBe("Shimmering");
      expect(laterFrame).not.toBe(firstFrame);
      instance.unmount();
    } finally {
      if (prevTerm === undefined) delete process.env.TERM;
      else process.env.TERM = prevTerm;
      if (prevMotion === undefined) delete process.env.REDUCED_MOTION;
      else process.env.REDUCED_MOTION = prevMotion;
      if (prevTuiMotion === undefined) delete process.env.TUI_REDUCED_MOTION;
      else process.env.TUI_REDUCED_MOTION = prevTuiMotion;
      if (prevNoColor === undefined) delete process.env.NO_COLOR;
      else process.env.NO_COLOR = prevNoColor;
    }
  });

  it("preserves surrogate-pair emojis cleanly without splitting code units", () => {
    const frame = render(<ShimmerText text="🚀 Deploying…" shimmer={false} />).lastFrame() ?? "";
    expect(stripAnsi(frame)).toBe("🚀 Deploying…");

    const animated = render(<ShimmerText text="🚀 Deploying…" now={400} />).lastFrame() ?? "";
    expect(stripAnsi(animated)).toContain("🚀");
    expect(animated).not.toContain("\uFFFD");
  });

  it("supports custom restColor, peakColor, and cycleMs options", () => {
    const style = getShimmerCharStyle(10, 0, "#38BDF8", 0, 0, {
      restColor: "#111111",
      peakColor: "#EEEEEE",
      cycleMs: 2000
    });
    expect(style.color).toMatch(/^#[0-9a-fA-F]{6}$/);
  });
});
