import { motion } from "motion/react";

import { enterCard, enterItem } from "../../lib/motion";
import { ABOUT_PORTRAIT } from "../../data/about";
import { EAGER } from "../../lib/media";
import { LINKS } from "../../data/site";

// Bio

export default function AboutBio() {
  return (
    <section className="about-bio page-grid">
      {/* Text */}
      <div className="about-bio-text">
        <motion.p variants={enterItem}>
          I’ve always felt like I stand at a crossroads. I’m analytical and
          detail-oriented. But I’m also creative, and my eye for design has
          constantly pushed me toward clarity and experimentation in my work.
          For a long time, I felt forced to choose one—causing these aspects
          of myself to clash—but eventually I realized this overlap is actually
          where my work thrives.
        </motion.p>
        <motion.p variants={enterItem}>
          I’m currently exploring UI/UX at{" "}
          <a
            className="about-link link-underline"
            href={LINKS.dti}
            target="_blank"
            rel="noopener noreferrer"
            data-text="Cornell DTI"
          >
            Cornell DTI
          </a>
          . Before that, a summer at Weill Cornell Medical College sparked a
          year-long research paper: 20 pages of writing and 4 infographic
          posters, translating PhD-level immunology to be accessible for
          anyone—not just scientists. It’s this work that convinced me to spend
          my time designing.
        </motion.p>
        <motion.p variants={enterItem}>
          On the technical side: I taught myself Adobe Illustrator and Python in
          high school, and more recently became self-taught in Figma and React.
          This site is my first front-end project. Outside of work, I crave
          either speed or stillness: sailing, skiing, tennis, and squash on one
          end; reading, piano, and oil painting on another.
        </motion.p>
      </div>
      {/* Portrait */}
      <motion.figure
        className="about-portrait"
        variants={enterCard}
      >
        <img
          {...ABOUT_PORTRAIT}
          {...EAGER}
          decoding="async"
        />
      </motion.figure>
    </section>
  );
}
