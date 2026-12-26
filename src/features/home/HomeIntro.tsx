import { motion } from "motion/react";

import HomeStats from "./HomeStats";
import Arrow from "../../components/ui/Arrow";
import PillLink from "../../components/ui/PillLink";
import { enterGroup, enterItem, enterLead } from "../../lib/motion";
import { ABOUT_PATH, WORK_PATH } from "../../data/site";

// Intro

export default function HomeIntro() {
  return (
    <motion.section
      className="home-intro"
      variants={enterGroup}
      initial="hidden"
      animate="visible"
    >
      {/* Lead */}
      <div className="home-intro-head">
        <motion.h1
          className="home-intro-lead"
          variants={enterLead}
        >
          I’m <span className="home-intro-ligature">Kai</span>, a student at
          Cornell exploring the{" "}
          <span className="home-intro-intersection">intersection</span> of
          computer science and{" "}
          <span className="home-intro-ligature">design</span>.
        </motion.h1>
        {/* Actions */}
        <motion.div
          className="home-intro-actions"
          variants={enterItem}
        >
          <PillLink
            to={WORK_PATH}
            variant="primary"
          >
            View Work <Arrow dir="right" />
          </PillLink>
          <PillLink
            to={ABOUT_PATH}
            variant="secondary"
          >
            About
          </PillLink>
        </motion.div>
      </div>
      {/* Stats */}
      <HomeStats />
    </motion.section>
  );
}
