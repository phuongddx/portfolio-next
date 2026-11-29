export interface NavLink {
  href: string;
  label: string;
  /** Shown only in this reading of the home page. */
  only?: "ios" | "ai";
}

export const HOME_LINKS: NavLink[] = [
  { href: "#about", label: "About", only: "ios" },
  { href: "#projects", label: "Projects", only: "ios" },
  { href: "#experience", label: "Experience", only: "ios" },
  { href: "#skills", label: "Skills", only: "ios" },
  { href: "#ai-projects", label: "Projects", only: "ai" },
  { href: "#ai-workflow", label: "How I ship", only: "ai" },
  { href: "#ai-experience", label: "Experience", only: "ai" },
  { href: "#ai-skills", label: "Skills", only: "ai" },
];

export const CONTACT_LINK: NavLink = { href: "#contact", label: "Contact" };

/** Home-page projects list in each reading (the other reading's section is hidden). */
export const PROJECTS_HREF = { ios: "/#projects", ai: "/#ai-projects" } as const;

/**
 * Case-study nav. Projects and Experience live under a different id in each reading,
 * so each gets one link per reading; html[data-mode] (set before paint from the saved
 * mode) hides the other, and the link lands on the section that is visible on home.
 */
export const CASE_LINKS: NavLink[] = [
  { href: "/#about", label: "About" },
  { href: PROJECTS_HREF.ios, label: "Projects", only: "ios" },
  { href: PROJECTS_HREF.ai, label: "Projects", only: "ai" },
  { href: "/#experience", label: "Experience", only: "ios" },
  { href: "/#ai-experience", label: "Experience", only: "ai" },
  { href: "/#contact", label: "Contact" },
];

export const CV_HREF = "/DoanPhuong.pdf";
