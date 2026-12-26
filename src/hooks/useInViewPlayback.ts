import { useEffect } from "react";
import type { RefObject } from "react";
import { useInView } from "motion/react";

// Constants

const VIEW_MARGIN = "100px 0px";

// Hook

export default function useInViewPlayback(
  ref: RefObject<HTMLVideoElement>,
  wanted: boolean,
) {
  const seen = useInView(ref, { margin: VIEW_MARGIN });

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (wanted && seen) video.play().catch(() => undefined);
    else video.pause();
  }, [ref, wanted, seen]);
}
