import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
} from "motion/react";

import useMediaQuery from "../../hooks/useMediaQuery";
import {
  pointerLabel,
  pointerLabelResize,
  pointerLabelText,
} from "../../lib/motion";
import { MAILTO_SELECTOR } from "../../lib/email";
import { FINE_POINTER_QUERY } from "../../lib/media";

// Constants

const OFFSET_X = 14;
const OFFSET_Y = 18;
const OFFSCREEN = -1000;
const LABEL_SELECTOR = "[data-pointer-label]";
const LINK_SELECTOR = `a${LABEL_SELECTOR}`;
const COPY_LABEL = "Copy email";
const COPIED_LABEL = "Copied";
const TONE_PROPERTIES = ["--label-bg", "--label-ink"];

// Helpers

function addressOf(link: HTMLAnchorElement) {
  const href = link.getAttribute("href") ?? "";
  return decodeURIComponent(href.slice("mailto:".length).split("?")[0]);
}

// Pointer label

export default function PointerLabel() {
  const pillRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const sized = useRef(false);
  const [label, setLabel] = useState("");
  const [text, setText] = useState("");
  const [tone, setTone] = useState<CSSProperties>({});
  const fine = useMediaQuery(FINE_POINTER_QUERY);
  const x = useMotionValue(OFFSCREEN);
  const y = useMotionValue(OFFSCREEN);
  const width = useMotionValue(0);

  // Pointer

  useEffect(() => {
    if (!fine) return;
    let left = OFFSCREEN;
    let top = OFFSCREEN;
    let copied: Element | null = null;
    let dismissed: Element | null = null;
    let toned: Element | null = null;

    const place = () => {
      const size = pillRef.current?.offsetWidth ?? 0;
      const fits = left + OFFSET_X + size <= window.innerWidth;
      x.set(fits ? left + OFFSET_X : left - OFFSET_X - size);
      y.set(top + OFFSET_Y);
    };

    const resolve = (target: Element | null) => {
      const email = target?.closest<HTMLAnchorElement>(MAILTO_SELECTOR) ?? null;
      const labelled = target?.closest<HTMLElement>(LABEL_SELECTOR) ?? null;
      const source = email ?? labelled;
      if (copied && email !== copied) copied = null;
      if (dismissed && source !== dismissed) dismissed = null;
      const next = dismissed
        ? ""
        : email
          ? copied
            ? COPIED_LABEL
            : COPY_LABEL
          : (labelled?.dataset.pointerLabel ?? "");
      if (source && source !== toned) {
        toned = source;
        const styles = getComputedStyle(source);
        setTone(
          Object.fromEntries(
            TONE_PROPERTIES.map((name) => [name, styles.getPropertyValue(name)]),
          ),
        );
      }
      if (next) setText(next);
      setLabel(next);
    };

    // Handlers

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      left = event.clientX;
      top = event.clientY;
      place();
      resolve(event.target as Element | null);
    };

    const onScroll = () => {
      if (left !== OFFSCREEN) resolve(document.elementFromPoint(left, top));
    };
    const onLeave = () => setLabel("");

    const onClick = async (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest<HTMLAnchorElement>(MAILTO_SELECTOR);
      if (!link) {
        dismissed = target?.closest(LINK_SELECTOR) ?? null;
        if (dismissed) setLabel("");
        return;
      }
      event.preventDefault();
      try {
        await navigator.clipboard.writeText(addressOf(link));
      } catch {
        window.location.href = link.href;
        return;
      }
      copied = link;
      resolve(link);
    };

    const onChange = () => resolve(document.elementFromPoint(left, top));
    const observer = new MutationObserver(onChange);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-pointer-label"],
      subtree: true,
    });

    // Listeners

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("click", onClick);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("click", onClick);
    };
  }, [fine, x, y]);

  // Width

  useLayoutEffect(() => {
    if (!label) {
      sized.current = false;
      return;
    }
    const next = textRef.current?.offsetWidth ?? 0;
    if (sized.current) animate(width, next, pointerLabelResize);
    else width.set(next);
    sized.current = true;
  }, [label, text, width]);

  if (!fine) return null;

  return (
    <motion.div
      className="pointer-label"
      aria-hidden="true"
      style={{ x, y }}
    >
      <AnimatePresence>
        {label && (
          <motion.span
            ref={pillRef}
            className="pointer-label-pill"
            style={tone}
            variants={pointerLabel}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.span
              className="pointer-label-size"
              style={{ width }}
            >
              <AnimatePresence
                mode="popLayout"
                initial={false}
              >
                <motion.span
                  key={text}
                  ref={(node) => {
                    if (node) textRef.current = node;
                  }}
                  className="pointer-label-text"
                  variants={pointerLabelText}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                >
                  {text}
                </motion.span>
              </AnimatePresence>
            </motion.span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
