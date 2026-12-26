import HomeIntro from "./HomeIntro";
import WorkList from "../work/WorkList";
import { HOME_WORK } from "../../data/home";

// View

export default function HomeView() {
  return (
    <>
      <HomeIntro />
      <WorkList items={HOME_WORK} />
      <div className="home-divider">
        <div className="home-divider-line" />
      </div>
    </>
  );
}
