import type { CSSProperties, ReactNode } from "react";
import { motion } from "motion/react";

import { enterCard, enterItem, revealGroup } from "../../lib/motion";
import { Bullets } from "./StudyText";
import type { ImageSource } from "../../types/media";

// Types

interface Card {
  title: string;
  text?: ReactNode;
  bullets?: string[];
  note?: string;
  logo?: string;
  image?: ImageSource;
}

interface Column {
  title: ReactNode;
  text?: ReactNode;
  bullets?: string[];
}

interface Lesson {
  title: ReactNode;
  text: ReactNode;
}

interface Stat {
  value: string;
  label: string;
}

interface ColumnsProps {
  items: Column[];
  level?: 3 | 4;
}

// Cards

export function Cards({ items }: { items: Card[] }) {
  return (
    <motion.div
      className="study-cards"
      {...revealGroup}
    >
      {items.map(({ title, text, bullets, note, logo, image }) => (
        <motion.div
          key={title}
          className="study-card"
          variants={enterCard}
        >
          {logo && (
            <span
              className="study-card-logo"
              style={{ "--logo": `url("${logo}")` } as CSSProperties}
              aria-hidden="true"
            />
          )}
          {image && (
            <div className="study-card-image">
              <img
                {...image}
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
          <div>
            <h3>{title}</h3>
            {note && <p className="study-accent">{note}</p>}
            {text && <p className="study-card-text">{text}</p>}
            {bullets && <Bullets items={bullets} />}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

// Columns

export function Columns({ items, level = 3 }: ColumnsProps) {
  const Title = `h${level}` as const;

  return (
    <motion.div
      className="study-columns"
      {...revealGroup}
    >
      {items.map(({ title, text, bullets }, i) => (
        <motion.div
          key={i}
          variants={enterItem}
        >
          <Title>{title}</Title>
          {text && <p className="study-columns-text">{text}</p>}
          {bullets && <Bullets items={bullets} />}
        </motion.div>
      ))}
    </motion.div>
  );
}

// Numbered

export function Numbered({ items }: { items: Lesson[] }) {
  return (
    <motion.ol
      className="study-numbered"
      {...revealGroup}
    >
      {items.map(({ title, text }, i) => (
        <motion.li
          key={i}
          className="study-numbered-item"
          variants={enterItem}
        >
          <span
            className="study-numbered-index"
            aria-hidden="true"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3>{title}</h3>
            <p className="study-numbered-text">{text}</p>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}

// Stats

export function Stats({ items }: { items: Stat[] }) {
  return (
    <motion.dl
      className="study-stats"
      {...revealGroup}
    >
      {items.map(({ value, label }) => (
        <motion.div
          key={label}
          className="study-stat"
          variants={enterItem}
        >
          <dt className="study-stat-label">{label}</dt>
          <dd className="study-stat-value">{value}</dd>
        </motion.div>
      ))}
    </motion.dl>
  );
}

// Quotes

export function Quotes({ items }: { items: string[] }) {
  return (
    <motion.div
      className="study-quotes"
      {...revealGroup}
    >
      {items.map((quote) => (
        <motion.blockquote
          key={quote}
          className="study-quote"
          variants={enterCard}
        >
          “{quote}”
        </motion.blockquote>
      ))}
    </motion.div>
  );
}
