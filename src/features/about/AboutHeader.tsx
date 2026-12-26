import { useRef } from "react";
import type { CSSProperties } from "react";
import { motion } from "motion/react";

import useGridSpan from "../../hooks/useGridSpan";
import { rowWidth } from "../../lib/grid";
import { enterItem, enterLead } from "../../lib/motion";
import { ABOUT_LINKS } from "../../data/about";

// Constants

const ARROW_SPACE = "\u00a0\u2002";
const MIN_SPAN = 3;
const MIN_GAP = 4;

// Helpers

const linksWidth = (links: HTMLElement) => rowWidth(links, MIN_GAP);

// Header

export default function AboutHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const span = useGridSpan(headerRef, linksRef, linksWidth, MIN_SPAN);

  return (
    <header
      ref={headerRef}
      className="about-header page-grid"
    >
      <motion.h1
        className="about-title"
        variants={enterLead}
      >
        Kai Harashima
      </motion.h1>
      {/* Links */}
      <motion.ul
        ref={linksRef}
        className="about-links"
        style={{ "--about-links-span": span } as CSSProperties}
        variants={enterItem}
      >
        {ABOUT_LINKS.map(({ label, href, external }) => (
          <li key={label}>
            <a
              className="about-link link-underline"
              href={href}
              data-text={label + ARROW_SPACE}
              {...(external && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              {label}
              <span
                className="about-link-arrow"
                aria-hidden="true"
              >
                {ARROW_SPACE}
                <svg
                  viewBox="3.5 3.5 9 9"
                  focusable="false"
                >
                  <path
                    d="M3.76 12.24l8.48-8.48M4.46 3.76h7.78v7.78"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>
            </a>
          </li>
        ))}
      </motion.ul>
    </header>
  );
}
