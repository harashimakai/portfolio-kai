export interface StatLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Stat {
  label: string;
  text?: string;
  link?: StatLink;
}
