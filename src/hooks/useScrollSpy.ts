import { useCallback, useEffect, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

// Constants

const LINE = 0.3;

// Hook

export default function useScrollSpy(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  const { scrollY } = useScroll();

  const update = useCallback(() => {
    const line = window.innerHeight * LINE;
    const passed = ids.filter((id) => {
      const section = document.getElementById(id);
      return section && section.getBoundingClientRect().top <= line;
    });
    setActive(passed.pop() ?? ids[0] ?? "");
  }, [ids]);

  useMotionValueEvent(scrollY, "change", update);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  return active;
}
