import { useEffect, useState } from "react";
import { getShimmerOffset } from "./color.js";
import { isReducedMotionPreferred } from "./env.js";
import {
  CLOCK_INTERVAL_MS,
  REDUCED_DOT_GLYPH,
  SHIMMER_INTERVAL_MS,
  SPINNER_FRAMES,
  SPINNER_INTERVAL_MS
} from "./tokens.js";

/**
 * Returns the deterministic braille spinner frame for a given epoch millisecond timestamp.
 */
export function getGlobalSpinnerFrame(now: number = Date.now()): string {
  const frameIndex = Math.floor(now / SPINNER_INTERVAL_MS) % SPINNER_FRAMES.length;
  return SPINNER_FRAMES[frameIndex];
}

/**
 * Shared animation clock hook driving sprite frames, shimmer sweep, and elapsed timers
 * from a single synchronized interval.
 */
export function useAnimationClock(
  isActive: boolean,
  intervalMs: number = CLOCK_INTERVAL_MS
): number {
  const reducedMotion = isReducedMotionPreferred();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!isActive || reducedMotion) return;
    setNow(Date.now());
    const timer = setInterval(() => {
      setNow(Date.now());
    }, intervalMs);
    return () => clearInterval(timer);
  }, [isActive, intervalMs, reducedMotion]);

  return now;
}

export function useGlobalSpinner(isActive: boolean): string {
  const reducedMotion = isReducedMotionPreferred();
  const [frame, setFrame] = useState(() =>
    !isActive ? "" : reducedMotion ? REDUCED_DOT_GLYPH : getGlobalSpinnerFrame()
  );

  useEffect(() => {
    if (!isActive || reducedMotion) return;
    setFrame(getGlobalSpinnerFrame());
    const timer = setInterval(() => {
      setFrame(getGlobalSpinnerFrame());
    }, SPINNER_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isActive, reducedMotion]);

  if (!isActive) return "";
  return reducedMotion ? REDUCED_DOT_GLYPH : frame;
}

export function useShimmerOffset(isActive: boolean, labelLength: number): number {
  const reducedMotion = isReducedMotionPreferred();
  const [offset, setOffset] = useState(() =>
    !isActive || reducedMotion ? -1 : getShimmerOffset(labelLength)
  );

  useEffect(() => {
    if (!isActive || reducedMotion || labelLength <= 0) {
      setOffset(-1);
      return;
    }
    setOffset(getShimmerOffset(labelLength));
    const timer = setInterval(() => {
      setOffset(getShimmerOffset(labelLength));
    }, SHIMMER_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isActive, labelLength, reducedMotion]);

  if (!isActive || reducedMotion) return -1;
  return offset;
}
