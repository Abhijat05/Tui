# @abhijat/tui

Modular React + Ink terminal UI components with truecolor motion, semantic presets, and accessible `REDUCED_MOTION` / `NO_COLOR` fallbacks.

## Installation

```bash
npm install @abhijat/tui ink react
```

## Usage

Import from the root package or a component subpath:

```tsx
import { ActivityIndicator, ShimmerText } from "@abhijat/tui";
// or subpath imports:
import { ActivityIndicator } from "@abhijat/tui/activity-indicator";
import { ShimmerText } from "@abhijat/tui/shimmer-text";

<ActivityIndicator
  isActive={true}
  activity="writing"
  detail="index.ts"
  elapsedMs={1800}
  tokenCount={1250}
/>
```
