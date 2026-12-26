import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { useLocation } from "react-router-dom";

// Hook

export default function useRouteFocus(targetRef: RefObject<HTMLElement>) {
  const { pathname } = useLocation();
  const last = useRef(pathname);

  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    targetRef.current?.focus({ preventScroll: true });
  }, [pathname, targetRef]);
}
