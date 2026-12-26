// Types

export interface ArtOrigin {
  top: number;
  left: number;
  width: number;
  height: number;
  focusX: number;
  focusY: number;
  box: { top: number; left: number; width: number; height: number };
}

// Helpers

const fraction = (value: string | undefined) => {
  const parsed = parseFloat(value ?? "");
  return Number.isFinite(parsed) ? parsed / 100 : 0.5;
};

export function originOf(image: HTMLImageElement): ArtOrigin {
  const { top, left, width, height } = image.getBoundingClientRect();
  const frame = (image.parentElement ?? image).getBoundingClientRect();
  const [x, y] = getComputedStyle(image).objectPosition.split(" ");
  return {
    top,
    left,
    width,
    height,
    focusX: fraction(x),
    focusY: fraction(y),
    box: {
      top: frame.top,
      left: frame.left,
      width: frame.width,
      height: frame.height,
    },
  };
}

// Store

let origin: ArtOrigin | null = null;

export const artOrigin = {
  set(image: HTMLImageElement | null) {
    origin = image ? originOf(image) : null;
  },
  take() {
    const taken = origin;
    origin = null;
    return taken;
  },
};
