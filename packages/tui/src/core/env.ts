/**
 * Returns true when the environment requests reduced motion or static output
 * (TUI_REDUCED_MOTION, REDUCED_MOTION, or TERM=dumb).
 */
export function isReducedMotionPreferred(): boolean {
  if (typeof process === "undefined" || !process.env) return false;
  const tuiReduced = process.env.TUI_REDUCED_MOTION?.toLowerCase().trim();
  const genericReduced = process.env.REDUCED_MOTION?.toLowerCase().trim();
  if (tuiReduced === "1" || tuiReduced === "true") return true;
  if (genericReduced === "1" || genericReduced === "true") return true;
  if (process.env.TERM?.toLowerCase().trim() === "dumb") return true;
  return false;
}

/**
 * Returns true when NO_COLOR / FORCE_COLOR=0 requests monochrome output.
 */
export function isColorDisabled(): boolean {
  if (typeof process === "undefined" || !process.env) return false;
  if (process.env.NO_COLOR !== undefined && process.env.NO_COLOR !== "") {
    return true;
  }
  if (process.env.FORCE_COLOR?.trim() === "0") {
    return true;
  }
  return false;
}
