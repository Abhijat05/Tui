import React, { useEffect, useState } from "react";
import { Box, Text, render, useApp } from "ink";
import { ActivityIndicator, ShimmerText, type ActivityState } from "@abhijat/tui";

const STATES: ReadonlyArray<{ state: ActivityState; detail?: string; tokens?: number }> = [
  { state: "thinking", tokens: 420 },
  { state: "searching", detail: "packages/tui/src/core", tokens: 1280 },
  { state: "writing", detail: "ActivityIndicator.tsx", tokens: 3450 },
  { state: "running", detail: "vitest run", tokens: 6100 },
  { state: "asking" },
  { state: "working", detail: "Finalizing build…" }
];

const DemoApp: React.FC<{ once: boolean }> = ({ once }) => {
  const { exit } = useApp();
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    if (once) {
      const done = setTimeout(() => exit(), 120);
      return () => clearTimeout(done);
    }

    const start = Date.now();
    const timer = setInterval(() => {
      setElapsedMs(Date.now() - start);
    }, 250);
    return () => clearInterval(timer);
  }, [once, exit]);

  return (
    <Box flexDirection="column" paddingY={1} paddingX={2} gap={1}>
      <Box flexDirection="column">
        <Text bold color="#E4E4E7">
          @abhijat/tui Playground
        </Text>
        <Text color="#71717A">
          {once ? "Snapshot mode (--once)" : "Press Ctrl+C to exit"}
        </Text>
      </Box>

      <Box flexDirection="column">
        {STATES.map((item, idx) => (
          <ActivityIndicator
            key={item.state}
            isActive={true}
            activity={item.state}
            detail={item.detail}
            elapsedMs={elapsedMs}
            tokenCount={item.tokens}
            shimmerPhaseOffsetMs={idx * 180}
          />
        ))}
      </Box>

      <Box>
        <Text color="#71717A">Standalone ShimmerText: </Text>
        <ShimmerText text="Ready for component #2…" haloColor="#38BDF8" />
      </Box>
    </Box>
  );
};

const once = process.argv.includes("--once");
render(<DemoApp once={once} />);
