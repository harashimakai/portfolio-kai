// Paths

export const HOME_PATH = "/";
export const ABOUT_PATH = "/about";
export const CUAPTS_PATH = "/cuapts-llm";
export const CUAPTS_LEGACY_PATH = "/cuapts";
export const WORK_PATH = "/work";
export const PUTMEON_PATH = "/putmeon";
export const ART_PATH = "/art";
export const TEMPLATE_PATH = "/template";

// Helpers

const clean = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

export const isSamePath = (a: string, b: string) => clean(a) === clean(b);

// Case studies

const studyPaths = [CUAPTS_PATH, PUTMEON_PATH];

// Nav

interface NavItem {
  to: string;
  label: string;
  alsoActive?: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { to: HOME_PATH, label: "Home" },
  { to: WORK_PATH, label: "Work", alsoActive: studyPaths },
  { to: ART_PATH, label: "Art" },
  { to: ABOUT_PATH, label: "About" },
];

// Emails

export const EMAILS = {
  school: "kh862@cornell.edu",
  personal: "harashimakai@gmail.com",
};

// Links

export const LINKS = {
  resume:
    "https://drive.google.com/file/d/11wb1SoarL96mU4PIX8ObmXxljO8bAm7y/view?usp=sharing",
  instagram: "https://www.instagram.com/kaiharashima/",
  linkedin: "https://www.linkedin.com/in/kai-harashima-109164364",
  github: "https://github.com/harashimakai",
  dti: "https://new.cornelldti.org/",
};

// Footer

export const FOOTER_NAME = "Kai Harashima";
export const FOOTER_BIO =
  " is a student at Cornell exploring the intersection of computer science and design.";
export const FOOTER_COLOPHON =
  "This site was built in React, designed in Figma. Typeset in Kalice and Geist.";
export const FOOTER_TYPEFACE = "Kalice";
export const FOOTER_PLACE = "New York";
export const FOOTER_TIME_ZONE = "America/New_York";
