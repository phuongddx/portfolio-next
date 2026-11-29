import { experienceIntro, jobs } from "@/components/data/experience-data";
import { SectionHead } from "@/components/sections/section-head";

function Bullets({ items, only }: { items: string[]; only?: "ios" | "ai" }) {
  return (
    <ul className="bul" data-only={only}>
      {items.map((b) => (
        // Static copy from the data file; only <strong> markup.
        <li key={b} dangerouslySetInnerHTML={{ __html: b }} />
      ))}
    </ul>
  );
}

export function ExperienceSection() {
  return (
    <section className="section" aria-labelledby="exp-h" data-exp>
      <span id="experience" data-only="ios" />
      <span id="ai-experience" data-only="ai" />
      <div className="wrap">
        <SectionHead id="exp-h" title="Experience" num={{ ios: "03", ai: "04" }} aside={<p>{experienceIntro}</p>} />
        <div>
          {jobs.map((job) => (
            <article key={job.company} className="job">
              <p className="job__when">
                {job.when}
                <small>{job.duration}</small>
              </p>
              <div>
                <h3>
                  {job.company} <span>· {job.role}</span>
                </h3>
                <p className="job__meta">{job.meta}</p>
                {job.aiImpact && (
                  <span
                    className="job__impact chip"
                    data-only="ai"
                    style={{ background: "var(--accent-soft)", color: "var(--ink)" }}
                  >
                    {job.aiImpact}
                  </span>
                )}
                {job.aiBullets ? (
                  <>
                    <Bullets items={job.bullets} only="ios" />
                    <Bullets items={job.aiBullets} only="ai" />
                  </>
                ) : (
                  <Bullets items={job.bullets} />
                )}
                <p className="job__stack">{job.stack}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
