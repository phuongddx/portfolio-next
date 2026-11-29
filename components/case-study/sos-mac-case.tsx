import Link from "next/link";
import type { CSSProperties } from "react";
import { SOS_IMAGES } from "@/components/data/projects-data";
import {
  CaseFooter,
  CaseHero,
  CaseImg,
  CaseSection,
  CaseStats,
  Chips,
  MetaLink,
} from "@/components/case-study/case-parts";

const STAGE = [
  SOS_IMAGES.dashboard,
  {
    ...SOS_IMAGES.junk,
    alt: "SOS Mac Junk and Cache results: 20.1 GB found on the capture machine, each item listed for review",
  },
];

const GALLERY = [
  {
    src: "/images/work/sos/macos-02-smart-care.webp",
    alt: "SOS Mac Smart Care: one scan for junk, duplicates and health",
    caption: "Smart Care, real capture.",
  },
  {
    src: "/images/work/sos/macos-09-performance.webp",
    alt: "SOS Mac Performance: live CPU, memory, disk and thermal metrics",
    caption: "Performance, live metrics, real capture.",
  },
  {
    src: "/images/work/sos/macos-10-protection.webp",
    alt: "SOS Mac Protection: hash and YARA malware scan",
    caption: "Protection, hash + YARA scan, real capture.",
  },
];

const MOCKUP = {
  src: "/images/work/sos/sos-space-lens-light-mockup.webp",
  width: 1600,
  height: 1013,
  alt: "Mockup of SOS Mac Space Lens in light mode with a treemap of applications",
};

const GALLERY_SIZES = "(max-width: 760px) 100vw, 420px";

export function SosMacCase() {
  return (
    <>
      <main id="main">
        <CaseHero
          kicker="Case study · macOS"
          title="SOS Mac"
          lead="A system cleaner for macOS. Everything it finds is shown to you first, and every deletion goes to the Trash, so it can be undone."
          badge="In development · not on the Mac App Store yet"
          meta={[
            { label: "Role", value: "Solo developer and product owner" },
            { label: "Platform", value: "macOS 14+ · Apple Silicon" },
            { label: "Stack", value: "Swift 6 · SwiftUI · XPC · YARA" },
            {
              label: "Source",
              value: <MetaLink href="https://github.com/phuongddx/sos-mac">phuongddx/sos-mac</MetaLink>,
            },
          ]}
        />

        <div className="wrap">
          <figure style={{ margin: 0 }}>
            <div className="cs-stage cs-stage--macs" style={{ background: "var(--stage-sos)" }}>
              {STAGE.map((img, i) => (
                <div key={img.src} className="mac">
                  <CaseImg image={img} sizes="(max-width: 760px) 80vw, 760px" priority={i === 0} />
                </div>
              ))}
            </div>
            <figcaption className="caption">
              SOS Mac, real captures from a development build: the dashboard, and Junk &amp; Cache results (20.1 GB
              found on the capture machine).
            </figcaption>
          </figure>

          <CaseSection id="out-h" title="In numbers" style={{ marginTop: "var(--space-8)" }}>
            <CaseStats
              four
              items={[
                { value: "132", label: "Swift Testing tests in 32 files", accent: true },
                { value: "53", label: "Swift source files in CleanCore, the UI-free engine" },
                { value: "1.15M+", label: "items mapped live by Space Lens in one home folder" },
                { value: "Trash-only", label: "every user-file deletion can be put back" },
              ]}
            />
          </CaseSection>

          <CaseSection id="built-h" title="What I built">
            <div>
              <p>
                SOS Mac scans a Mac for junk files, duplicates, disk-hogging folders, leftover application files and
                known-signature malware, then helps clean them up, free memory and watch live performance metrics.
              </p>
              <p>
                It is for people who want a CleanMyMac-class maintenance tool that is open about what it finds and
                never permanently deletes anything without a review step.
              </p>
              <Chips
                items={[
                  "Swift 6 strict concurrency",
                  "SwiftUI",
                  "XcodeGen",
                  "Swift Testing",
                  "SMAppService",
                  "libyara",
                  "Sparkle",
                ]}
              />
            </div>
          </CaseSection>

          <CaseSection id="arch-h" title="Architecture">
            <div
              className="arch"
              role="group"
              aria-label="SOS Mac architecture, from the app down to the privileged daemon"
            >
              <div className="arch__box">
                <b>SwiftUI app</b>
                <span>@MainActor @Observable view models, one explicit Phase state machine per feature.</span>
              </div>
              <p className="arch__down">↓ calls</p>
              <div className="arch__row" style={{ "--n": 2 } as CSSProperties}>
                <div className="arch__box arch__box--core">
                  <b>CleanCore</b>
                  <span>
                    UI-free engine, 53 files: Scanner and Cleaner protocols, async BSD fts() scanning, streaming-hash
                    and dHash duplicates, Space Lens mapping, sysctl / mach / IOKit metrics, cloud OAuth2.
                  </span>
                </div>
                <div className="arch__box">
                  <b>TreemapKit</b>
                  <span>Dependency-free squarified treemap layout for Space Lens.</span>
                </div>
              </div>
              <p className="arch__down">↓ only for privileged work</p>
              <div className="arch__row" style={{ "--n": 2 } as CSSProperties}>
                <div className="arch__box">
                  <b>Root XPC daemon</b>
                  <span>
                    SMAppService.daemon with a fixed, minimal operation set: purge RAM, flush DNS, system caches. Every
                    input re-validated on the server side, caller code signature checked.
                  </span>
                </div>
                <div className="arch__box">
                  <b>Protection</b>
                  <span>libyara and SHA-256 matching, quarantine and restore, Ed25519-verified signature updates.</span>
                </div>
              </div>
            </div>
          </CaseSection>

          <CaseSection id="safe-h" title="Decisions that keep it safe">
            <ul className="bul">
              <li>
                <strong>Trash-only deletion.</strong> Every user-file deletion goes through one Cleaner protocol
                extension that calls FileManager.trashItem(at:). No feature module deletes user files directly.
              </li>
              <li>
                <strong>A real engine, not a UI shell.</strong> All scanning and cleaning logic lives in CleanCore, so
                it is tested without a GUI.
              </li>
              <li>
                <strong>Space Lens at scale.</strong> A streaming fts() scanner, an arena-allocated node pool and a
                squarified layout mapped a 1.15M+-item home folder live.
              </li>
              <li>
                <strong>No generic command passthrough.</strong> The root daemon only runs its fixed operations, and
                only for a correctly signed caller.
              </li>
            </ul>
          </CaseSection>

          <CaseSection id="scr-h" title="Screens">
            <div className="gallery">
              {GALLERY.map((g) => (
                <figure key={g.src}>
                  <CaseImg image={{ src: g.src, width: 1600, height: 1013, alt: g.alt }} sizes={GALLERY_SIZES} />
                  <figcaption className="caption">{g.caption}</figcaption>
                </figure>
              ))}
              <figure>
                <CaseImg image={MOCKUP} sizes={GALLERY_SIZES} />
                <figcaption className="caption">
                  <span className="tag-mock">Mockup</span>Space Lens in light mode with a loaded treemap, redrawn from
                  the real UI. Block sizes are approximate.
                </figcaption>
              </figure>
            </div>
          </CaseSection>

          <CaseSection id="role-h" title="My role">
            <div>
              <p>
                Solo developer and product owner: architecture, all Swift and SwiftUI code, the CleanCore engine,
                tests, CI/CD and release engineering. UI direction is shared with a designer.
              </p>
            </div>
          </CaseSection>

          <CaseSection id="st-h" title="Status">
            <div>
              <p>
                In development. The first release is not public yet: it is not on the Mac App Store or TestFlight, and
                there is no download. The source is public on GitHub.
              </p>
              <p>
                The release pipeline is built in GitHub Actions: Developer ID signing, notarization and a Sparkle
                appcast for a direct download, plus a Mac App Store workflow.
              </p>
            </div>
          </CaseSection>

          <div className="cs-next">
            <Link className="crumb" href="/work/epost-design-system">
              ← ePost Design System
            </Link>
            <Link className="big" href="/#projects">
              All projects →
            </Link>
          </div>
        </div>
      </main>
      <CaseFooter>
        © 2026 Doan Duy Phuong. SOS Mac images are real captures from a development build, except the one marked
        Mockup.
      </CaseFooter>
    </>
  );
}
