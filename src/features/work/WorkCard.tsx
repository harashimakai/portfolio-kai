import { useRef } from "react";
import type { MouseEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useReducedMotion } from "motion/react";

import useInViewPlayback from "../../hooks/useInViewPlayback";
import { coverFlight, frameOf } from "../../lib/coverFlight";
import { PHONE_QUERY } from "../../lib/media";
import { PAGE_LEAVE_MS } from "../../lib/motion";
import type { WorkItem } from "../../types/workItem";

// Constants

const LEAVING = "is-leaving";

// Types

interface Props {
  item: WorkItem;
}

// Media

function Media({ item }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const calm = useReducedMotion();

  useInViewPlayback(ref, !calm);

  if (!item.video)
    return (
      <img
        loading="lazy"
        decoding="async"
        src={item.image}
        alt={item.title}
      />
    );

  return (
    <video
      ref={ref}
      src={item.video}
      poster={item.image}
      preload="none"
      aria-label={item.title}
      muted
      loop
      playsInline
      disablePictureInPicture
    />
  );
}

// Card

export default function WorkCard({ item }: Props) {
  const calm = useReducedMotion();
  const navigate = useNavigate();

  const fly = (event: MouseEvent<HTMLAnchorElement>) => {
    const plain =
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey;
    const image = event.currentTarget.querySelector(".work-card-image");
    const phone = window.matchMedia(PHONE_QUERY).matches;
    if (calm || phone || !plain || !image) return;
    const { top, left, width, height } = image.getBoundingClientRect();
    const inner = image.querySelector("img, video");
    const zoom = inner ? inner.getBoundingClientRect().width / width : 1;
    const shell = event.currentTarget.closest(".site-shell");
    if (shell?.classList.contains(LEAVING)) {
      event.preventDefault();
      return;
    }
    const video = inner instanceof HTMLVideoElement ? inner : null;
    const frame = video && frameOf(video);
    coverFlight.start({
      src: item.image,
      from: { top, left, width, height },
      zoom: zoom || 1,
      frame,
      time: video && frame ? video.currentTime : 0,
    });
    if (!shell) return;
    event.preventDefault();
    shell.classList.add(LEAVING);
    window.setTimeout(() => navigate(item.to), PAGE_LEAVE_MS);
  };

  return (
    <Link
      to={item.to}
      className="work-card"
      data-pointer-label="View project"
      onClick={fly}
    >
      <div className="work-card-image">
        <Media item={item} />
      </div>
      <div className="work-card-meta">
        <p className="work-card-text">
          <span className="work-card-title">{item.title}</span>
          <span
            className="work-card-slash"
            aria-hidden="true"
          >
            /
          </span>
          <span className="work-card-summary">{item.summary}</span>
        </p>
        <p className="work-card-info">
          {item.context} · {item.date}
        </p>
      </div>
    </Link>
  );
}
