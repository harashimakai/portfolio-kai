import { useState } from "react";

import { expandedArtworks } from "../data/art";
import ArtGallery from "../features/art/ArtGallery";
import type { GalleryRow, TileLayout } from "../features/art/ArtGallery";
import ArtLightbox from "../features/art/ArtLightbox";
import usePageTitle from "../hooks/usePageTitle";
import usePreload from "../hooks/usePreload";

// Layout

const fit = "calc(100dvh - var(--nav-h) - 2 * var(--art-gap) - 64px)";

const rows: GalleryRow[] = [
  {
    kind: "feature",
    natural: "3",
    crop: "2",
    naturalFirst: true,
    height: fit,
    ratio: "738 / 1064",
  },
  { kind: "mosaic", ids: ["4", "5", "6"] },
  { kind: "mosaic", ids: ["1"], columns: "minmax(0, 1fr)" },
];

const layout: Record<string, TileLayout> = {
  "4": { aspect: "4 / 5" },
  "5": { aspect: "4 / 5" },
  "6": { aspect: "4 / 5" },
  "1": {
    image: "expanded",
    aspect: "1.65",
    position: "center 60%",
    naturalOnPhones: true,
  },
};

const [lead] = rows;
const firstIds = lead.kind === "feature" ? [lead.natural, lead.crop] : lead.ids;
const firstScreen = expandedArtworks
  .filter((p) => firstIds.includes(p.id))
  .map((p) => p.thumbnailUrl);

// Page

export default function Art() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ready = usePreload(firstScreen);

  usePageTitle("Art");

  if (!ready) return <div className="site-shell-pending" />;

  return (
    <>
      <h1 className="sr-only">Art</h1>
      <ArtGallery
        artworks={expandedArtworks}
        onOpen={setOpenIndex}
        rows={rows}
        layout={layout}
      />
      <ArtLightbox
        artworks={expandedArtworks}
        index={openIndex}
        onChange={setOpenIndex}
      />
    </>
  );
}
