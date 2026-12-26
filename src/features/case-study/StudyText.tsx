import type { CSSProperties, ReactNode } from "react";
import { motion } from "motion/react";

import { revealItem } from "../../lib/motion";
import type { ImageSource } from "../../types/media";

// Types

interface Children {
  children: ReactNode;
}

interface Labelled extends Children {
  label: string;
}

interface BannerProps {
  label?: string;
  image?: ImageSource;
  children?: ReactNode;
}

interface TitledProps extends Children {
  title: ReactNode;
}

interface SubheadingProps extends Children {
  logo: string;
}

// Accent

export function Accent({ children }: Children) {
  return <span className="study-accent">{children}</span>;
}

// Body

export function Body({ children }: Children) {
  return (
    <motion.div
      className="study-body"
      {...revealItem}
    >
      {children}
    </motion.div>
  );
}

// Banner

export function Banner({ label, image, children }: BannerProps) {
  if (image)
    return (
      <motion.figure
        className="study-banner is-image"
        {...revealItem}
      >
        <img
          {...image}
          loading="lazy"
          decoding="async"
        />
      </motion.figure>
    );

  return (
    <motion.div
      className="study-banner"
      {...revealItem}
    >
      <p className="study-banner-label">{label}</p>
      <p className="study-banner-title">{children}</p>
    </motion.div>
  );
}

// Callout

export function Callout({ label, children }: Labelled) {
  return (
    <motion.div
      className="study-callout"
      {...revealItem}
    >
      <p>{label}</p>
      <p className="study-callout-text">{children}</p>
    </motion.div>
  );
}

// Titled

export function Titled({ title, children }: TitledProps) {
  return (
    <motion.div
      className="study-titled"
      {...revealItem}
    >
      <h3>{title}</h3>
      {children}
    </motion.div>
  );
}

// Bullets

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="study-bullets">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// Subheading

export function Subheading({ logo, children }: SubheadingProps) {
  return (
    <motion.h3
      className="study-subheading"
      {...revealItem}
    >
      <span
        className="study-subheading-badge"
        aria-hidden="true"
      >
        <span
          className="study-subheading-logo"
          style={{ "--logo": `url("${logo}")` } as CSSProperties}
        />
      </span>
      <span>{children}</span>
    </motion.h3>
  );
}
