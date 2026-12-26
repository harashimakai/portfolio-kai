import { motion } from "motion/react";

import AboutHeader from "./AboutHeader";
import AboutBio from "./AboutBio";
import AboutDetails from "./AboutDetails";
import AboutQuotes from "./AboutQuotes";
import { enterGroup } from "../../lib/motion";

// View

export default function AboutView() {
  return (
    <div className="about">
      <motion.div
        variants={enterGroup}
        initial="hidden"
        animate="visible"
      >
        <AboutHeader />
        <AboutBio />
      </motion.div>
      <div className="page-rule" />
      <AboutDetails />
      <div className="page-rule" />
      <AboutQuotes />
    </div>
  );
}
