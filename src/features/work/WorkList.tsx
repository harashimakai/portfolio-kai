import { motion } from "motion/react";

import WorkCard from "./WorkCard";
import { enterCard, whenInView } from "../../lib/motion";
import type { WorkItem } from "../../types/workItem";

// Types

interface Props {
  items: WorkItem[];
}

// List

export default function WorkList({ items }: Props) {
  return (
    <section className="work-list">
      {items.map((item) => (
        <motion.div
          key={item.id}
          variants={enterCard}
          {...whenInView()}
        >
          <WorkCard item={item} />
        </motion.div>
      ))}
    </section>
  );
}
