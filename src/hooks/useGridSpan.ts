import { useLayoutEffect, useState } from "react";
import type { RefObject } from "react";

import { gridMetrics } from "../lib/grid";

// Constants

const TOLERANCE = 0.5;

// Hook

export default function useGridSpan(
  gridRef: RefObject<HTMLElement>,
  targetRef: RefObject<HTMLElement>,
  measure: (target: HTMLElement) => number,
  min = 1,
) {
  const [span, setSpan] = useState(min);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    const target = targetRef.current;
    if (!grid || !target) return;

    const update = () => {
      const { columns, width } = gridMetrics(grid);
      const need = measure(target) - TOLERANCE;
      let next = min;
      while (next < columns && width(next) < need) next += 1;
      setSpan(next);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(grid);
    observer.observe(target);
    return () => observer.disconnect();
  }, [gridRef, targetRef, measure, min]);

  return span;
}
