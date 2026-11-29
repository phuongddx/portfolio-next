import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { PROJECTS_HREF } from "@/components/layout/nav-links";
import { ExtLink } from "@/components/ui/ext-link";

/** "All projects" back to home: one link per reading, the other one is hidden by CSS. */
export function ProjectsLink({ className, children }: { className: string; children: ReactNode }) {
  return (
    <>
      <Link className={className} href={PROJECTS_HREF.ios} data-only="ios">
        {children}
      </Link>
      <Link className={className} href={PROJECTS_HREF.ai} data-only="ai">
        {children}
      </Link>
    </>
  );
}

export interface MetaItem {
  label: string;
  value: ReactNode;
}

interface CaseHeroProps {
  kicker: string;
  title: string;
  lead: string;
  badge?: string;
  meta: MetaItem[];
}

export function CaseHero({ kicker, title, lead, badge, meta }: CaseHeroProps) {
  return (
    <section className="cs-hero">
      <div className="wrap" data-enter>
        <ProjectsLink className="crumb">← All projects</ProjectsLink>
        <p className="label" style={{ marginTop: "var(--space-5)" }}>
          {kicker}
        </p>
        <h1>{title}</h1>
        <p className="hero__lead">{lead}</p>
        {badge && (
          <p style={{ marginTop: "var(--space-5)" }}>
            <span className="badge badge--dev">{badge}</span>
          </p>
        )}
        <dl className="cs-meta">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="label">{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function MetaLink({ href, children }: { href: string; children: ReactNode }) {
  return <ExtLink href={href}>{children}</ExtLink>;
}

export function CaseSection({
  id,
  title,
  children,
  style,
}: {
  id: string;
  title: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <section className="cs-cols" style={style} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

export function CaseStats({ items, four }: { items: { value: string; label: string; accent?: boolean }[]; four?: boolean }) {
  return (
    <div className={four ? "cs-stats cs-stats4" : "cs-stats"}>
      {items.map((s) => (
        <div key={s.value} className={s.accent ? "fact fact--accent" : "fact"}>
          <b>{s.value}</b>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <div className="chips" style={{ marginTop: "var(--space-5)" }}>
      {items.map((c) => (
        <span key={c} className="chip">
          {c}
        </span>
      ))}
    </div>
  );
}

export interface CaseImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export function CaseImg({ image, sizes, priority }: { image: CaseImage; sizes: string; priority?: boolean }) {
  return (
    <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes={sizes} priority={priority} />
  );
}

export function CaseFooter({ children }: { children: ReactNode }) {
  return (
    <footer className="footer" style={{ marginTop: 0 }}>
      <div className="wrap case-footer">{children}</div>
    </footer>
  );
}
