import { stagger } from "motion/react";

// Easing

export const EASE_OUT_CUBIC = [0.22, 0.61, 0.36, 1] as const;
const EASE_OUT_QUART = [0.17, 0.84, 0.44, 1] as const;
const EASE_OUT_QUINT = [0.23, 1, 0.32, 1] as const;
const EASE_IN_OUT_CUBIC = [0.65, 0.05, 0.36, 1] as const;
const EASE_IN_OUT_QUART = [0.77, 0, 0.18, 1] as const;
const EASE_IN_OUT_CIRC = [0.85, 0, 0.15, 1] as const;

// Blur

const BLUR_TEXT = "blur(3px)";
const BLUR_DISPLAY = "blur(6px)";
const BLUR_NONE = "blur(0px)";
const BLUR_SHARE = 0.65;
const SHARP = { filter: "none" };

// Entrance

const ENTER_DISTANCE = 14;
const ENTER_DURATION = 0.7;
const ENTER_STEP = 0.07;

const enterTransition = {
  duration: ENTER_DURATION,
  ease: EASE_OUT_QUINT,
  filter: { duration: ENTER_DURATION * BLUR_SHARE, ease: EASE_OUT_CUBIC },
};

export const enterGroup = {
  hidden: {},
  visible: {
    transition: { delayChildren: stagger(ENTER_STEP) },
  },
};

export const enterItem = {
  hidden: { opacity: 0, y: ENTER_DISTANCE, filter: BLUR_TEXT },
  visible: {
    opacity: 1,
    y: 0,
    filter: BLUR_NONE,
    transition: enterTransition,
    transitionEnd: SHARP,
  },
};

export const enterLead = {
  hidden: { opacity: 0, y: ENTER_DISTANCE, filter: BLUR_DISPLAY },
  visible: {
    opacity: 1,
    y: 0,
    filter: BLUR_NONE,
    transition: enterTransition,
    transitionEnd: SHARP,
  },
};

export const enterCard = {
  hidden: { opacity: 0, y: ENTER_DISTANCE },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: ENTER_DURATION, ease: EASE_OUT_QUINT },
  },
};

export const enterFade = {
  hidden: { opacity: 0, filter: BLUR_TEXT },
  visible: {
    opacity: 1,
    filter: BLUR_NONE,
    transition: enterTransition,
    transitionEnd: SHARP,
  },
};

// Scroll entrance

const IN_VIEW_AMOUNT = 0.2;

export const whenInView = (amount = IN_VIEW_AMOUNT) => ({
  initial: "hidden" as const,
  whileInView: "visible" as const,
  viewport: { once: true, amount },
});

// Block entrance

const BLOCK_AMOUNT = 0.1;

const whenBlockInView = whenInView(BLOCK_AMOUNT);

export const revealItem = { variants: enterItem, ...whenBlockInView };
export const revealCard = { variants: enterCard, ...whenBlockInView };
export const revealGroup = { variants: enterGroup, ...whenBlockInView };

// Switch

export const SWITCH_TRAVEL = 12;
export const SWITCH_TRANSITION = { duration: 0.2, ease: EASE_OUT_CUBIC };

// Press

export const PRESS = { scale: 0.97 };
export const PRESS_TRANSITION = { duration: 0.1, ease: EASE_OUT_CUBIC };

// Nav glass

export const NAV_GLASS_DISTANCE = 48;
export const NAV_GLASS_ROUTE_TRANSITION = {
  duration: 0.4,
  ease: EASE_OUT_CUBIC,
};

// Scroll to top

export const TO_TOP_TRANSITION = { duration: 1.1, ease: EASE_IN_OUT_QUART };

// Scroll to section

export const TO_SECTION_TRANSITION = TO_TOP_TRANSITION;

// Cover flight

export const PAGE_LEAVE_MS = 250;

export const COVER_FLIGHT_TRANSITION = {
  duration: 0.6,
  ease: EASE_IN_OUT_CIRC,
};

// Nav indicator

export const NAV_INDICATOR_TRANSITION = {
  duration: 0.45,
  ease: EASE_OUT_QUART,
};

export const NAV_SPREAD_TRANSITION = { duration: 0.6, ease: EASE_OUT_QUINT };

// Quotes

const QUOTE_SHIFT = 16;
const QUOTE_OUT = 0.25;
const BADGE_DELAY = 0.7;
const QUOTE_IN = 0.6;

export const badgeSwap = {
  initial: { opacity: 0, y: QUOTE_SHIFT / 2, filter: BLUR_TEXT },
  animate: {
    opacity: 1,
    y: 0,
    filter: BLUR_NONE,
    transition: {
      delay: BADGE_DELAY,
      duration: QUOTE_IN,
      ease: EASE_OUT_QUINT,
      filter: {
        delay: BADGE_DELAY,
        duration: QUOTE_IN * BLUR_SHARE,
        ease: EASE_OUT_CUBIC,
      },
    },
  },
  exit: {
    opacity: 0,
    filter: BLUR_TEXT,
    transition: { duration: QUOTE_OUT, ease: EASE_OUT_CUBIC },
  },
};

export const quoteSwap = {
  hidden: (dir: number) => ({
    opacity: 0,
    x: -QUOTE_SHIFT * dir,
    filter: BLUR_DISPLAY,
    transition: { duration: QUOTE_OUT, ease: EASE_OUT_CUBIC },
    transitionEnd: { visibility: "hidden" as const },
  }),
  shown: (dir: number) => ({
    visibility: "visible" as const,
    opacity: [0, 1],
    x: [QUOTE_SHIFT * dir, 0],
    filter: [BLUR_DISPLAY, BLUR_NONE],
    transition: {
      delay: QUOTE_OUT,
      duration: QUOTE_IN,
      ease: EASE_OUT_QUINT,
      filter: {
        delay: QUOTE_OUT,
        duration: QUOTE_IN * BLUR_SHARE,
        ease: EASE_OUT_CUBIC,
      },
    },
    transitionEnd: SHARP,
  }),
};

// Lightbox

const LIGHTBOX_SHIFT = 24;

const lightboxGlide = { duration: 0.4, ease: EASE_IN_OUT_CUBIC };

export const LIGHTBOX_CLOSE_MS = 300;

export const lightboxClose = { duration: 0.3, ease: EASE_OUT_CUBIC };

export const lightboxSlide = {
  enter: (dir: number) => ({
    opacity: 0,
    x: LIGHTBOX_SHIFT * dir,
    filter: BLUR_DISPLAY,
    transition: lightboxClose,
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: BLUR_NONE,
    transition: lightboxGlide,
    transitionEnd: SHARP,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: -LIGHTBOX_SHIFT * dir,
    filter: BLUR_DISPLAY,
    transition: lightboxGlide,
  }),
};

// Footer reveal

export const FOOTER_OPEN_AT = 9;
export const FOOTER_CLOSE_AT = 16;

// Wordmark

const WORDMARK_SLIDE = 0.9;
const WORDMARK_OVERLAP = 0.15;
const WORDMARK_RETURN = 0.4;
const WORDMARK_LETTER_STEP = 0.035;
const WORDMARK_LETTER_IN = 0.7;
const WORDMARK_LETTER_OUT = 0.2;
const WORDMARK_LETTER_RISE = 10;
const WORDMARK_LETTER_START = WORDMARK_SLIDE - WORDMARK_OVERLAP;
const WORDMARK_EXPAND = 0.55;
const WORDMARK_COLLAPSE = 0.35;
const WORDMARK_EXPAND_PACE = WORDMARK_EXPAND / WORDMARK_SLIDE;
const WORDMARK_EXPAND_LETTER_START = 0.2;
const WORDMARK_EXPAND_LETTER_STEP = WORDMARK_LETTER_STEP * WORDMARK_EXPAND_PACE;
const WORDMARK_EXPAND_LETTER_IN = WORDMARK_LETTER_IN * WORDMARK_EXPAND_PACE;

export const SNAP = { duration: 0 };

export const wordmarkSlide = {
  duration: WORDMARK_SLIDE,
  ease: EASE_IN_OUT_CUBIC,
};

export const wordmarkReturn = {
  duration: WORDMARK_RETURN,
  ease: EASE_OUT_QUART,
};

export const wordmarkExpand = {
  duration: WORDMARK_EXPAND,
  ease: EASE_OUT_QUART,
};

export const wordmarkCollapse = {
  duration: WORDMARK_COLLAPSE,
  ease: EASE_OUT_QUART,
};

const letterIn = (delay: number, duration: number) => ({
  opacity: 1,
  y: 0,
  filter: BLUR_NONE,
  transition: {
    delay,
    duration,
    ease: EASE_OUT_QUINT,
    filter: { delay, duration: duration * BLUR_SHARE, ease: EASE_OUT_CUBIC },
  },
  transitionEnd: SHARP,
});

export const wordmarkLetter = {
  joined: {
    opacity: 0,
    y: WORDMARK_LETTER_RISE,
    filter: BLUR_DISPLAY,
    transition: { duration: WORDMARK_LETTER_OUT, ease: EASE_OUT_CUBIC },
  },
  open: (i: number) =>
    letterIn(
      WORDMARK_LETTER_START + i * WORDMARK_LETTER_STEP,
      WORDMARK_LETTER_IN,
    ),
  expanded: (i: number) =>
    letterIn(
      WORDMARK_EXPAND_LETTER_START + i * WORDMARK_EXPAND_LETTER_STEP,
      WORDMARK_EXPAND_LETTER_IN,
    ),
};

// Pointer label

export const pointerLabel = {
  hidden: {
    opacity: 0,
    scale: 0.82,
    filter: BLUR_DISPLAY,
    transition: { duration: 0.2, ease: EASE_OUT_CUBIC },
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: BLUR_NONE,
    transition: {
      duration: 0.5,
      ease: EASE_OUT_QUINT,
      opacity: { duration: 0.3, ease: EASE_OUT_CUBIC },
      filter: { duration: 0.5 * BLUR_SHARE, ease: EASE_OUT_CUBIC },
    },
    transitionEnd: SHARP,
  },
};

export const pointerLabelText = {
  hidden: {
    opacity: 0,
    filter: BLUR_TEXT,
    transition: { duration: 0.15, ease: EASE_OUT_CUBIC },
  },
  visible: {
    opacity: 1,
    filter: BLUR_NONE,
    transition: { delay: 0.06, duration: 0.3, ease: EASE_OUT_QUINT },
    transitionEnd: SHARP,
  },
};

export const pointerLabelResize = { duration: 0.3, ease: EASE_OUT_QUART };
