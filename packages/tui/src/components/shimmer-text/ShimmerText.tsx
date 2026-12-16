import React from "react";
import { Text } from "ink";
import {
  SHIMMER_STATIC_MUTED,
  getShimmerCharStyle,
  isColorDisabled,
  isReducedMotionPreferred
} from "../../core/index.js";

export interface ShimmerTextProps {
  text: string;
  haloColor?: string;
  now?: number;
  shimmer?: boolean;
  phaseOffsetMs?: number;
}

/**
 * Renders text with a continuous truecolor cosine shimmer wave (with reduced-motion & NO_COLOR fallbacks).
 */
export const ShimmerText: React.FC<ShimmerTextProps> = ({
  text,
  haloColor = "#E4E4E7",
  now,
  shimmer = true,
  phaseOffsetMs = 0
}) => {
  const reducedMotion = isReducedMotionPreferred();
  const colorDisabled = isColorDisabled();

  if (!shimmer || reducedMotion || colorDisabled) {
    return (
      <Text color={colorDisabled ? undefined : SHIMMER_STATIC_MUTED}>
        {text}
      </Text>
    );
  }

  const timestamp = now ?? Date.now();
  return (
    <>
      {text.split("").map((char, idx) => {
        const style = getShimmerCharStyle(
          text.length,
          idx,
          haloColor,
          timestamp,
          phaseOffsetMs
        );
        return (
          <Text key={`s-${idx}`} color={style.color} bold={style.bold}>
            {char}
          </Text>
        );
      })}
    </>
  );
};
