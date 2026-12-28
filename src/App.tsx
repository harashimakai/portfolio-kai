import { lazy, useEffect, useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import SiteShell from "./components/layout/SiteShell";
import {
  ABOUT_PATH,
  ART_PATH,
  CUAPTS_LEGACY_PATH,
  CUAPTS_PATH,
  HOME_PATH,
  PUTMEON_PATH,
  TEMPLATE_PATH,
  WORK_PATH,
} from "./data/site";

import "./styles/index.css";

// Constants

const PREFETCH_FALLBACK_MS = 1500;

// Pages

const pages = {
  home: () => import("./pages/Home"),
  work: () => import("./pages/Work"),
  art: () => import("./pages/Art"),
  about: () => import("./pages/About"),
  cuapts: () => import("./pages/case-studies/CuApts"),
  putmeon: () => import("./pages/case-studies/PutMeOn"),
  template: () => import("./pages/case-studies/Template"),
};
const routes = [
  { path: HOME_PATH, Page: lazy(pages.home) },
  { path: WORK_PATH, Page: lazy(pages.work) },
  { path: ART_PATH, Page: lazy(pages.art) },
  { path: ABOUT_PATH, Page: lazy(pages.about) },
  { path: CUAPTS_PATH, Page: lazy(pages.cuapts) },
  { path: PUTMEON_PATH, Page: lazy(pages.putmeon) },
  { path: TEMPLATE_PATH, Page: lazy(pages.template) },
];

// Prefetch

function prefetchPages() {
  const run = () => Object.values(pages).forEach((load) => load());
  if ("requestIdleCallback" in window) window.requestIdleCallback(run);
  else setTimeout(run, PREFETCH_FALLBACK_MS);
}

// App

export default function App() {
  const { pathname } = useLocation();

  // Effects

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(prefetchPages, []);

  return (
    <Routes>
      <Route element={<SiteShell />}>
        {routes.map(({ path, Page }) => (
          <Route
            key={path}
            path={path}
            element={<Page />}
          />
        ))}
      </Route>
      <Route
        path={CUAPTS_LEGACY_PATH}
        element={
          <Navigate
            to={CUAPTS_PATH}
            replace
          />
        }
      />
      <Route
        path="*"
        element={
          <Navigate
            to={HOME_PATH}
            replace
          />
        }
      />
    </Routes>
  );
}
