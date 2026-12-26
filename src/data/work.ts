import type { WorkItem } from "../types/workItem";
import { CUAPTS_PATH, PUTMEON_PATH } from "./site";

import cuaptsCover from "../assets/optimized/cuapts-cover.webp";
import cuaptsVideo from "../assets/case-studies/cuapts/cover.mp4";
import putmeonCover from "../assets/optimized/putmeon-cover-poster.webp";
import putmeonVideo from "../assets/case-studies/putmeon/cover.mp4";

// Work

export const WORK_ITEMS: WorkItem[] = [
  {
    id: "cuapts",
    to: CUAPTS_PATH,
    title: "CUApts",
    summary: "Helping college students navigate housing with AI",
    context: "Cornell DTI",
    date: "Fall 2026",
    image: cuaptsCover,
    video: cuaptsVideo,
  },
  {
    id: "putmeon",
    to: PUTMEON_PATH,
    title: "Put Me On",
    summary: "A social music discovery platform & case study",
    context: "Concept",
    date: "Spring 2026",
    image: putmeonCover,
    video: putmeonVideo,
  },
];
