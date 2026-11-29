import { aiSkills, iosSkills, skillsIntro, type SkillRow } from "@/components/data/experience-data";
import { SectionHead } from "@/components/sections/section-head";

const TONE_CLASS = { core: "skillset skillset--core", normal: "skillset", quiet: "skillset skillset--quiet" };

function Rows({ rows, only }: { rows: SkillRow[]; only: "ios" | "ai" }) {
  return (
    <div className="rows" data-only={only}>
      {rows.map((r) => (
        <div key={r.label} className="row">
          <span className="label">{r.label}</span>
          <div className={TONE_CLASS[r.tone]}>
            {r.items.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkillsSection() {
  return (
    <section className="section skills" aria-labelledby="skills-h">
      <span id="skills" data-only="ios" />
      <span id="ai-skills" data-only="ai" />
      <div className="wrap">
        <SectionHead
          id="skills-h"
          title="Skills"
          num={{ ios: "04", ai: "05" }}
          aside={
            <>
              <p data-only="ios">{skillsIntro.ios}</p>
              <p data-only="ai">{skillsIntro.ai}</p>
            </>
          }
        />
        <Rows rows={iosSkills} only="ios" />
        <Rows rows={aiSkills} only="ai" />
      </div>
    </section>
  );
}
