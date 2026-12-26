import { motion } from "motion/react";

import { revealItem } from "../../lib/motion";
import { EDUCATION, EXPERIENCES, SKILLS } from "../../data/about";

// Details

export default function AboutDetails() {
  return (
    <section className="about-details page-grid">
      <div className="about-column">
        {/* Repertoire */}
        <motion.div
          className="about-group"
          {...revealItem}
        >
          <h2 className="about-heading">Repertoire</h2>
          {SKILLS.map(({ group, items }) => (
            <div
              key={group}
              className="about-skill"
            >
              <h3>{group}</h3>
              <ul className="about-pills">
                {items.map((item) => (
                  <li
                    key={item}
                    className="about-pill"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
        {/* Education */}
        <motion.div
          className="about-group"
          {...revealItem}
        >
          <h2 className="about-heading">Education</h2>
          <ul className="about-schools">
            {EDUCATION.map(({ school, program }) => (
              <li key={school}>
                <h3>{school}</h3>
                <p className="about-muted">{program}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
      {/* Experiences */}
      <div className="about-column">
        <motion.div
          className="about-group"
          {...revealItem}
        >
          <h2 className="about-heading">Experiences</h2>
          <ol className="about-roles">
            {EXPERIENCES.map(({ title, role, date }) => (
              <li
                key={title}
                className="about-role"
              >
                <h3>{title}</h3>
                <div className="about-muted">
                  <p>{role}</p>
                  <p>{date}</p>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
