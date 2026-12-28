import { useId, useRef, useState } from "react";
import type {
  CSSProperties,
  KeyboardEvent,
  PointerEvent,
  ReactNode,
} from "react";
import { AnimatePresence, motion, useInView } from "motion/react";

import { badgeSwap, quoteSwap, revealItem } from "../../lib/motion";
import { Bullets } from "./StudyText";

// Constants

const CHEVRON = "M6 3.5 10.5 8 6 12.5";
const PIN_SIZE = 43;
const PIN_PAD_X = 19;
const PIN_PAD_Y = 16;
const PIN_GAP = 13;
const AVATAR_SIZE = 32;
const PIN_MARGIN = 16;
const PIN_LEAD_S = 0.2;
const PIN_STAGGER_S = 0.25;

// Types

interface Author {
  name: string;
  avatar: string;
}

interface Comment {
  x: number;
  y: number;
  message: string;
}

interface TimelineStep {
  badge?: string;
  note?: string;
  changes?: string[];
  comments?: Comment[];
}

interface Props {
  label: string;
  title: string;
  text: string;
  author: Author;
  steps: TimelineStep[];
  card: (index: number) => ReactNode;
}

interface PinProps extends Comment {
  author: Author;
  order: number;
  shown: boolean;
}

interface Size {
  width: number;
  height: number;
  shift: number;
}

// Pin

function Pin({ x, y, message, author, order, shown }: PinProps) {
  const rootRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  const open = shown && size !== null;

  // Handlers

  const expand = () => {
    const root = rootRef.current;
    const body = bodyRef.current;
    if (!root || !body) return;
    const width =
      PIN_PAD_X + AVATAR_SIZE + PIN_GAP + body.offsetWidth + PIN_PAD_X;
    const height = Math.max(PIN_SIZE, body.offsetHeight + PIN_PAD_Y * 2);
    const edge = document.documentElement.clientWidth - PIN_MARGIN;
    const room = edge - root.getBoundingClientRect().left;
    setSize({ width, height, shift: Math.min(0, room - width) });
  };

  const collapse = () => setSize(null);

  const toggleByTouch = (event: PointerEvent) => {
    if (event.pointerType === "mouse") return;
    if (size) collapse();
    else expand();
  };

  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === "Escape") collapse();
  };

  const classes = ["study-pin", shown && "is-shown", open && "is-open"]
    .filter(Boolean)
    .join(" ");
  const style = {
    left: `${x}%`,
    top: `${y}%`,
    "--pin-delay": `${PIN_LEAD_S + order * PIN_STAGGER_S}s`,
    "--pin-w": open ? `${size.width}px` : undefined,
    "--pin-h": open ? `${size.height}px` : undefined,
    "--pin-shift": open ? `${size.shift}px` : undefined,
  } as CSSProperties;

  return (
    <button
      ref={rootRef}
      type="button"
      className={classes}
      style={style}
      aria-expanded={open}
      aria-label={`Comment from ${author.name}: ${message}`}
      tabIndex={shown ? 0 : -1}
      onMouseEnter={expand}
      onMouseLeave={collapse}
      onFocus={expand}
      onBlur={collapse}
      onPointerUp={toggleByTouch}
      onKeyDown={closeOnEscape}
    >
      <span className="study-pin-tail" />
      <span className="study-pin-bubble">
        <img
          className="study-pin-avatar"
          src={author.avatar}
          alt=""
          width={AVATAR_SIZE}
          height={AVATAR_SIZE}
          loading="lazy"
          decoding="async"
        />
        <span
          ref={bodyRef}
          className="study-pin-body"
        >
          <span className="study-pin-byline">
            <span className="study-pin-name">{author.name}</span>
            <span className="study-pin-time">Just now</span>
          </span>
          <span className="study-pin-message">{message}</span>
        </span>
      </span>
    </button>
  );
}

// Timeline

export default function Timeline({
  label,
  title,
  text,
  author,
  steps,
  card,
}: Props) {
  const id = useId();
  const [{ index, dir }, setSlide] = useState({ index: 0, dir: 1 });
  const count = steps.length;
  const last = count - 1;
  const bodyRef = useRef<HTMLDivElement>(null);
  const seen = useInView(bodyRef, { once: true, amount: 0.4 });
  const { badge } = steps[index];

  // Navigation

  const show = (next: number) => {
    const target = Math.min(Math.max(next, 0), last);
    setSlide((now) =>
      target === now.index
        ? now
        : { index: target, dir: target > now.index ? 1 : -1 },
    );
  };

  const stepByKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") show(index + 1);
    if (event.key === "ArrowLeft") show(index - 1);
  };

  return (
    <motion.div
      className="study-timeline"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={stepByKey}
      {...revealItem}
    >
      <div>
        <h3>{title}</h3>
        <p className="study-card-text">{text}</p>
      </div>
      <div
        ref={bodyRef}
        className="study-timeline-body"
      >
        <AnimatePresence>
          {badge && (
            <motion.span
              key={badge}
              className="study-timeline-badge"
              {...badgeSwap}
            >
              {badge}
            </motion.span>
          )}
        </AnimatePresence>
        <div className="study-timeline-main">
          <div className="study-timeline-stage">
            <div className="study-timeline-card">
              {card(index)}
              {steps.map(({ comments = [] }, i) =>
                comments.map((comment, order) => (
                  <Pin
                    key={comment.message}
                    {...comment}
                    author={author}
                    order={order}
                    shown={seen && i === index}
                  />
                )),
              )}
            </div>
          </div>
          <button
            type="button"
            className="study-carousel-arrow study-timeline-arrow is-prev"
            aria-label="Previous step"
            aria-controls={`${id}-notes`}
            disabled={index === 0}
            onClick={() => show(index - 1)}
          >
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              focusable="false"
            >
              <path d={CHEVRON} />
            </svg>
          </button>
          <button
            type="button"
            className="study-carousel-arrow study-timeline-arrow is-next"
            aria-label="Next step"
            aria-controls={`${id}-notes`}
            disabled={index === last}
            onClick={() => show(index + 1)}
          >
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              focusable="false"
            >
              <path d={CHEVRON} />
            </svg>
          </button>
          <div className="study-timeline-progress">
            <div className="study-timeline-steps">
              {steps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={
                    i <= index
                      ? "study-timeline-step is-done"
                      : "study-timeline-step"
                  }
                  aria-label={`Step ${i + 1} of ${count}`}
                  aria-current={i === index ? "step" : undefined}
                  aria-controls={`${id}-notes`}
                  onClick={() => show(i)}
                />
              ))}
            </div>
          </div>
        </div>
        <div
          id={`${id}-notes`}
          className="study-timeline-notes"
          aria-live="polite"
        >
          {steps.map(({ note, changes }, i) => (
            <motion.div
              key={i}
              className="study-timeline-note"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
              variants={quoteSwap}
              custom={dir}
              initial={false}
              animate={i === index ? "shown" : "hidden"}
            >
              {note && <p className="study-card-text">{note}</p>}
              {changes && <Bullets items={changes} />}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
