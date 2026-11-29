import { aiProjects, aiProjectsIntro } from "@/components/data/ai-data";
import { SectionHead } from "@/components/sections/section-head";
import { ExtLink } from "@/components/ui/ext-link";

export function AiProjectsSection() {
  return (
    <section className="section" id="ai-projects" aria-labelledby="ai-projects-h" data-only="ai">
      <div className="wrap">
        <SectionHead id="ai-projects-h" title="Projects" num="02" aside={<p>{aiProjectsIntro}</p>} />
        <div className="ai-projects">
          {aiProjects.map((p) => (
            <article key={p.title} className="card ai-card">
              <div className="card__title">
                <h3>{p.title}</h3>
                <span className="card__type">{p.type}</span>
              </div>
              <p className="card__desc">{p.description}</p>
              <ul className="bul">
                {p.bullets.map((b) => (
                  // Static copy from the data file; only <strong> markup.
                  <li key={b} dangerouslySetInnerHTML={{ __html: b }} />
                ))}
              </ul>
              <div className="chips">
                {p.chips.map((c) => (
                  <span key={c} className="chip">
                    {c}
                  </span>
                ))}
              </div>
              <div className="card__foot">
                <div className="card__links">
                  <ExtLink href={p.link.href}>{p.link.label}</ExtLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
