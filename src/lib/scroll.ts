import { animate } from "motion/react";

import { TO_SECTION_TRANSITION, TO_TOP_TRANSITION } from "./motion";

// Constants

const INTERRUPTS = ["wheel", "touchstart", "keydown"] as const;

// Types

interface Glide {
  duration: number;
  ease: readonly [number, number, number, number];
}

// Glide

function glide(top: number, transition: Glide, onDone?: () => void) {
  const finish = () => {
    INTERRUPTS.forEach((type) => window.removeEventListener(type, stop));
    onDone?.();
  };
  const controls = animate(window.scrollY, top, {
    ...transition,
    onUpdate: (next) => window.scrollTo(0, next),
    onComplete: finish,
  });
  function stop() {
    controls.stop();
    finish();
  }
  INTERRUPTS.forEach((type) =>
    window.addEventListener(type, stop, { passive: true }),
  );
}

// Scroll to top

export function scrollToTop(instant = false) {
  if (instant) {
    window.scrollTo(0, 0);
    return;
  }
  glide(0, TO_TOP_TRANSITION);
}

// Scroll to target

export function scrollToTarget(
  target: HTMLElement,
  instant = false,
  onDone?: () => void,
) {
  const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  const limit = document.documentElement.scrollHeight - window.innerHeight;
  const end = Math.min(Math.max(top, 0), limit);
  if (instant) {
    window.scrollTo(0, end);
    onDone?.();
    return;
  }
  glide(end, TO_SECTION_TRANSITION, onDone);
}
