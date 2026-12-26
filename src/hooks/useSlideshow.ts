import { useCallback, useEffect, useState } from "react";

// Types

export type Step = 1 | -1;

interface Options {
  count: number;
  playing: boolean;
  interval: number;
}

// Hook

export default function useSlideshow({ count, playing, interval }: Options) {
  const [slide, setSlide] = useState({ index: 0, dir: 1 });
  const { index } = slide;

  // Navigation

  const step = useCallback(
    (by: Step) => {
      setSlide((now) => ({ index: (now.index + by + count) % count, dir: by }));
    },
    [count],
  );

  const show = useCallback((next: number, by?: Step) => {
    setSlide((now) =>
      next === now.index
        ? now
        : { index: next, dir: by ?? (next > now.index ? 1 : -1) },
    );
  }, []);

  // Autoplay

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => step(1), interval);
    return () => window.clearTimeout(timer);
  }, [playing, index, step, interval]);

  return { ...slide, step, show };
}
