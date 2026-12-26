import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent, TouchEvent } from "react";
import { createPortal } from "react-dom";
import {
  animate,
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import useDialog from "../../hooks/useDialog";
import useMediaQuery from "../../hooks/useMediaQuery";
import { onScreen, settle, tileImage, travel } from "./artFlight";
import { artOrigin, originOf } from "./artOrigin";
import {
  LIGHTBOX_CLOSE_MS,
  lightboxClose,
  lightboxSlide,
} from "../../lib/motion";
import { PHONE_QUERY } from "../../lib/media";
import type { Artwork } from "../../types/artwork";

// Types

interface Props {
  artworks: Artwork[];
  index: number | null;
  onChange: (index: number | null) => void;
}

// Constants

const SWIPE_MIN_PX = 48;
const SWIPE_AXIS_RATIO = 1.5;

// Types

type Phase = "closed" | "open" | "leaving";

// Lightbox

export default function ArtLightbox({ artworks, index, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const dirRef = useRef(1);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const calm = useReducedMotion();
  const phone = useMediaQuery(PHONE_QUERY);
  const open = index !== null;
  const [shown, setShown] = useState<{ item: Artwork; index: number } | null>(
    null,
  );
  const [phase, setPhase] = useState<Phase>("closed");
  const [settled, setSettled] = useState(true);
  const [arrived, setArrived] = useState(false);
  const phaseRef = useRef<Phase>("closed");
  const shownId = shown?.item.id;

  const total = artworks.length;

  // Navigation

  const step = (delta: number) => {
    if (index === null || total === 0) return;
    dirRef.current = delta < 0 ? -1 : 1;
    onChange((index + delta + total) % total);
  };

  // Effects

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    if (index === null) return;
    if (phaseRef.current !== "open") setSettled(false);
    setShown({ item: artworks[index], index });
    setPhase("open");
  }, [index, artworks]);

  useLayoutEffect(() => {
    if (phase === "closed" || !arrived || phone || !shownId) return;
    const tile = tileImage(shownId);
    if (!tile) return;
    tile.style.visibility = "hidden";
    return () => {
      tile.style.visibility = "";
    };
  }, [phase, arrived, phone, shownId]);

  useLayoutEffect(() => {
    const image = imageRef.current;
    if (phase !== "open" || !shown || !image) return;
    const from = artOrigin.take();
    if (!from || calm || phone) {
      setArrived(true);
      setSettled(true);
      return;
    }

    setSettled(false);
    let controls: ReturnType<typeof travel>;
    let done = false;
    const land = () => {
      done = true;
      settle(image);
      setSettled(true);
    };
    const run = () => {
      image.style.visibility = "";
      setArrived(true);
      controls = travel(image, from, true);
      if (controls) controls.then(land);
      else land();
    };
    if (image.complete && image.naturalWidth) run();
    else {
      image.style.visibility = "hidden";
      image.addEventListener("load", run, { once: true });
    }
    return () => {
      image.removeEventListener("load", run);
      image.style.visibility = "";
      if (done) return;
      controls?.stop();
      settle(image);
    };
  }, [phase, shown, calm, phone]);

  useEffect(() => {
    if (!open && phaseRef.current === "open") setPhase("leaving");
  }, [open]);

  useLayoutEffect(() => {
    if (phase !== "leaving") return;
    const image = imageRef.current;
    const tile = shownId ? tileImage(shownId) : null;
    let live = true;
    const finish = () => {
      if (!live) return;
      setPhase("closed");
      setShown(null);
      setArrived(false);
    };
    const back =
      image && tile && !calm && !phone && onScreen(tile)
        ? travel(image, originOf(tile), false)
        : undefined;
    const controls =
      back ?? (image ? animate(image, { opacity: [1, 0] }, lightboxClose) : null);
    let timer = 0;
    if (controls) controls.then(finish);
    else timer = window.setTimeout(finish, LIGHTBOX_CLOSE_MS);
    return () => {
      live = false;
      window.clearTimeout(timer);
      controls?.stop();
      if (image) settle(image);
    };
  }, [phase]);

  useDialog(rootRef, {
    open: phase !== "closed",
    onClose: () => onChange(null),
    initialFocus: closeRef,
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, total, onChange]);

  // Handlers

  const tab = open ? 0 : -1;
  const pose = phone && phase !== "open" ? "enter" : "center";
  const dir = dirRef.current;
  const swallow = (e: MouseEvent) => e.stopPropagation();

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchRef.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchRef.current;
    touchRef.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * SWIPE_AXIS_RATIO) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const shell = document.querySelector(".site-shell");
  if (!shell) return null;

  return createPortal(
    <div
      ref={rootRef}
      className="art-lightbox"
      data-state={phase}
      data-settled={settled ? "true" : "false"}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label={shown?.item.title}
      onClick={() => onChange(null)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {shown && (
        <>
          {/* Bar */}
          <div className="art-lightbox-bar">
            <p className="art-lightbox-count">
              {String(shown.index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              className="art-lightbox-control"
              onClick={() => onChange(null)}
              aria-label="Close"
              tabIndex={tab}
            >
              <span className="art-lightbox-label">Close</span>
            </button>
          </div>

          <div className="art-lightbox-inner">
            <div className="art-lightbox-row">
              {/* Image */}
              <AnimatePresence
                mode="wait"
                custom={dir}
                initial={phone}
              >
                <motion.figure
                  key={shown.item.id}
                  className="art-lightbox-figure"
                  variants={lightboxSlide}
                  custom={dir}
                  initial="enter"
                  animate={pose}
                  exit="exit"
                  onClick={swallow}
                >
                  <img
                    ref={imageRef}
                    src={shown.item.expandedUrl ?? shown.item.thumbnailUrl}
                    alt={shown.item.title}
                    decoding="async"
                  />
                </motion.figure>
              </AnimatePresence>

              {/* Info */}
              <div className="art-lightbox-side">
                <AnimatePresence
                  mode="wait"
                  custom={dir}
                  initial={phone}
                >
                  <motion.div
                    key={shown.item.id}
                    className="art-lightbox-side-inner"
                    variants={lightboxSlide}
                    custom={dir}
                    initial="enter"
                    animate={pose}
                    exit="exit"
                    onClick={swallow}
                  >
                    <aside className="art-lightbox-info">
                      <p className="art-lightbox-title">
                        {shown.item.title}
                      </p>
                      <p className="art-lightbox-meta">
                        {shown.item.medium} · {shown.item.year}
                      </p>
                      <p className="art-lightbox-desc">
                        {shown.item.fullDescription ??
                          shown.item.shortDescription}
                      </p>
                    </aside>

                    <div className="art-lightbox-nav">
                      <button
                        type="button"
                        className="art-lightbox-nav-button"
                        onClick={() => step(-1)}
                        aria-label="Previous piece"
                        tabIndex={tab}
                      >
                        <span className="art-lightbox-label">Prev</span>
                      </button>
                      <button
                        type="button"
                        className="art-lightbox-nav-button"
                        onClick={() => step(1)}
                        aria-label="Next piece"
                        tabIndex={tab}
                      >
                        <span className="art-lightbox-label">Next</span>
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </>
      )}
    </div>,
    shell,
  );
}
