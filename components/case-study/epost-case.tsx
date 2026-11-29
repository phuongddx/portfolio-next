import Link from "next/link";
import { EPOST_IMAGES } from "@/components/data/projects-data";
import { CaseFooter, CaseHero, CaseImg, CaseSection, CaseStats, Chips, MetaLink } from "@/components/case-study/case-parts";

const SHOTS = [EPOST_IMAGES.bus, EPOST_IMAGES.inbox, EPOST_IMAGES.letter];

// The design's Context, How it works and My role sections are placeholder notes for Phương to fill in
// ("Cần Phương bổ sung"); they are left out until that copy exists.
export function EpostCase() {
  return (
    <>
      <main id="main">
        <CaseHero
          kicker="Case study · Design System"
          title="ePost Design System"
          lead="UIKit + SwiftUI design-system library for the ePost iOS app, adopted by 3+ teams."
          meta={[
            { label: "Company", value: "Axon Active" },
            { label: "Period", value: "From 07/2024" },
            { label: "Platform", value: "iOS · UIKit + SwiftUI" },
            {
              label: "App",
              value: (
                <MetaLink href="https://apps.apple.com/us/app/swiss-post/id378676700">
                  Swiss Post on the App Store
                </MetaLink>
              ),
            },
          ]}
        />

        <div className="wrap">
          <figure style={{ margin: 0 }}>
            <div className="cs-stage" style={{ background: "var(--stage-epost)" }}>
              <div className="shots">
                {SHOTS.map((img, i) => (
                  <div key={img.src} className="shot">
                    <CaseImg image={img} sizes="(max-width: 640px) 50vw, 300px" priority={i === 1} />
                  </div>
                ))}
              </div>
            </div>
            <figcaption className="caption">
              Swiss Post app, App Store screenshots: PostBus vehicles followed live, the ePost inbox, sending a letter.
            </figcaption>
          </figure>

          <CaseSection id="out-h" title="Outcome" style={{ marginTop: "var(--space-8)" }}>
            <CaseStats
              items={[
                { value: "~40%", label: "reduction in UI development time", accent: true },
                { value: "3+ teams", label: "adopted the library" },
              ]}
            />
          </CaseSection>

          <CaseSection id="built-h" title="What I built">
            <div>
              <p>
                A UIKit + SwiftUI design-system library for the ePost iOS app. It was adopted by 3+ teams and cut UI
                development time by about 40% on the app.
              </p>
              <Chips items={["SwiftUI", "UIKit", "Design Systems"]} />
            </div>
          </CaseSection>

          <div className="cs-next">
            <span className="label">Next project</span>
            <Link className="big" href="/work/sos-mac">
              SOS Mac →
            </Link>
          </div>
        </div>
      </main>
      <CaseFooter>© 2026 Doan Duy Phuong. App screenshots are from the App Store.</CaseFooter>
    </>
  );
}
