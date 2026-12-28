import { Children, isValidElement, useMemo } from "react";
import type { ReactNode } from "react";

import StudyHero from "./StudyHero";
import type { HeroProps } from "./StudyHero";
import StudyMore from "./StudyMore";
import StudyNav from "./StudyNav";
import { Section, sectionId } from "./StudySection";
import type { SectionProps } from "./StudySection";

// Types

interface Props extends HeroProps {
  slug: string;
  children: ReactNode;
}

// Nav

function navFrom(children: ReactNode) {
  return Children.toArray(children).flatMap((node) =>
    isValidElement<SectionProps>(node) && node.type === Section
      ? [{ id: sectionId(node.props), label: node.props.label }]
      : [],
  );
}

// Page

export default function CaseStudy({ slug, children, ...hero }: Props) {
  const sections = useMemo(() => navFrom(children), [children]);

  return (
    <article className={`study study-${slug}`}>
      <StudyHero {...hero} />
      <StudyNav sections={sections} />
      {children}
      <StudyMore current={slug} />
    </article>
  );
}
