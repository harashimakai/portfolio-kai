import { motion } from "motion/react";

import { SWITCH_TRANSITION, SWITCH_TRAVEL } from "../../lib/motion";

// Types

interface Props {
  on: boolean;
  onToggle: () => void;
}

// Grid switch

export default function GridSwitch({ on, onToggle }: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Show grid"
      className={on ? "grid-switch is-on" : "grid-switch"}
      onClick={onToggle}
    >
      <motion.span
        className="grid-switch-knob"
        initial={false}
        animate={{ x: on ? SWITCH_TRAVEL : 0 }}
        transition={SWITCH_TRANSITION}
      />
    </button>
  );
}
