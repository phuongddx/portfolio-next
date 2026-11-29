import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EpostCase } from "@/components/case-study/epost-case";
import { SosMacCase } from "@/components/case-study/sos-mac-case";
import { caseStudies, getCaseStudy } from "@/components/data/case-studies-data";
import { CaseNav } from "@/components/layout/site-nav";

const PAGES: Record<string, () => JSX.Element> = {
  "epost-design-system": EpostCase,
  "sos-mac": SosMacCase,
};

// Page-level openGraph replaces the inherited file-based image, so it is set here again.
const OG_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Doan Duy Phuong, iOS Engineer: 6+ years shipping production iOS apps, and a design system adopted by 3+ teams.",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const cs = getCaseStudy(params.slug);
  if (!cs) return {};
  const title = `${cs.title} | Doan Duy Phuong`;
  return {
    title,
    description: cs.description,
    alternates: { canonical: `/work/${cs.slug}` },
    openGraph: {
      title,
      description: cs.description,
      url: `/work/${cs.slug}`,
      type: "article",
      siteName: "Doan Duy Phuong — iOS Engineer",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description: cs.description, images: [OG_IMAGE.url] },
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const Page = PAGES[params.slug];
  if (!Page) notFound();
  return (
    <>
      <CaseNav />
      <Page />
    </>
  );
}
