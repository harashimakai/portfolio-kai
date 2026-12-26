import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { motion } from "motion/react";

import useGridSpan from "../../hooks/useGridSpan";
import { gridMetrics } from "../../lib/grid";
import { enterItem } from "../../lib/motion";
import { HOME_STATS_NARROW, HOME_STATS_WIDE } from "../../data/home";
import type { Stat } from "../../types/stat";

// Constants

const VALUE_SPAN = 2;
const HUG_SHARE = 0.25;
const LABELS = [...HOME_STATS_WIDE, ...HOME_STATS_NARROW];

// Helpers

const width = (el: HTMLElement) => el.getBoundingClientRect().width;

// Types

interface ValueProps {
  stat: Stat;
}

// Value

function StatValue({ stat }: ValueProps) {
  const { text, link } = stat;
  return (
    <>
      {text}
      {link && (
        <a
          className="link-underline"
          href={link.href}
          data-text={link.label}
          {...(link.external && {
            target: "_blank",
            rel: "noopener noreferrer",
          })}
        >
          {link.label}
        </a>
      )}
    </>
  );
}

// Stats

export default function HomeStats() {
  const gridRef = useRef<HTMLDListElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const wideRef = useRef<HTMLDivElement>(null);
  const narrowRef = useRef<HTMLDivElement>(null);
  const labelSpan = useGridSpan(gridRef, labelsRef, width);
  const wideSpan = useGridSpan(gridRef, wideRef, width, VALUE_SPAN);
  const narrowSpan = useGridSpan(gridRef, narrowRef, width, VALUE_SPAN);

  const wide = wideSpan === VALUE_SPAN;
  const valueSpan = wide ? wideSpan : narrowSpan;
  const stats = wide ? HOME_STATS_WIDE : HOME_STATS_NARROW;
  const spans = {
    "--label-span": labelSpan,
    "--value-span": valueSpan,
  } as CSSProperties;

  // Hug

  useLayoutEffect(() => {
    const grid = gridRef.current;
    const sizer = (wide ? wideRef : narrowRef).current;
    if (!grid || !sizer) return;

    const update = () => {
      const { column, columns, width: room } = gridMetrics(grid);
      const spare = room(valueSpan) - width(sizer);
      const free = labelSpan + valueSpan < columns;
      const shift = free && spare > column * HUG_SHARE ? Math.floor(spare) : 0;
      grid.style.setProperty("--stats-shift", `${shift}px`);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(grid);
    observer.observe(sizer);
    return () => observer.disconnect();
  }, [wide, labelSpan, valueSpan]);

  return (
    <>
      <dl
        ref={gridRef}
        className="home-intro-stats page-grid"
        style={spans}
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            className="home-intro-stat"
            variants={enterItem}
          >
            <dt className="home-intro-stat-label">{stat.label}</dt>
            <dd className="home-intro-stat-value">
              <StatValue stat={stat} />
            </dd>
          </motion.div>
        ))}
      </dl>
      {/* Sizers */}
      <div
        className="home-intro-sizers"
        aria-hidden="true"
      >
        <div ref={labelsRef}>
          {LABELS.map((stat, i) => (
            <span key={i}>{stat.label}</span>
          ))}
        </div>
        <div ref={wideRef}>
          {HOME_STATS_WIDE.map((stat) => (
            <span key={stat.label}>
              {stat.text}
              {stat.link?.label}
            </span>
          ))}
        </div>
        <div ref={narrowRef}>
          {HOME_STATS_NARROW.map((stat) => (
            <span key={stat.label}>
              {stat.text}
              {stat.link?.label}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
