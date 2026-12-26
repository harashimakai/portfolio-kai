import { Suspense, useLayoutEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";

import SiteNav from "./SiteNav";
import PageFooter from "./PageFooter";
import CoverFlight from "../ui/CoverFlight";
import EdgeBlur from "../ui/EdgeBlur";
import GridOverlay from "../ui/GridOverlay";
import GridSwitch from "../ui/GridSwitch";
import PointerLabel from "../ui/PointerLabel";
import useFooterArrival from "../../hooks/useFooterArrival";
import useRouteFocus from "../../hooks/useRouteFocus";
import { PAGE_COLUMNS, WIDE_COLUMNS } from "../../lib/grid";
import { ABOUT_PATH, HOME_PATH, isSamePath } from "../../data/site";

// Constants

const DEV_TOOLS = import.meta.env.DEV;

// Shell

export default function SiteShell() {
  const shellRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const { pathname } = useLocation();
  const [grid, setGrid] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { open, drop, follow } = useFooterArrival(coverRef, footerRef, logoRef);

  const columns = isSamePath(pathname, ABOUT_PATH)
    ? WIDE_COLUMNS
    : PAGE_COLUMNS;

  useRouteFocus(mainRef);

  useLayoutEffect(() => {
    shellRef.current?.classList.remove("is-leaving");
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={shellRef}
        className="site-shell"
      >
        <div
          ref={coverRef}
          className="site-shell-cover"
        >
          <SiteNav
            home={HOME_PATH}
            columns={columns}
            coverRef={coverRef}
            open={open}
            expanded={expanded}
            drop={drop}
            onExpand={setExpanded}
          />
          <main
            ref={mainRef}
            className="site-shell-main"
            tabIndex={-1}
          >
            <Suspense fallback={<div className="site-shell-pending" />}>
              <Outlet />
            </Suspense>
          </main>
          <CoverFlight />
          <EdgeBlur />
        </div>
        <PageFooter
          home={HOME_PATH}
          footerRef={footerRef}
          logoRef={logoRef}
          open={open}
          expanded={expanded}
          drop={drop}
          follow={follow}
        />
        <PointerLabel />
        {DEV_TOOLS && (
          <>
            <GridOverlay
              visible={grid}
              columns={columns}
            />
            <GridSwitch
              on={grid}
              onToggle={() => setGrid((value) => !value)}
            />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
