import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { useMotionValueEvent, useScroll, useTransform } from "motion/react";

import { FOOTER_CLOSE_AT, FOOTER_OPEN_AT } from "../lib/motion";

// Constants

const END_SLACK = 2;

// Hook

export default function useFooterArrival(
  coverRef: RefObject<HTMLElement>,
  footerRef: RefObject<HTMLElement>,
  logoRef: RefObject<HTMLElement>,
) {
  const openRef = useRef(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(0);

  // Scroll

  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({
    target: coverRef,
    offset: ["end end", "end start"],
  });
  const edge = useTransform(
    scrollYProgress,
    (progress) => (1 - progress) * window.innerHeight,
  );
  const follow = useTransform(scrollY, () =>
    Math.min(footerRef.current?.getBoundingClientRect().top ?? 0, 0),
  );

  // Drop

  const measureDrop = () => {
    const logo = logoRef.current;
    const footer = footerRef.current;
    if (!logo || !footer) return 0;
    const rest = Math.max(window.innerHeight - footer.offsetHeight, 0);
    const inset = parseFloat(getComputedStyle(footer).paddingTop) || 0;
    const top = logo.getBoundingClientRect().top - follow.get();
    return rest + inset - top;
  };

  const toggle = (next: boolean) => {
    if (openRef.current === next) return;
    openRef.current = next;
    if (next) setDrop(measureDrop());
    setOpen(next);
  };

  useMotionValueEvent(edge, "change", (top) => {
    const root = document.documentElement;
    const atEnd =
      window.scrollY >= root.scrollHeight - window.innerHeight - END_SLACK;
    if (top <= FOOTER_OPEN_AT || atEnd) toggle(true);
    else if (top > FOOTER_CLOSE_AT) toggle(false);
  });

  // Effects

  useEffect(() => {
    if (!open) return;
    const onResize = () => setDrop(measureDrop());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  return { open, drop, follow };
}
