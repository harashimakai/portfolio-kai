import { useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import useSlideshow from "../../hooks/useSlideshow";
import type { Step } from "../../hooks/useSlideshow";
import { quoteSwap, revealItem } from "../../lib/motion";
import type { ImageSource } from "../../types/media";

// Constants

const INTERVAL_MS = 6000;
const IN_VIEW_AMOUNT = 0.5;
const CHEVRON = "M6 3.5 10.5 8 6 12.5";

// Types

interface Slide {
  title: string;
  text: string;
  image: ImageSource;
}

interface Props {
  label: string;
  items: Slide[];
}

interface ArrowProps {
  by: Step;
  label: string;
  controls: string;
  onStep: (by: Step) => void;
}

// Arrow

function Arrow({ by, label, controls, onStep }: ArrowProps) {
  return (
    <button
      type="button"
      className={
        by === 1
          ? "study-carousel-arrow is-next"
          : "study-carousel-arrow is-prev"
      }
      aria-label={label}
      aria-controls={controls}
      onClick={() => onStep(by)}
    >
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        focusable="false"
      >
        <path d={CHEVRON} />
      </svg>
    </button>
  );
}

// Carousel

export default function Carousel({ label, items }: Props) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [stopped, setStopped] = useState(false);
  const [focused, setFocused] = useState(false);
  const calm = useReducedMotion();
  const seen = useInView(rootRef, { amount: IN_VIEW_AMOUNT });
  const count = items.length;
  const many = count > 1;
  const still = Boolean(calm) || !many;
  const playing = !still && !stopped && !focused && seen;
  const action = stopped ? "Play" : "Pause";
  const { index, dir, step } = useSlideshow({
    count,
    playing,
    interval: INTERVAL_MS,
  });

  return (
    <motion.div
      ref={rootRef}
      className="study-carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
      {...revealItem}
    >
      <div
        id={`${id}-slides`}
        className="study-carousel-text"
        aria-live={stopped ? "polite" : "off"}
      >
        {items.map(({ title, text }, i) => (
          <motion.div
            key={title}
            className="study-carousel-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
            variants={quoteSwap}
            custom={dir}
            initial={false}
            animate={i === index ? "shown" : "hidden"}
          >
            <h3>{title}</h3>
            <p className="study-card-text">{text}</p>
          </motion.div>
        ))}
      </div>
      <div className="study-carousel-frame">
        <button
          type="button"
          className="study-carousel-stage"
          aria-label={`${action} rotation`}
          data-pointer-label={still ? undefined : action}
          disabled={still}
          onClick={() => setStopped((value) => !value)}
        >
          {items.map(({ title, image }, i) => (
            <motion.img
              key={title}
              {...image}
              className="study-carousel-image"
              loading="lazy"
              decoding="async"
              aria-hidden={i !== index}
              variants={quoteSwap}
              custom={dir}
              initial={false}
              animate={i === index ? "shown" : "hidden"}
            />
          ))}
        </button>
        {many && (
          <>
            <Arrow
              by={-1}
              label="Previous slide"
              controls={`${id}-slides`}
              onStep={step}
            />
            <Arrow
              by={1}
              label="Next slide"
              controls={`${id}-slides`}
              onStep={step}
            />
          </>
        )}
      </div>
      {many && (
        <div className="study-carousel-bar">
          <p
            className="study-carousel-count"
            aria-hidden="true"
          >
            {index + 1} / {count}
          </p>
        </div>
      )}
    </motion.div>
  );
}
