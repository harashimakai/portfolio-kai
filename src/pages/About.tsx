import AboutView from "../features/about/AboutView";
import usePageTitle from "../hooks/usePageTitle";
import usePreload from "../hooks/usePreload";
import { ABOUT_PORTRAIT } from "../data/about";

// Content

const firstScreen = [ABOUT_PORTRAIT.src];

// Page

export default function About() {
  const ready = usePreload(firstScreen);

  usePageTitle("About");

  if (!ready) return <div className="site-shell-pending" />;

  return <AboutView />;
}
