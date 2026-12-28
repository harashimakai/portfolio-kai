import type { Stat } from "../types/stat";
import { EMAILS, LINKS } from "./site";
import { WORK_ITEMS } from "./work";

// Stats

const EMAIL_STAT: Stat = {
  label: "Email",
  link: { label: EMAILS.school, href: `mailto:${EMAILS.school}` },
};

export const HOME_STATS_WIDE: Stat[] = [
  {
    label: "Currently",
    text: "Designer & Developer @ ",
    link: { label: "Cornell DTI", href: LINKS.dti, external: true },
  },
  { label: "Studying", text: "Computer Science" },
  EMAIL_STAT,
];

export const HOME_STATS_NARROW: Stat[] = [
  {
    label: "Currently",
    link: {
      label: "Cornell Digital Tech & Innovation",
      href: LINKS.dti,
      external: true,
    },
  },
  { label: "Role", text: "Designer & Developer" },
  EMAIL_STAT,
];

// Work

const HOME_WORK_IDS = ["cuapts", "putmeon"];

export const HOME_WORK = WORK_ITEMS.filter(({ id }) =>
  HOME_WORK_IDS.includes(id),
);
