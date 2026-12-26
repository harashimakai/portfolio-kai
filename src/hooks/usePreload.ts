import { useEffect, useRef, useState } from "react";

// Constants

const DEFAULT_TIMEOUT_MS = 1200;

// Types

interface Picture {
  src: string;
  srcSet?: string;
  sizes?: string;
}

type Preload = string | Picture;

// Hook

export default function usePreload(
  sources: readonly Preload[],
  timeout = DEFAULT_TIMEOUT_MS,
) {
  const [ready, setReady] = useState(false);
  const keep = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    let alive = true;
    const decodes = sources.map((source) => {
      const img = new Image();
      const picture: Picture =
        typeof source === "string" ? { src: source } : source;
      if (picture.sizes) img.sizes = picture.sizes;
      if (picture.srcSet) img.srcset = picture.srcSet;
      img.src = picture.src;
      keep.current.push(img);
      return img.decode().catch(() => undefined);
    });
    const fonts = "fonts" in document ? document.fonts.ready : Promise.resolve();
    const loaded = Promise.all([fonts, ...decodes]);
    const limit = new Promise((resolve) => setTimeout(resolve, timeout));
    Promise.race([loaded, limit]).then(() => {
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
    };
  }, [sources, timeout]);

  useEffect(() => {
    if (ready) keep.current = [];
  }, [ready]);

  return ready;
}
