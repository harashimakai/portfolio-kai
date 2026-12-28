import { motion } from "motion/react";

import LoopVideo from "../../components/ui/LoopVideo";
import { enterCard, revealCard, revealGroup } from "../../lib/motion";
import type { MediaSource } from "../../types/media";

// Constants

const MARKS = {
  pro: "M2.5 8.5l3.5 3.5 7.5-8",
  con: "M3.5 3.5l9 9M12.5 3.5l-9 9",
};
const MARK_NAMES = { pro: "Pro", con: "Con" };

// Types

interface Option {
  title: string;
  media: MediaSource;
  final?: boolean;
  pros?: string[];
  cons?: string[];
}

type PointsProps = Pick<Option, "pros" | "cons">;

// Helpers

const ratioOf = ({ width, height }: MediaSource) => `${width} / ${height}`;

// Frame

function Frame({ media }: { media: MediaSource }) {
  if ("poster" in media) return <LoopVideo {...media} />;
  return (
    <img
      {...media}
      loading="lazy"
      decoding="async"
    />
  );
}

// Points

function Points({ pros = [], cons = [] }: PointsProps) {
  const points = [
    ...pros.map((text) => ({ kind: "pro" as const, text })),
    ...cons.map((text) => ({ kind: "con" as const, text })),
  ];

  return (
    <ul className="study-points">
      {points.map(({ kind, text }) => (
        <li
          key={text}
          className="study-point"
        >
          <span
            className={`study-point-mark is-${kind}`}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 16 16"
              focusable="false"
            >
              <path d={MARKS[kind]} />
            </svg>
          </span>
          <span>
            <span className="sr-only">{MARK_NAMES[kind]}: </span>
            {text}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Options

interface OptionsProps {
  items: Option[];
  side?: boolean;
  early?: boolean;
}

export function Options({
  items,
  side = false,
  early = false,
}: OptionsProps) {
  const aspectRatio = ratioOf(items[0].media);
  const staged = early || items.some(({ final }) => final);

  return (
    <motion.div
      className={side ? "study-options is-side" : "study-options"}
      {...revealGroup}
    >
      {items.map(({ title, media, final, pros, cons }) => (
        <motion.div
          key={title}
          className="study-option"
          variants={enterCard}
        >
          <figure
            className="study-frame"
            style={{ aspectRatio }}
          >
            <Frame media={media} />
          </figure>
          <div className="study-option-info">
            <div className="study-option-head">
              <h3>{title}</h3>
              {final && (
                <span className="study-option-badge is-final">
                  Final Prototype
                </span>
              )}
              {staged && !final && (
                <span className="study-option-badge">Early Iteration</span>
              )}
            </div>
            <Points
              pros={pros}
              cons={cons}
            />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

// Figures

interface Figure {
  media: MediaSource;
  label: string;
}

export function Figures({ items }: { items: Figure[] }) {
  return (
    <motion.div
      className="study-figures"
      {...revealGroup}
    >
      {items.map(({ media, label }) => (
        <motion.figure
          key={label}
          className="study-figure"
          variants={enterCard}
        >
          <div
            className="study-frame"
            style={{ aspectRatio: ratioOf(media) }}
          >
            <Frame media={media} />
          </div>
          <figcaption>{label}</figcaption>
        </motion.figure>
      ))}
    </motion.div>
  );
}

// Media

export function Media({ media }: { media: MediaSource }) {
  return (
    <motion.figure
      className="study-frame"
      style={{ aspectRatio: ratioOf(media) }}
      {...revealCard}
    >
      <Frame media={media} />
    </motion.figure>
  );
}
