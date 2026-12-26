import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

import { PRESS, PRESS_TRANSITION } from "../../lib/motion";

const MotionLink = motion.create(Link);

// Types

interface Props {
  to: string;
  variant: "primary" | "secondary";
  children: ReactNode;
}

// Pill link

export default function PillLink({ to, variant, children }: Props) {
  return (
    <MotionLink
      to={to}
      className={`pill pill-${variant}`}
      whileTap={PRESS}
      transition={PRESS_TRANSITION}
    >
      {children}
    </MotionLink>
  );
}
