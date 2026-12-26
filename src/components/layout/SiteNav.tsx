import { useRef, useState, useLayoutEffect } from "react";
import type { CSSProperties, PointerEvent, RefObject } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  animate,
  cubicBezier,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import type { MotionStyle } from "motion/react";

import Wordmark from "../ui/Wordmark";
import useGridSpan from "../../hooks/useGridSpan";
import useMediaQuery from "../../hooks/useMediaQuery";
import {
  EASE_OUT_CUBIC,
  enterFade,
  NAV_GLASS_DISTANCE,
  NAV_GLASS_ROUTE_TRANSITION,
} from "../../lib/motion";
import { WIDE_COLUMNS, rowWidth } from "../../lib/grid";
import { PHONE_QUERY } from "../../lib/media";
import { NAV_ITEMS, isSamePath } from "../../data/site";

// Constants

const MIN_SPAN = 2;
const MIN_SPAN_WIDE = 3;
const MIN_GAP = 20;
const GLASS_EASE = cubicBezier(...EASE_OUT_CUBIC);

// Helpers

const linksWidth = (links: HTMLElement) => rowWidth(links, MIN_GAP);

// Types

interface Props {
  home: string;
  columns: number;
  coverRef: RefObject<HTMLElement>;
  open: boolean;
  expanded: boolean;
  drop: number;
  onExpand: (expanded: boolean) => void;
}

// Site nav

export default function SiteNav({
  home,
  columns,
  coverRef,
  open,
  expanded,
  drop,
  onExpand,
}: Props) {
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const [covered, setCovered] = useState(true);
  const [reach, setReach] = useState(0);
  const phone = useMediaQuery(PHONE_QUERY);
  const wide = columns === WIDE_COLUMNS && !phone;
  const span = useGridSpan(
    navRef,
    linksRef,
    linksWidth,
    wide ? MIN_SPAN_WIDE : MIN_SPAN,
  );
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const shell = navRef.current?.closest<HTMLElement>(".site-shell");
    shell?.style.setProperty("--links-span", String(span));
  }, [span]);

  const within = (paths: string[] = []) =>
    paths.some((path) => isSamePath(path, pathname));

  // Scroll

  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({
    target: coverRef,
    offset: ["end end", "end start"],
  });

  const scrolled = useTransform(scrollY, [0, NAV_GLASS_DISTANCE], [0, 1], {
    ease: GLASS_EASE,
  });
  const glass = useMotionValue(scrolled.get());
  const routing = useRef(false);
  const mounted = useRef(false);

  useMotionValueEvent(scrolled, "change", (value) => {
    if (!routing.current) glass.set(value);
  });

  useLayoutEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    routing.current = true;
    const from = glass.get();
    const controls = animate(0, 1, {
      ...NAV_GLASS_ROUTE_TRANSITION,
      onUpdate: (progress) =>
        glass.set(from + (scrolled.get() - from) * progress),
      onComplete: () => {
        routing.current = false;
      },
    });
    return () => {
      controls.stop();
      routing.current = false;
    };
  }, [pathname, glass, scrolled]);

  useMotionValueEvent(scrollYProgress, "change", (progress) =>
    setCovered(progress < 1),
  );

  // Logo

  const expand = (event: PointerEvent<HTMLAnchorElement>) => {
    const mark = event.currentTarget.firstElementChild;
    const links = linksRef.current;
    if (event.pointerType !== "mouse" || !mark || !links) return;
    const { left, width } = mark.getBoundingClientRect();
    const room = links.getBoundingClientRect().left - left - MIN_GAP;
    if (width > room) return;
    setReach(width - event.currentTarget.offsetWidth);
    onExpand(true);
  };

  const classes = ["site-nav", "page-grid", !covered && "is-hidden"]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <motion.nav
        ref={navRef}
        className={classes}
        data-columns={columns}
        variants={enterFade}
        initial="hidden"
        animate="visible"
      >
        <motion.span
          className="site-nav-glass"
          aria-hidden="true"
          style={{ opacity: glass }}
        />
        <Link
          to={home}
          className={expanded ? "site-nav-logo is-expanded" : "site-nav-logo"}
          style={{ "--mark-reach": `${reach}px` } as CSSProperties}
          aria-label="Home"
          onPointerEnter={expand}
          onPointerLeave={() => onExpand(false)}
        >
          <Wordmark
            open={open}
            expanded={expanded}
            drop={drop}
          />
        </Link>
        <div
          ref={linksRef}
          className="site-nav-links"
          style={{ "--links-span": span } as CSSProperties}
        >
          {NAV_ITEMS.map(({ to, label, alsoActive }) => (
            <NavLink
              key={to}
              to={to}
              end
              data-text={label}
              className={({ isActive }) =>
                isActive || within(alsoActive)
                  ? "site-nav-link link-underline is-hover-only is-active"
                  : "site-nav-link link-underline is-hover-only"
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </motion.nav>
      <motion.span
        className="site-nav-grain"
        aria-hidden="true"
        style={{ "--glass": glass } as MotionStyle}
      />
    </>
  );
}
