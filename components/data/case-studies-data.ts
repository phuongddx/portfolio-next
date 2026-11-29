// Case-study routes under /work/[slug]: metadata for each page.
export interface CaseStudyMeta {
  slug: string;
  title: string;
  description: string;
}

export const caseStudies: CaseStudyMeta[] = [
  {
    slug: "epost-design-system",
    title: "ePost Design System",
    description: "UIKit + SwiftUI design-system library for the ePost iOS app, adopted by 3+ teams.",
  },
  {
    slug: "sos-mac",
    title: "SOS Mac",
    description:
      "A system cleaner for macOS. Everything it finds is shown to you first, and every deletion goes to the Trash, so it can be undone.",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
