import { CONTACT } from "@/components/data/contact-data";
import { openSource } from "@/components/data/experience-data";
import { SectionHead } from "@/components/sections/section-head";
import { ExtLink } from "@/components/ui/ext-link";

export function OpenSourceSection() {
  return (
    <section className="section" id="open-source" aria-labelledby="os-h" data-only="ios">
      <div className="wrap">
        <SectionHead
          id="os-h"
          title="Open source"
          num="05"
          aside={<p>Tools I maintain for code intelligence, model routing and Swift builds.</p>}
        />
        <div className="repos">
          {openSource.map((r) => (
            <article key={r.title} className="card repo">
              <div className="card__title">
                <h3>{r.title}</h3>
                <span className="card__type">{r.lang}</span>
              </div>
              <p className="card__desc">{r.description}</p>
              <p className="topics">{r.topics}</p>
              <div className="card__foot">
                <div className="card__links">
                  <ExtLink href={r.href}>Source on GitHub</ExtLink>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="repos__all">
          <ExtLink className="link--accent" href={CONTACT.github.href}>
            All repositories on GitHub
          </ExtLink>
        </p>
      </div>
    </section>
  );
}
