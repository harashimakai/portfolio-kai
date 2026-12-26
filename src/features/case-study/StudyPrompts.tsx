import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import { revealItem } from "../../lib/motion";

// Constants

const TYPE_MS = 45;
const HOLD_MS = 2400;
const DELETE_MS = 22;
const NEXT_MS = 350;
const CALM_MS = 3200;
const CARET = "|";

// Types

interface Props {
  label: string;
  prompts: string[];
}

// Prompts

export default function StudyPrompts({ label, prompts }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const cursor = useRef({
    line: 0,
    length: prompts[0]?.length ?? 0,
    erasing: false,
  });
  const [text, setText] = useState(prompts[0] ?? "");
  const calm = useReducedMotion();
  const seen = useInView(ref);
  const longest = prompts.reduce((a, b) => (b.length > a.length ? b : a), "");

  // Typing

  useEffect(() => {
    if (!seen || prompts.length < 2) return;
    const at = cursor.current;
    let timer = 0;

    const wait = (delay: number) => {
      timer = window.setTimeout(tick, delay);
    };

    const advance = () => {
      at.line = (at.line + 1) % prompts.length;
    };

    function tick() {
      const full = prompts[at.line];
      if (calm) {
        advance();
        at.length = prompts[at.line].length;
        at.erasing = false;
        setText(prompts[at.line]);
        wait(CALM_MS);
      } else if (!at.erasing && at.length < full.length) {
        at.length += 1;
        setText(full.slice(0, at.length));
        wait(TYPE_MS);
      } else if (!at.erasing) {
        at.erasing = true;
        wait(HOLD_MS);
      } else if (at.length > 0) {
        at.length -= 1;
        setText(full.slice(0, at.length));
        wait(DELETE_MS);
      } else {
        at.erasing = false;
        advance();
        wait(NEXT_MS);
      }
    }

    wait(calm ? CALM_MS : TYPE_MS);
    return () => window.clearTimeout(timer);
  }, [seen, calm, prompts]);

  return (
    <motion.div
      ref={ref}
      className="study-ask"
      {...revealItem}
    >
      <div className="study-ask-box">
        <p className="study-ask-label">{label}</p>
        <p className="study-ask-text">
          <span className="sr-only">{prompts.join("; ")}</span>
          <span
            className="study-ask-sizer"
            aria-hidden="true"
          >
            {longest}
            {CARET}
          </span>
          <span
            className="study-ask-typed"
            aria-hidden="true"
          >
            {text}
            <span className="study-ask-caret">{CARET}</span>
          </span>
        </p>
      </div>
    </motion.div>
  );
}
