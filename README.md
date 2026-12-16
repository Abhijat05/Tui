# @abhijat/tui

A modular React + Ink terminal UI component library, structured as an npm workspace so it can grow cleanly from one component to many.

## Structure

- `packages/tui` (`@abhijat/tui`) — Core primitives (`core/`) and Ink UI components (`components/`)
- `examples/playground` (`@abhijat/tui-playground`) — Live interactive terminal demo consuming `@abhijat/tui`

## Commands

```bash
npm run typecheck   # Type-check all workspaces
npm run build       # Build library and playground
npm test            # Run Vitest suite
npm run demo        # Build and run the live terminal playground
```

## Adding a new component

1. Create `packages/tui/src/components/<component-name>/` with `index.ts`, `<Name>.tsx`, `types.ts`, and `<Name>.test.tsx`.
2. Reuse shared primitives (`useAnimationClock`, `TUI_COLORS`, `isReducedMotionPreferred`, `isColorDisabled`, `ShimmerText`) from `../../core/index.js`.
3. Re-export the component from `packages/tui/src/index.ts` and add a subpath entry in `packages/tui/package.json` `"exports"`.
4. Add a preview entry to `examples/playground/src/demo.tsx`.
