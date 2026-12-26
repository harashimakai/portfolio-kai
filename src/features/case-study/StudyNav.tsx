import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { MouseEvent } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";

import useMediaQuery from "../../hooks/useMediaQuery";
import useScrollSpy from "../../hooks/useScrollSpy";
import { PHONE_QUERY } from "../../lib/media";
import { scrollToTarget } from "../../lib/scroll";
import {
  NAV_INDICATOR_TRANSITION,
  NAV_SPREAD_TRANSITION,
} from "../../lib/motion";

// Constants

const SETTLE_MS = 150;
const EDGE_SLACK = 1;
const STUCK_SLACK = 0.5;
const CURRENT_SELECTOR = "[aria-current] .study-nav-label";

// Types

interface Props {
  sections: { id: string; label: string }[];
}

interface Bar {
  left: number;
  width: number;
}

// Helpers

function offsetWithin(element: HTMLElement, root: HTMLElement) {
  let left = 0;
  let node: HTMLElement | null = element;
  while (node && node !== root) {
    left += node.offsetLeft;
    node = node.offsetParent as HTMLElement | null;
  }
  return left;
}

// Study nav

export default function StudyNav({ sections }: Props) {
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [stuck, setStuck] = useState(false);
  const phone = useMediaQuery(PHONE_QUERY);
  const wide = phone || stuck;
  const { scrollY } = useScroll();
  const [picked, setPicked] = useState<string | null>(null);
  const [bar, setBar] = useState<Bar | null>(null);
  const [more, setMore] = useState({ before: false, after: false });
  const calm = Boolean(useReducedMotion());
  const ids = useMemo(() => sections.map(({ id }) => id), [sections]);
  const spied = useScrollSpy(ids);
  const active = picked ?? spied;
  const lastWide = useRef(wide);
  const spread = lastWide.current !== wide;

  useEffect(() => {
    lastWide.current = wide;
  }, [bar]);

  // Stuck

  const trackStuck = useCallback(() => {
    const nav = navRef.current;
    if (!nav) return;
    const top = parseFloat(getComputedStyle(nav).top) || 0;
    setStuck(nav.getBoundingClientRect().top <= top + STUCK_SLACK);
  }, []);

  useMotionValueEvent(scrollY, "change", trackStuck);
  useLayoutEffect(trackStuck, [trackStuck]);

  // Overflow

  const trackMore = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const room = list.scrollWidth - list.clientWidth;
    const before = list.scrollLeft > EDGE_SLACK;
    const after = list.scrollLeft < room - EDGE_SLACK;
    setMore((now) =>
      now.before === before && now.after === after ? now : { before, after },
    );
  }, []);

  useEffect(() => {
    const list = listRef.current;
    const label = list?.querySelector<HTMLElement>(CURRENT_SELECTOR);
    if (!list || !label || list.scrollWidth <= list.clientWidth) return;
    const left =
      offsetWithin(label, list) - (list.clientWidth - label.offsetWidth) / 2;
    list.scrollTo({ left, behavior: calm ? "auto" : "smooth" });
  }, [active, calm]);

  // Indicator

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const label = list.querySelector<HTMLElement>(CURRENT_SELECTOR);
      if (label)
        setBar({ left: offsetWithin(label, list), width: label.offsetWidth });
      trackMore();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    Array.from(list.children).forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [active, wide, trackMore]);

  // Jump

  const jump = (event: MouseEvent, id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    setPicked(id);
    scrollToTarget(section, calm, () =>
      window.setTimeout(() => setPicked(null), SETTLE_MS),
    );
  };

  const classes = [
    "study-nav-list",
    wide && "is-wide",
    more.before && "has-more-before",
    more.after && "has-more-after",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <nav
        ref={navRef}
        className="study-nav page-grid"
        aria-label="On this page"
      >
        <span
          className="site-nav-glass"
          aria-hidden="true"
        />
        <ol
          ref={listRef}
          className={classes}
          onScroll={trackMore}
        >
          {sections.map(({ id, label }) => (
            <motion.li
              key={id}
              layout="position"
              transition={NAV_SPREAD_TRANSITION}
            >
              <a
                href={`#${id}`}
                className="study-nav-link"
                aria-current={id === active ? "location" : undefined}
                onClick={(event) => jump(event, id)}
              >
                <span className="study-nav-label">{label}</span>
              </a>
            </motion.li>
          ))}
          {bar && (
            <motion.li
              className="study-nav-indicator"
              aria-hidden="true"
              initial={false}
              animate={{ x: bar.left, scaleX: bar.width }}
              transition={spread ? NAV_SPREAD_TRANSITION : NAV_INDICATOR_TRANSITION}
            />
          )}
        </ol>
      </nav>
      {/* Grain */}
      <span
        className="study-nav-grain"
        aria-hidden="true"
      />
    </>
  );
}
