import { Link } from "react-router-dom";
import { motion } from "motion/react";

import WorkCard from "../work/WorkCard";
import { WORK_PATH } from "../../data/site";
import { WORK_ITEMS } from "../../data/work";
import { revealCard, revealItem } from "../../lib/motion";

// Constants

const SHOWN = 2;
const BACK_LABEL = "Back to work";

// More

export default function StudyMore({ current }: { current: string }) {
  const others = WORK_ITEMS.filter((item) => item.id !== current).slice(
    0,
    SHOWN,
  );

  if (others.length < SHOWN) return null;

  return (
    <aside
      className="study-section study-more page-grid"
      aria-labelledby="more-heading"
    >
      <div className="study-measure study-stack">
        <motion.div
          className="study-more-head"
          {...revealItem}
        >
          <h2
            id="more-heading"
            className="study-heading"
          >
            More case studies
          </h2>
          <Link
            className="link-underline"
            to={WORK_PATH}
            data-text={BACK_LABEL}
          >
            {BACK_LABEL}
          </Link>
        </motion.div>
        <div className="study-more-list">
          {others.map((item) => (
            <motion.div
              key={item.id}
              {...revealCard}
            >
              <WorkCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </aside>
  );
}
