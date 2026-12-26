import type { ReactNode } from "react";
import { motion } from "motion/react";

import { revealItem } from "../../lib/motion";
import { Banner } from "./StudyText";
import type { ImageSource } from "../../types/media";

// Types

export interface SectionProps {
  label: string;
  id?: string;
  title?: ReactNode;
  banner?: ImageSource;
  children?: ReactNode;
}

interface GroupProps {
  title?: ReactNode;
  children: ReactNode;
}

// Section

export const sectionId = ({ id, label }: Pick<SectionProps, "id" | "label">) =>
  id ??
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function Section({
  label,
  id,
  title,
  banner,
  children,
}: SectionProps) {
  const anchor = sectionId({ id, label });
  const headingId = `${anchor}-heading`;
  const stack = ["study-measure", "study-stack", !title && "is-tight"]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id={anchor}
      className="study-section page-grid"
      aria-labelledby={headingId}
    >
      <div className={stack}>
        {title && banner ? (
          <>
            <Banner image={banner} />
            <motion.h2
              id={headingId}
              className="study-heading"
              {...revealItem}
            >
              {title}
            </motion.h2>
          </>
        ) : title ? (
          <motion.hgroup
            className="study-head"
            {...revealItem}
          >
            <p className="study-eyebrow">{label}</p>
            <h2
              id={headingId}
              className="study-heading"
            >
              {title}
            </h2>
          </motion.hgroup>
        ) : (
          <motion.h2
            id={headingId}
            className="study-eyebrow"
            {...revealItem}
          >
            {label}
          </motion.h2>
        )}
        {children}
      </div>
    </section>
  );
}

// Group

export function Group({ title, children }: GroupProps) {
  return (
    <div className="study-group study-stack">
      {title && (
        <motion.h3
          className="study-heading"
          {...revealItem}
        >
          {title}
        </motion.h3>
      )}
      {children}
    </div>
  );
}
