import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";

import LoopVideo from "../../components/ui/LoopVideo";
import { coverFlight } from "../../lib/coverFlight";
import { EAGER } from "../../lib/media";
import { enterCard, enterGroup, enterItem, enterLead } from "../../lib/motion";
import type { ImageSource } from "../../types/media";

// Types

export interface HeroProps {
  title: string;
  cover: ImageSource;
  video?: string;
  meta: { label: string; lines: string[] }[];
}

// Hero

export default function StudyHero({ title, cover, video, meta }: HeroProps) {
  const mediaRef = useRef<HTMLElement>(null);
  const [arrival] = useState(() => {
    const flight = coverFlight.current();
    return flight?.src === cover.src ? flight : null;
  });
  const [landing, setLanding] = useState(Boolean(arrival));

  useLayoutEffect(() => {
    const media = mediaRef.current;
    if (!landing || !media) return;
    const { top, left, width, height } = media.getBoundingClientRect();
    coverFlight.land({ top: top + window.scrollY, left, width, height });
  }, [landing]);

  useEffect(
    () => coverFlight.subscribe((flight) => !flight && setLanding(false)),
    [],
  );

  return (
    <motion.header
      className="study-hero page-grid"
      variants={enterGroup}
      initial="hidden"
      animate={landing ? "hidden" : "visible"}
    >
      <div className="study-measure">
        <motion.figure
          ref={mediaRef}
          className="study-hero-media"
          variants={arrival ? undefined : enterCard}
          style={landing ? { visibility: "hidden" } : undefined}
        >
          {video ? (
            <LoopVideo
              src={video}
              poster={arrival?.frame ?? cover.src}
              label={cover.alt}
              width={cover.width}
              height={cover.height}
              startAt={arrival?.time}
              hold={landing}
              eager
            />
          ) : (
            <img
              {...cover}
              {...EAGER}
              decoding="async"
            />
          )}
        </motion.figure>
        <motion.h1
          className="study-hero-title"
          variants={enterLead}
        >
          {title}
        </motion.h1>
        {/* Meta */}
        <dl className="study-hero-meta">
          {meta.map(({ label, lines }) => (
            <motion.div
              key={label}
              variants={enterItem}
            >
              <dt className="study-hero-meta-label">{label}</dt>
              {lines.map((line) => (
                <dd key={line}>{line}</dd>
              ))}
            </motion.div>
          ))}
        </dl>
      </div>
    </motion.header>
  );
}
