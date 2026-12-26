import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { motion } from "motion/react";

import { artOrigin } from "./artOrigin";
import { enterCard, enterGroup } from "../../lib/motion";
import {
  FINE_POINTER_QUERY,
  PHONE_QUERY,
  TABLET_QUERY,
} from "../../lib/media";
import type { Artwork } from "../../types/artwork";

// Constants

const OPENING = "is-opening";
const MOSAIC_SIZES = `${PHONE_QUERY} 100vw, 22vw`;
const CLEAR_MS = 120;
const SETTLE_MS = 900;

// Types

export interface TileLayout {
  aspect?: string;
  image?: "thumbnail" | "expanded";
  position?: string;
  naturalOnPhones?: boolean;
}

export type GalleryRow =
  | { kind: "mosaic"; ids: string[]; columns?: string }
  | {
      kind: "feature";
      crop: string;
      natural: string;
      naturalFirst?: boolean;
      height?: string;
      ratio?: string;
    };

interface Props {
  artworks: Artwork[];
  onOpen: (index: number) => void;
  layout: Record<string, TileLayout>;
  rows: GalleryRow[];
}

// Gallery

export default function ArtGallery({
  artworks,
  onOpen,
  layout,
  rows,
}: Props) {
  const indexOf = (id: string) => artworks.findIndex((p) => p.id === id);
  const named = new Set(
    rows.flatMap((r) =>
      r.kind === "feature" ? [r.crop, r.natural] : r.ids,
    ),
  );
  const rest = artworks
    .map((_, i) => i)
    .filter((i) => !named.has(artworks[i].id));

  const tile = (index: number, role?: "lead" | "fill") => {
    const artwork = artworks[index];
    const tileLayout = layout[artwork.id];
    return (
      <Tile
        key={artwork.id}
        artwork={artwork}
        aspect={role ? undefined : tileLayout?.aspect}
        image={tileLayout?.image}
        position={tileLayout?.position}
        naturalOnPhones={tileLayout?.naturalOnPhones}
        role={role}
        onOpen={() => onOpen(index)}
      />
    );
  };

  return (
    <section className="art-gallery">
      <motion.div
        className="art-layout"
        variants={enterGroup}
        initial="hidden"
        animate="visible"
      >
        {rows.map((row, r) =>
          row.kind === "feature" ? (
            <FeatureRow
              key={r}
              row={row}
            >
              {row.naturalFirst
                ? [tile(indexOf(row.natural), "lead"), tile(indexOf(row.crop), "fill")]
                : [tile(indexOf(row.crop), "fill"), tile(indexOf(row.natural), "lead")]}
            </FeatureRow>
          ) : (
            <motion.div
              key={r}
              variants={enterCard}
              className={row.columns ? "art-mosaic art-mosaic-custom" : "art-mosaic"}
              style={
                row.columns
                  ? ({ "--art-columns": row.columns } as CSSProperties)
                  : undefined
              }
            >
              {row.ids.map((id) => tile(indexOf(id)))}
            </motion.div>
          ),
        )}
        {rest.length > 0 && (
          <div className="art-mosaic">{rest.map((i) => tile(i))}</div>
        )}
      </motion.div>
    </section>
  );
}

// Feature row

type FeatureRowProps = {
  row: Extract<GalleryRow, { kind: "feature" }>;
  children: ReactNode;
};

function FeatureRow({ row, children }: FeatureRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const [snapped, setSnapped] = useState(false);
  const [animate, setAnimate] = useState(false);

  // Effects

  useLayoutEffect(() => {
    const el = ref.current;
    if (!row.height || !row.ratio || !el) return;
    const [w, h] = row.ratio.split("/").map(Number);
    const leadRatio = w / h;
    let armed = false;
    let raf = 0;
    const measure = () => {
      if (window.matchMedia(TABLET_QUERY).matches) return true;
      const img = el.querySelector<HTMLImageElement>(".art-tile-fill img");
      if (!img?.naturalWidth || !probe.current) return null;
      const fillRatio = img.naturalWidth / img.naturalHeight;
      const height = probe.current.offsetHeight;
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      const room = el.clientWidth - gap - height * leadRatio;
      return room < height * fillRatio;
    };
    const check = () => {
      const next = measure();
      if (next === null) return;
      setSnapped(next);
      if (!armed) {
        armed = true;
        raf = requestAnimationFrame(() => {
          raf = requestAnimationFrame(() => setAnimate(true));
        });
      }
    };
    check();
    const img = el.querySelector<HTMLImageElement>(".art-tile-fill img");
    img?.addEventListener("load", check);
    const ro = new ResizeObserver(check);
    ro.observe(el);
    window.addEventListener("resize", check);
    return () => {
      img?.removeEventListener("load", check);
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", check);
    };
  }, [row.height, row.ratio]);

  return (
    <motion.div
      ref={ref}
      variants={enterCard}
      className={[
        "art-feature",
        row.naturalFirst && "art-feature-lead-first",
        row.height && "art-feature-fixed",
        snapped && "art-feature-snapped",
        animate && "art-feature-animate",
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        row.height
          ? ({
              "--art-lead-height": row.height,
              "--art-lead-ratio": row.ratio,
            } as CSSProperties)
          : undefined
      }
    >
      {row.height && (
        <span
          ref={probe}
          className="art-feature-probe"
          aria-hidden="true"
        />
      )}
      {children}
    </motion.div>
  );
}

// Tile

interface TileProps {
  artwork: Artwork;
  aspect?: string;
  image?: "thumbnail" | "expanded";
  position?: string;
  naturalOnPhones?: boolean;
  role?: "lead" | "fill";
  onOpen: () => void;
}

function Tile({
  artwork,
  aspect,
  image = "thumbnail",
  position,
  naturalOnPhones,
  role,
  onOpen,
}: TileProps) {
  const cropped = Boolean(aspect) || role === "fill";
  const expanded = image === "expanded";
  const cls = [
    "art-tile",
    role && `art-tile-${role}`,
    naturalOnPhones && "art-tile-natural-sm",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cls}>
      <button
        type="button"
        className="art-tile-button"
        data-art-id={artwork.id}
        onClick={(event) => {
          const button = event.currentTarget;
          const fine = window.matchMedia(FINE_POINTER_QUERY).matches;
          button.classList.add(OPENING);
          window.setTimeout(() => button.classList.remove(OPENING), SETTLE_MS);
          window.setTimeout(
            () => {
              artOrigin.set(button.querySelector("img"));
              onOpen();
            },
            fine ? CLEAR_MS : 0,
          );
        }}
        aria-label={`Open ${artwork.title}`}
      >
        <div
          className={cropped ? "art-tile-image art-tile-cropped" : "art-tile-image"}
          style={cropped ? { aspectRatio: aspect } : undefined}
        >
          <img
            src={
              expanded
                ? (artwork.expandedUrl ?? artwork.thumbnailUrl)
                : artwork.thumbnailUrl
            }
            srcSet={expanded ? undefined : artwork.thumbnailSrcSet}
            sizes={
              expanded || !artwork.thumbnailSrcSet ? undefined : MOSAIC_SIZES
            }
            alt={artwork.title}
            loading="lazy"
            decoding="async"
            style={
              cropped && (position ?? artwork.imagePos)
                ? { objectPosition: position ?? artwork.imagePos }
                : undefined
            }
          />
        </div>
        <p className="art-tile-title">{artwork.title}</p>
      </button>
    </article>
  );
}
