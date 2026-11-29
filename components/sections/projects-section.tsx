import Link from "next/link";
import { projects, projectsIntro, type Project } from "@/components/data/projects-data";
import { SectionHead } from "@/components/sections/section-head";
import { StageImage } from "@/components/sections/stage-image";
import { ExtLink } from "@/components/ui/ext-link";

function ProjectCard({ project }: { project: Project }) {
  const macs = project.stage.every((s) => s.kind === "mac" || s.kind === "web");
  return (
    <article className={`card card--${project.span}`}>
      <figure style={{ margin: 0 }}>
        <div className="card__stage" style={{ background: project.stageBg }}>
          {macs ? (
            project.stage.map((s) => <StageImage key={s.src} image={s} />)
          ) : (
            <div className="shots">
              {project.stage.map((s) => (
                <StageImage key={s.src} image={s} />
              ))}
            </div>
          )}
        </div>
      </figure>
      <div className="card__body">
        <div className="card__title">
          <h3>{project.title}</h3>
          {project.badges.map((b) => (
            <span key={b.label} className={`badge badge--${b.tone}`}>
              {b.label}
            </span>
          ))}
        </div>
        <p className="card__desc">{project.description}</p>
        {project.stat && (
          <div className="stat">
            <b>{project.stat.value}</b>
            <span>{project.stat.label}</span>
          </div>
        )}
        <div className="chips">
          {project.chips.map((c) => (
            <span key={c} className="chip">
              {c}
            </span>
          ))}
        </div>
        <p className="caption" style={{ margin: 0 }}>
          {project.caption}
        </p>
        <div className="card__foot">
          <div className="card__links">
            {project.links.map((l) =>
              l.caseStudy ? (
                <Link key={l.href} className="link link--accent" href={l.href}>
                  {l.label}
                </Link>
              ) : (
                <ExtLink key={l.href} href={l.href}>
                  {l.label}
                </ExtLink>
              ),
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-h" data-only="ios">
      <div className="wrap">
        <SectionHead id="projects-h" title="Projects" num="02" aside={<p>{projectsIntro}</p>} />
        <div className="bento">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
