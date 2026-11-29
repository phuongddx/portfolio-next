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

export const CASE_LINKS: NavLink[] = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export const CV_HREF = "/DoanPhuong.pdf";
