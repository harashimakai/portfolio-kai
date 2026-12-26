import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";

import {
  SNAP,
  wordmarkCollapse,
  wordmarkExpand,
  wordmarkLetter,
  wordmarkReturn,
  wordmarkSlide,
} from "../../lib/motion";

// Constants

const JOINED_X = 11.94;
const JOINED_Y = 7.6;
const MONOGRAM_SCALE = 0.7311;

// Cut

const GLYPH_H = { width: 40.0431, height: 35.9822 };
const CUT_TOP = { x: 31.48, y: 5.63 };
const CUT_ANGLE = 102.265;
const CUT_NORMAL = { x: 0.97718, y: 0.21243 };
const CUT_PAD = 12;
const CUT_BOX = {
  width: GLYPH_H.width + CUT_PAD * 2,
  height: GLYPH_H.height + CUT_PAD * 2,
};
const CUT_LENGTH =
  CUT_BOX.width * CUT_NORMAL.x + CUT_BOX.height * CUT_NORMAL.y;
const CUT_REST =
  (CUT_TOP.x - JOINED_X + CUT_PAD - CUT_BOX.width / 2) * CUT_NORMAL.x +
  (CUT_TOP.y - JOINED_Y + CUT_PAD - CUT_BOX.height / 2) * CUT_NORMAL.y +
  CUT_LENGTH / 2;
const CUT_EDGE = 0.75;
const CUT_FEATHER = 16;
const CUT_FADE_TO = 0.8;
const CUT_SOFT_TO = 0.3;
const CUT_MID_FROM = 0.55;
const CUT_MID_TO = 0.6;
const CUT_SHARP_FROM = 0.9;

// Letters

interface Letter {
  char: string;
  italic?: boolean;
}

const FIRST: Letter[] = [{ char: "a" }, { char: "i", italic: true }];
const LAST: Letter[] = [
  { char: "a" },
  { char: "r", italic: true },
  { char: "a" },
  { char: "s" },
  { char: "h", italic: true },
  { char: "i" },
  { char: "m" },
  { char: "a" },
];

// Types

type LetterState = "joined" | "expanded" | "open";

interface Props {
  open: boolean;
  expanded: boolean;
  drop: number;
}

interface LettersProps {
  letters: Letter[];
  from: number;
  state: LetterState;
}

// Letters

function Letters({ letters, from, state }: LettersProps) {
  return (
    <span className="wordmark-letters">
      {letters.map(({ char, italic }, i) => (
        <motion.span
          key={i}
          className={
            italic ? "wordmark-letter wordmark-letter-italic" : "wordmark-letter"
          }
          variants={wordmarkLetter}
          custom={from + i}
          initial={false}
          animate={state}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

// Wordmark

export default function Wordmark({ open, expanded, drop }: Props) {
  const firstRef = useRef<HTMLSpanElement>(null);
  const wasOpen = useRef(open);
  const wasExpanded = useRef(expanded);
  const lastLeftRef = useRef(0);
  const [lastLeft, setLastLeft] = useState(0);
  const x = useMotionValue(0);
  const y = useMotionValue(JOINED_Y);

  // Cut

  const edge = () => {
    const left = CUT_TOP.x - lastLeftRef.current - x.get() + CUT_PAD;
    const top = CUT_TOP.y - y.get() + CUT_PAD;
    return (
      (left - CUT_BOX.width / 2) * CUT_NORMAL.x +
      (top - CUT_BOX.height / 2) * CUT_NORMAL.y +
      CUT_LENGTH / 2
    );
  };

  const reach = () =>
    Math.min(Math.max(CUT_REST - edge(), CUT_EDGE), CUT_FEATHER);

  const band = (stops: [number, number][]) => {
    const at = edge();
    const feather = reach();
    const parts = stops.map(
      ([alpha, share]) =>
        `${alpha ? "#000" : "transparent"} ${at + feather * share}px`,
    );
    return `linear-gradient(${CUT_ANGLE}deg, ${parts.join(", ")})`;
  };

  const fadeMask = useTransform(() =>
    band([
      [0, 0],
      [1, CUT_FADE_TO],
    ]),
  );

  const softMask = useTransform(() =>
    band([
      [1, CUT_SOFT_TO],
      [0, CUT_MID_FROM],
    ]),
  );

  const midMask = useTransform(() =>
    band([
      [0, CUT_SOFT_TO],
      [1, CUT_MID_FROM],
      [1, CUT_MID_TO],
      [0, CUT_SHARP_FROM],
    ]),
  );

  const sharpMask = useTransform(() =>
    band([
      [0, CUT_MID_TO],
      [1, CUT_SHARP_FROM],
    ]),
  );

  const softOpacity = useTransform(
    () => (reach() - CUT_EDGE) / (CUT_FEATHER - CUT_EDGE),
  );

  // Effects

  useLayoutEffect(() => {
    const first = firstRef.current;
    const mark = first?.parentElement;
    if (!first || !mark) return;
    const measure = () => {
      const gap = parseFloat(getComputedStyle(mark).columnGap) || 0;
      const width = parseFloat(getComputedStyle(first).width) || 0;
      lastLeftRef.current = width + gap;
      setLastLeft(width + gap);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(first);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    wasOpen.current = open;
    wasExpanded.current = expanded;
  }, [open, expanded]);

  const spread = open || expanded;
  const state: LetterState = open ? "open" : expanded ? "expanded" : "joined";
  const openToggled = wasOpen.current !== open;
  const expandToggled = wasExpanded.current !== expanded && !open;
  const lift = !openToggled ? SNAP : open ? wordmarkSlide : wordmarkReturn;
  const slide = openToggled
    ? lift
    : !expandToggled
      ? SNAP
      : expanded
        ? wordmarkExpand
        : wordmarkCollapse;

  return (
    <motion.span
      className="wordmark"
      aria-hidden="true"
      initial={false}
      animate={open ? { scale: 1, y: drop } : { scale: MONOGRAM_SCALE, y: 0 }}
      transition={lift}
    >
      {/* First name */}
      <span
        ref={firstRef}
        className="wordmark-word wordmark-word-first"
      >
        <span className="wordmark-glyph wordmark-glyph-k" />
        <Letters
          letters={FIRST}
          from={0}
          state={state}
        />
      </span>
      {/* Last name */}
      <motion.span
        className="wordmark-word wordmark-word-last"
        style={{ x, y }}
        initial={false}
        animate={
          spread ? { x: 0, y: 0 } : { x: JOINED_X - lastLeft, y: JOINED_Y }
        }
        transition={slide}
      >
        <motion.span
          className="wordmark-cut"
          style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
        >
          <motion.span
            className="wordmark-cut-layer"
            style={{ maskImage: sharpMask, WebkitMaskImage: sharpMask }}
          >
            <span className="wordmark-glyph wordmark-glyph-h" />
          </motion.span>
          <motion.span
            className="wordmark-cut-layer wordmark-cut-mid"
            style={{
              maskImage: midMask,
              WebkitMaskImage: midMask,
              opacity: softOpacity,
            }}
          >
            <span className="wordmark-glyph wordmark-glyph-h" />
          </motion.span>
          <motion.span
            className="wordmark-cut-layer wordmark-cut-soft"
            style={{
              maskImage: softMask,
              WebkitMaskImage: softMask,
              opacity: softOpacity,
            }}
          >
            <span className="wordmark-glyph wordmark-glyph-h" />
          </motion.span>
        </motion.span>
        <Letters
          letters={LAST}
          from={FIRST.length}
          state={state}
        />
      </motion.span>
    </motion.span>
  );
}
