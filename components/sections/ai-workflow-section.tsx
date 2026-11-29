"use client";

import { useState } from "react";
import { workflowIntro, workflowSteps } from "@/components/data/ai-data";
import { SectionHead } from "@/components/sections/section-head";

const TOTAL = workflowSteps.length;

// Step-through of how the resume-content update shipped: buttons and a range share one state.
export function AiWorkflowSection() {
  const [n, setN] = useState(5);
  const step = workflowSteps[n - 1];

  return (
    <section className="section" id="ai-workflow" aria-labelledby="ai-workflow-h" data-only="ai">
      <div className="wrap">
        <SectionHead id="ai-workflow-h" title="How the resume update shipped" num="03" aside={<p>{workflowIntro}</p>} />
        <div className="steps">
          {workflowSteps.map((s, i) => (
            <button key={s.label} type="button" className="step" aria-pressed={i === n - 1} onClick={() => setN(i + 1)}>
              <small>0{i + 1}</small>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
        <label className="sr-only" htmlFor="stage-range">
          Stage of the build
        </label>
        <input
          className="range"
          id="stage-range"
          type="range"
          min={1}
          max={TOTAL}
          step={1}
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
        />
        <div className="flow">
          <div className="flow__text" aria-live="polite">
            <span className="label">
              Step {n} of {TOTAL} · {step.label}
            </span>
            <h3>{step.clause}</h3>
            <p>{step.desc}</p>
            <p className="gate">
              <b>Gate:</b>
              <span>{step.gate}</span>
            </p>
          </div>
          <div className="term">
            <div className="term__bar">
              <i />
              <i />
              <i />
              <span>resume-content · session replay</span>
            </div>
            <div className="term__body">
              {/* Static terminal replay from the data file. */}
              <span dangerouslySetInnerHTML={{ __html: step.output }} />
              {"\n"}
              <span className="cursor" aria-hidden="true" />
            </div>
            <div className="term__foot">
              <span>{step.artifact}</span>
              <a href={step.evidence.href} target="_blank" rel="noopener noreferrer">
                {step.evidence.label} ↗<span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
