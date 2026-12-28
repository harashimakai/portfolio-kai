import type { ImageSource } from "../types/media";

// Placeholder

const draw = (label: string, width: number, height: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
      `<rect width="100%" height="100%" fill="#f6f6f8"/>` +
      `<rect x="2" y="2" width="${width - 4}" height="${height - 4}" fill="none" stroke="#b9bbc2" stroke-width="2" stroke-dasharray="10 10"/>` +
      `<text x="50%" y="50%" fill="#797c86" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(width / 28)}" letter-spacing="3" text-anchor="middle" dominant-baseline="middle">${label}</text>` +
      `</svg>`,
  )}`;

export const placeholderImage = (
  label: string,
  width: number,
  height: number,
): ImageSource => ({
  src: draw(label, width, height),
  alt: "",
  width,
  height,
});
