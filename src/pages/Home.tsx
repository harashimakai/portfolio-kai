import HomeView from "../features/home/HomeView";
import usePreload from "../hooks/usePreload";
import { HOME_WORK } from "../data/home";

// Content

const firstScreen = HOME_WORK.slice(0, 1).map((item) => item.image);

// Page

export default function Home() {
  const ready = usePreload(firstScreen);

  if (!ready) return <div className="site-shell-pending" />;

  return <HomeView />;
}
