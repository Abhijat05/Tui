import { useEffect, useState } from "react";
import { PHRASE_HOLD_MS, isReducedMotionPreferred } from "../../core/index.js";
import { ACTIVITY_PRESETS } from "./presets.js";
import type { ActivityState, SpriteFrame } from "./types.js";

/**
 * Resolves the label to display for an activity, rotating long-wait sub-phrases
 * after `PHRASE_HOLD_MS` while preserving explicit labels verbatim.
 */
export function getActivityDisplayLabel(
  activity: ActivityState,
  elapsedMs: number = 0,
  explicitLabel?: string,
  holdMs: number = PHRASE_HOLD_MS
): string {
  if (explicitLabel !== undefined) return explicitLabel;
  const preset = ACTIVITY_PRESETS[activity] ?? ACTIVITY_PRESETS.working;
  if (!preset.phrases || preset.phrases.length === 0 || elapsedMs < holdMs) {
    return preset.defaultLabel;
  }
  const index = Math.floor(elapsedMs / holdMs) % preset.phrases.length;
  return preset.phrases[index] ?? preset.defaultLabel;
}

/**
 * Returns the shaded sprite frame for a given semantic activity state.
 */
export function getActivitySpriteFrame(
  activity: ActivityState,
  now: number = Date.now()
): SpriteFrame {
  const preset = ACTIVITY_PRESETS[activity] ?? ACTIVITY_PRESETS.working;
  const frameIndex = Math.floor(now / preset.intervalMs) % preset.sprites.length;
  return preset.sprites[frameIndex];
}

/**
 * Returns the deterministic flat animation frame string for a given semantic activity state.
 */
export function getActivitySpinnerFrame(
  activity: ActivityState,
  now: number = Date.now()
): string {
  const preset = ACTIVITY_PRESETS[activity] ?? ACTIVITY_PRESETS.working;
  const frameIndex = Math.floor(now / preset.intervalMs) % preset.frames.length;
  return preset.frames[frameIndex];
}

export function useActivitySprite(
  isActive: boolean,
  activity: ActivityState = "working"
): SpriteFrame {
  const reducedMotion = isReducedMotionPreferred();
  const preset = ACTIVITY_PRESETS[activity] ?? ACTIVITY_PRESETS.working;
  const reducedFrame: SpriteFrame = [
    { char: preset.reducedGlyph, color: preset.color, bold: true }
  ];
  const [sprite, setSprite] = useState<SpriteFrame>(() =>
    !isActive ? [] : reducedMotion ? reducedFrame : getActivitySpriteFrame(activity)
  );

  useEffect(() => {
    if (!isActive || reducedMotion) return;
    setSprite(getActivitySpriteFrame(activity));
    const timer = setInterval(() => {
      setSprite(getActivitySpriteFrame(activity));
    }, preset.intervalMs);
    return () => clearInterval(timer);
  }, [isActive, activity, preset.intervalMs, reducedMotion]);

  if (!isActive) return [];
  return reducedMotion ? reducedFrame : sprite;
}

export function useActivitySpinner(
  isActive: boolean,
  activity: ActivityState = "working"
): string {
  const reducedMotion = isReducedMotionPreferred();
  const preset = ACTIVITY_PRESETS[activity] ?? ACTIVITY_PRESETS.working;
  const [frame, setFrame] = useState(() =>
    !isActive ? "" : reducedMotion ? preset.reducedGlyph : getActivitySpinnerFrame(activity)
  );

  useEffect(() => {
    if (!isActive || reducedMotion) return;
    setFrame(getActivitySpinnerFrame(activity));
    const timer = setInterval(() => {
      setFrame(getActivitySpinnerFrame(activity));
    }, preset.intervalMs);
    return () => clearInterval(timer);
  }, [isActive, activity, preset.intervalMs, reducedMotion]);

  if (!isActive) return "";
  return reducedMotion ? preset.reducedGlyph : frame;
}
