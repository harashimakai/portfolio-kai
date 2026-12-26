import { AnimatePresence, motion } from "motion/react";

import { PAGE_COLUMNS } from "../../lib/grid";
import { SWITCH_TRANSITION } from "../../lib/motion";

// Types

interface Props {
  visible: boolean;
  columns?: number;
}

// Grid overlay

export default function GridOverlay({ visible, columns = PAGE_COLUMNS }: Props) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="grid-overlay page-grid"
          data-columns={columns}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={SWITCH_TRANSITION}
        >
          {Array.from({ length: columns }, (_, i) => (
            <span
              key={i}
              className="grid-overlay-column"
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
