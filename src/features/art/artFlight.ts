import { animate } from "motion/react";

import type { ArtOrigin } from "./artOrigin";
import { COVER_FLIGHT_TRANSITION } from "../../lib/motion";

// Constants

const UNCLIPPED = "inset(0% 0% 0% 0%)";

// Tile

export const tileImage = (id: string) =>
  document.querySelector<HTMLImageElement>(
    `[data-art-id="${CSS.escape(id)}"] img`,
  );

export const onScreen = (image: HTMLImageElement) => {
  const { top, bottom } = image.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
};

// Image

export const settle = (image: HTMLImageElement) => {
  image.style.transform = "";
  image.style.transformOrigin = "";
  image.style.clipPath = "";
  image.style.opacity = "";
  image.style.filter = "";
};

// Flight

function flight(image: HTMLImageElement, tile: ArtOrigin) {
  const rest = image.getBoundingClientRect();
  if (!rest.width || !rest.height) return null;
  const scale = Math.max(tile.width / rest.width, tile.height / rest.height);
  const width = rest.width * scale;
  const height = rest.height * scale;
  const left = tile.left + (tile.width - width) * tile.focusX;
  const top = tile.top + (tile.height - height) * tile.focusY;
  const { box } = tile;
  const sides = [
    (box.top - top) / height,
    (left + width - box.left - box.width) / width,
    (top + height - box.top - box.height) / height,
    (box.left - left) / width,
  ];
  const clip = sides
    .map((side) => `${(Math.max(side, 0) * 100).toFixed(3)}%`)
    .join(" ");
  return {
    x: left - rest.left,
    y: top - rest.top,
    scale,
    clipPath: `inset(${clip})`,
  };
}

export function travel(image: HTMLImageElement, tile: ArtOrigin, opening: boolean) {
  const away = flight(image, tile);
  if (!away) return undefined;
  const order = <T,>(far: T, near: T) => (opening ? [far, near] : [near, far]);
  image.style.transformOrigin = "0 0";
  return animate(
    image,
    {
      x: order(away.x, 0),
      y: order(away.y, 0),
      scale: order(away.scale, 1),
      clipPath: order(away.clipPath, UNCLIPPED),
    },
    COVER_FLIGHT_TRANSITION,
  );
}
