import type { RefObject } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import type { MotionValue } from "motion/react";

import Wordmark from "../ui/Wordmark";
import LocalTime from "../ui/LocalTime";
import { scrollToTop } from "../../lib/scroll";
import {
  EMAILS,
  FOOTER_BIO,
  FOOTER_COLOPHON,
  FOOTER_NAME,
  FOOTER_PLACE,
  FOOTER_TIME_ZONE,
  FOOTER_TYPEFACE,
  LINKS,
} from "../../data/site";

const MotionLink = motion.create(Link);

// Constants

const ELSEWHERE = [
  { label: "LinkedIn", href: LINKS.linkedin },
  { label: "Github", href: LINKS.github },
];

// Content

const [COLOPHON_LEAD, COLOPHON_TAIL] = FOOTER_COLOPHON.split(FOOTER_TYPEFACE);

// Types

interface Props {
  home: string;
  footerRef: RefObject<HTMLElement>;
  logoRef: RefObject<HTMLAnchorElement>;
  open: boolean;
  expanded: boolean;
  drop: number;
  follow: MotionValue<number>;
}

// Page footer

export default function PageFooter({
  home,
  footerRef,
  logoRef,
  open,
  expanded,
  drop,
  follow,
}: Props) {
  const calm = useReducedMotion();

  const toTop = () => scrollToTop(Boolean(calm));

  return (
    <footer
      ref={footerRef}
      className="page-footer"
    >
      {/* Logo */}
      <MotionLink
        ref={logoRef}
        to={home}
        className="page-footer-logo"
        aria-label="Home"
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        style={{ y: follow }}
      >
        <Wordmark
          open={open}
          expanded={expanded}
          drop={drop}
        />
      </MotionLink>
      <div className="page-footer-top page-grid">
        {/* Wordmark slot */}
        <div
          className="page-footer-mark"
          aria-hidden="true"
        />
        {/* Contact */}
        <div className="page-footer-column page-footer-contact">
          <h2 className="page-footer-heading">Contact Me</h2>
          {[EMAILS.school, EMAILS.personal].map((email) => (
            <a
              key={email}
              className="page-footer-link link-underline"
              href={`mailto:${email}`}
              data-text={email}
            >
              {email}
            </a>
          ))}
        </div>
        {/* Elsewhere */}
        <div className="page-footer-column page-footer-elsewhere">
          <h2 className="page-footer-heading">Elsewhere</h2>
          {ELSEWHERE.map(({ label, href }) => (
            <a
              key={label}
              className="page-footer-link link-underline"
              target="_blank"
              rel="noopener noreferrer"
              href={href}
              data-text={label}
            >
              {label}
            </a>
          ))}
        </div>
        {/* Notes */}
        <div className="page-footer-notes">
          <p className="page-footer-note">
            <span className="page-footer-name">{FOOTER_NAME}</span>
            {FOOTER_BIO}
          </p>
          <p className="page-footer-note">
            {COLOPHON_LEAD}
            <span className="page-footer-typeface">{FOOTER_TYPEFACE}</span>
            {COLOPHON_TAIL}
          </p>
        </div>
      </div>
      {/* Bottom bar */}
      <div className="page-footer-bottom page-grid">
        <p className="page-footer-copyright">
          © {FOOTER_NAME} · {new Date().getFullYear()}
        </p>
        <p className="page-footer-time-label">{FOOTER_PLACE}</p>
        <p className="page-footer-time">
          <LocalTime timeZone={FOOTER_TIME_ZONE} />
        </p>
        <button
          type="button"
          className="page-footer-top-link link-underline is-hover-only"
          data-text="Back to top"
          onClick={toTop}
        >
          Back to top
        </button>
      </div>
    </footer>
  );
}
