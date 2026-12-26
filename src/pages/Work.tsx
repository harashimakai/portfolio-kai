import WorkList from "../features/work/WorkList";
import usePageTitle from "../hooks/usePageTitle";
import usePreload from "../hooks/usePreload";
import { WORK_ITEMS } from "../data/work";

// Content

const firstScreen = [WORK_ITEMS[0].image];

// Page

export default function Work() {
  const ready = usePreload(firstScreen);

  usePageTitle("Work");

  if (!ready) return <div className="site-shell-pending" />;

  return (
    <div className="work">
      <h1 className="sr-only">Work</h1>
      <WorkList items={WORK_ITEMS} />
    </div>
  );
}
