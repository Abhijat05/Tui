import React, { useMemo } from "react";
import { Text } from "ink";
import {
  CLOCK_INTERVAL_MS,
  SHIMMER_CYCLE_MS,
  SHIMMER_PEAK_COLOR,
  SHIMMER_REST_COLOR,
  SHIMMER_STATIC_MUTED,
  getShimmerCharStyle,
  isColorDisabled,
  isReducedMotionPreferred,
  useAnimationClock
} from "../../core/index.js";

export interface ShimmerTextProps {
  text: string;
  haloColor?: string;
  restColor?: string;
  peakColor?: string;
  now?: number;
  shimmer?: boolean;
  phaseOffsetMs?: number;
  intervalMs?: number;
  cycleMs?: number;
}

/**
 * Renders text with a continuous truecolor cosine shimmer wave (with reduced-motion & NO_COLOR fallbacks).
 * Runs its own synchronized animation clock when `now` is not supplied by a parent.
 */
export const ShimmerText: React.FC<ShimmerTextProps> = ({
  text,
  haloColor = "#E4E4E7",
  restColor = SHIMMER_REST_COLOR,
  peakColor = SHIMMER_PEAK_COLOR,
  now,
  shimmer = true,
  phaseOffsetMs = 0,
  intervalMs = CLOCK_INTERVAL_MS,
  cycleMs
}) => {
  const reducedMotion = isReducedMotionPreferred();
  const colorDisabled = isColorDisabled();
  const shouldSelfAnimate =
    now === undefined && shimmer && !reducedMotion && !colorDisabled;
  const internalNow = useAnimationClock(shouldSelfAnimate, intervalMs);
  const chars = useMemo(() => Array.from(text), [text]);
  const resolvedCycleMs = cycleMs ?? Math.max(SHIMMER_CYCLE_MS, chars.length * 95);

  if (!shimmer || reducedMotion || colorDisabled) {
    return (
      <Text color={colorDisabled ? undefined : SHIMMER_STATIC_MUTED}>
        {text}
      </Text>
    );
  }

  const timestamp = now ?? internalNow;
  return (
    <Text>
      {chars.map((char, idx) => {
        const style = getShimmerCharStyle(
          chars.length,
          idx,
          haloColor,
          timestamp,
          phaseOffsetMs,
          { cycleMs: resolvedCycleMs, restColor, peakColor }
        );
        return (
          <Text key={`s-${idx}`} color={style.color} bold={style.bold}>
            {char}
          </Text>
        );
      })}
    </Text>
  );
};
