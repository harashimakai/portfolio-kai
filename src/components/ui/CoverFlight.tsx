import { useEffect, useState } from "react";
import { motion } from "motion/react";

import { coverFlight } from "../../lib/coverFlight";
import type { Flight } from "../../lib/coverFlight";
import { COVER_FLIGHT_TRANSITION } from "../../lib/motion";

// Constants

const REST = "translate(0px, 0px) scale(1)";

// Cover flight

export default function CoverFlight() {
  const [flight, setFlight] = useState<Flight | null>(coverFlight.current);

  useEffect(() => coverFlight.subscribe(setFlight), []);

  if (!flight) return null;

  const { src, frame, from, to, zoom } = flight;
  const box = to ?? from;
  const start = to
    ? {
        transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`,
      }
    : false;

  return (
    <motion.div
      key={to ? "landing" : "waiting"}
      className="cover-flight"
      aria-hidden="true"
      style={{ ...box, transformOrigin: "0 0" }}
      initial={start}
      animate={{ transform: REST }}
      transition={COVER_FLIGHT_TRANSITION}
      onAnimationComplete={() => to && coverFlight.finish()}
    >
      <motion.img
        src={frame ?? src}
        alt=""
        initial={{ transform: `scale(${zoom})` }}
        animate={{ transform: `scale(${to ? 1 : zoom})` }}
        transition={COVER_FLIGHT_TRANSITION}
      />
    </motion.div>
  );
}
