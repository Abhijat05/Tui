export const SPINNER_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"] as const;
export const SPINNER_INTERVAL_MS = 300;
export const SHIMMER_INTERVAL_MS = 55;
export const SHIMMER_CYCLE_MS = 1600;
export const CLOCK_INTERVAL_MS = 50;
export const PHRASE_HOLD_MS = 2500;
export const REDUCED_DOT_GLYPH = "●";

export const SHIMMER_REST_COLOR = "#6E6E77";
export const SHIMMER_PEAK_COLOR = "#FFFFFF";
export const SHIMMER_STATIC_MUTED = "#A1A1AA";
export const DETAIL_MUTED = "#8E8E93";
export const METRICS_MUTED = "#52525B";

export const TUI_COLORS = {
  shimmerRest: SHIMMER_REST_COLOR,
  shimmerPeak: SHIMMER_PEAK_COLOR,
  shimmerStaticMuted: SHIMMER_STATIC_MUTED,
  detailMuted: DETAIL_MUTED,
  metricsMuted: METRICS_MUTED
} as const;
