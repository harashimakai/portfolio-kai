import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import useSlideshow from "../../hooks/useSlideshow";
import type { Step } from "../../hooks/useSlideshow";
import { quoteSwap, revealItem } from "../../lib/motion";
import { QUOTES } from "../../data/quotes";

// Constants

const COUNT = QUOTES.length;
const INTERVAL_MS = 9000;
const SWIPE_MIN = 50;
const IN_VIEW_AMOUNT = 0.5;

// Helpers

const wrap = (index: number) => (index + COUNT) % COUNT;

// Quotes

export default function AboutQuotes() {
  const id = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [away, setAway] = useState(false);
  const calm = useReducedMotion();
  const seen = useInView(stageRef, { amount: IN_VIEW_AMOUNT });
  const playing = !calm && !stopped && !hovered && !focused && !away && seen;
  const { index, dir, show } = useSlideshow({
    count: COUNT,
    playing,
    interval: INTERVAL_MS,
  });

  // Navigation

  const choose = (next: number, by?: Step) => {
    setStopped(true);
    show(next, by);
  };

  // Visibility

  useEffect(() => {
    const onChange = () => setAway(document.hidden);
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  // Swipe

  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
  };

  const onPointerUp = (event: PointerEvent) => {
    const start = drag.current;
    drag.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy)) return;
    if (event.pointerType === "mouse" && window.getSelection()?.toString())
      return;
    const by = dx < 0 ? 1 : -1;
    choose(wrap(index + by), by);
  };

  // Keyboard

  const onKeyDown = (event: KeyboardEvent) => {
    const targets: Record<string, [number, Step?]> = {
      ArrowRight: [wrap(index + 1), 1],
      ArrowLeft: [wrap(index - 1), -1],
      Home: [0],
      End: [COUNT - 1],
    };
    const target = targets[event.key];
    if (!target) return;
    event.preventDefault();
    choose(...target);
    dotsRef.current
      ?.querySelectorAll<HTMLButtonElement>("button")
      [target[0]]?.focus();
  };

  return (
    <motion.section
      className="about-quotes"
      aria-roledescription="carousel"
      aria-label="Quotes"
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      {...revealItem}
    >
      {/* Stage */}
      <div
        ref={stageRef}
        className="about-quote-stage"
        aria-live={playing ? "off" : "polite"}
        onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        {QUOTES.map((quote, i) => (
          <motion.figure
            key={i}
            id={`${id}-quote-${i}`}
            className="about-quote"
            role="tabpanel"
            aria-labelledby={`${id}-dot-${i}`}
            aria-hidden={i !== index}
            variants={quoteSwap}
            custom={dir}
            initial={false}
            animate={i === index ? "shown" : "hidden"}
          >
            <blockquote className="about-quote-text">
              {quote.node}
            </blockquote>
            <figcaption className="about-quote-credit">
              — {quote.author}
            </figcaption>
          </motion.figure>
        ))}
      </div>
      {/* Dots */}
      <div
        ref={dotsRef}
        className="about-quote-dots"
        role="tablist"
        aria-label="Choose a quote"
        onKeyDown={onKeyDown}
      >
        {QUOTES.map((quote, i) => (
          <button
            key={i}
            type="button"
            id={`${id}-dot-${i}`}
            className="about-quote-dot"
            role="tab"
            aria-selected={i === index}
            aria-controls={`${id}-quote-${i}`}
            aria-label={`Quote ${i + 1} of ${COUNT}: ${quote.author}`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => choose(i)}
          />
        ))}
      </div>
    </motion.section>
  );
}
