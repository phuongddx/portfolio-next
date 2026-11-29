import { SectionHead } from "@/components/sections/section-head";

const PLATFORM =
  "Since June 2026 I've been a core engineer on Axon Active's internal AI agent platform, owning the code-intelligence, tool-admission, and vendor-gateway services used by ~100 people across engineering, marketing, product, and leadership.";
const SIDE =
  "Outside work I maintain jarvis, a local-first code-intelligence MCP server on PyPI and the official MCP Registry, and ship Stress AI Coach, an iOS + watchOS app on the App Store.";
const YEARS = "I'm a software engineer with 6+ years shipping production apps, including 2 years as a team lead.";
const NATIVE = "Most of that time was native iOS: Swift, SwiftUI, UIKit, RxSwift, and Coordinator + MVVM.";

export function AboutSection() {
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <SectionHead id="about-h" title="About" num="01" />
        <div className="rows">
          <div className="row">
            <span className="label">In short</span>
            <div className="about__body" data-only="ios">
              <p className="lead">{YEARS}</p>
              <p>{NATIVE}</p>
              <p>{PLATFORM}</p>
              <p>{SIDE}</p>
            </div>
            <div className="about__body" data-only="ai">
              <p className="lead">{PLATFORM}</p>
              <p>{SIDE}</p>
              <p>
                {YEARS} {NATIVE}
              </p>
            </div>
          </div>
          <div className="row">
            <span className="label">Details</span>
            <dl className="kv">
              <div>
                <dt className="label">Based in</dt>
                <dd>Ho Chi Minh City, Vietnam (UTC+7)</dd>
              </div>
              <div>
                <dt className="label">Education</dt>
                <dd>Ho Chi Minh City University of Technology, Software Engineering, 2013 – 2017</dd>
              </div>
              <div>
                <dt className="label">Working</dt>
                <dd>Full-time or contract, remote or in Ho Chi Minh City</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
