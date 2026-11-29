import Image from "next/image";
import { CONTACT } from "@/components/data/contact-data";
import { EPOST_IMAGES, WINDSCRIBE_IMAGE } from "@/components/data/projects-data";
import { CV_HREF } from "@/components/layout/nav-links";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { ExtLink } from "@/components/ui/ext-link";
import { DownloadIcon, GlobeIcon, MailIcon, PinIcon } from "@/components/ui/icons";

const HERO_SHOTS = [EPOST_IMAGES.inbox, EPOST_IMAGES.bus, WINDSCRIBE_IMAGE];

const IOS_FACTS = [
  { value: "6+ years", label: "shipping production apps" },
  { value: "4 apps", label: "on the App Store" },
  { value: "~40%", label: "less UI development time on ePost", accent: true },
  { value: "3+ teams", label: "adopted the ePost design system" },
  { value: "2 years", label: "as team lead, team of 2–3" },
  { value: "90%", label: "ViewModel unit-test coverage" },
];

const AI_FACTS = [
  { value: "~100", label: "users of the internal AI platform", accent: true },
  { value: "11", label: "pilot repos indexed" },
  { value: "~30k", label: "symbols in the largest repo" },
  { value: "~$2.2k", label: "a month in vendor tooling avoided" },
  { value: "500+", label: "models behind one LLM gateway key" },
  { value: "2", label: "merged PRs to OmniRoute" },
];

// Career stripe: widths in months, 2020-04 → 2026-11 (79 months).
const CAREER = [
  { flex: 23, label: "Windscribe", track: "ios" },
  { flex: 2 },
  { flex: 19, label: "ZILLEARN", track: "ios" },
  { flex: 6, label: "S3", track: "ios" },
  { flex: 1 },
  { flex: 22, label: "Axon Active", track: "ios" },
  { flex: 1 },
  { flex: 5, label: "AI", track: "ai" },
];

const AXIS = [
  { year: "2020", left: "0" },
  { year: "2022", left: "26.6%" },
  { year: "2024", left: "57%" },
  { year: "2026", left: "87.3%" },
];

function Facts({ facts, only }: { facts: typeof IOS_FACTS; only: "ios" | "ai" }) {
  return (
    <ul className="facts" data-only={only} aria-label="Key numbers">
      {facts.map((f) => (
        <li key={f.value} className={f.accent ? "fact fact--accent" : "fact"}>
          <b>{f.value}</b>
          <span>{f.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero__grid">
          <div data-enter>
            <p className="status">
              <i aria-hidden="true" />
              Open to full-time roles and contract projects
            </p>
            <h1 id="hero-title">iOS Engineer</h1>
            <p className="hero__lead" data-only="ios">
              Six years shipping production iOS apps from Ho Chi Minh City: a design system adopted by 3+ teams, a VPN
              app I led, and a tvOS learning platform.
            </p>
            <p className="hero__lead" data-only="ai">
              Core engineer on Axon Active&apos;s internal AI agent platform: agents, tools, knowledge and code search
              delivered to ~100 users&apos; IDEs through MCP.
            </p>
            <div className="badges" data-only="ai" aria-label="Main tools">
              {["MCP", "Python", "Java / Quarkus", "Vertex AI", "Swift"].map((c) => (
                <span key={c} className="chip">
                  {c}
                </span>
              ))}
            </div>
            <p className="phrase" data-only="ai">
              Context → Spec → Plan → Build → Review → Ship
            </p>
            <p className="hero__meta">
              <span>
                <PinIcon />
                Ho Chi Minh City, Vietnam · UTC+7
              </span>
              <span>
                <GlobeIcon />
                Remote or on-site
              </span>
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href={CONTACT.mailto}>
                <MailIcon />
                Email me
              </a>
              <a className="btn btn--secondary" href={CV_HREF} download="DoanPhuong.pdf">
                <DownloadIcon />
                Download CV
              </a>
              <span className="hero__links">
                <ExtLink href={CONTACT.linkedin.href}>LinkedIn</ExtLink>
                <ExtLink href={CONTACT.github.href}>GitHub</ExtLink>
              </span>
            </div>
            <div className="readas">
              <span className="label" id="readas-label">
                Read as
              </span>
              <ModeToggle variant="hero" labelledBy="readas-label" />
            </div>
          </div>

          <figure style={{ margin: 0 }} data-only="ios">
            <div className="stage stage--hero">
              <span className="stage__tag">Screens from apps I built</span>
              <div className="shots shots--hero">
                {HERO_SHOTS.map((s) => (
                  <div key={s.src} className="shot">
                    <Image
                      src={s.src}
                      width={s.width}
                      height={s.height}
                      alt={s.alt}
                      sizes="(max-width: 960px) 40vw, 200px"
                      priority
                    />
                  </div>
                ))}
              </div>
            </div>
            <figcaption className="caption">
              ePost inbox in the Swiss Post app, App Store screenshot. I built the ePost iOS design-system library.
            </figcaption>
          </figure>
          <figure style={{ margin: 0 }} data-only="ai">
            <div className="term" role="img" aria-label="Terminal installing jarvis-mcp from PyPI">
              <div className="term__bar">
                <i />
                <i />
                <i />
                <span>jarvis · PyPI</span>
              </div>
              <div className="term__body">
                <span className="t-dim"># Local-first code-intelligence MCP server</span>
                {"\n"}
                <span className="t-dim"># On PyPI (jarvis-mcp) and the official MCP Registry</span>
                {"\n\n"}
                <span className="t-acc">$</span> <span className="t-cmd">pip install jarvis-mcp</span>
                {"\n\n"}
                <span className="t-dim">retrieval</span>
                {"   dense vectors + Zoekt + SCIP\n"}
                <span className="t-dim">fusion</span>
                {"      reciprocal rank fusion\n"}
                <span className="t-dim">chunking</span>
                {"    tree-sitter, AST-aware\n"}
                <span className="t-dim">plugins</span>
                {"     Claude Code · Cursor · Codex\n\n"}
                <span className="t-ok">✓</span>
                {" one index for NL questions and exact-symbol lookups\n"}
                <span className="cursor" aria-hidden="true" />
              </div>
            </div>
            <figcaption className="caption">jarvis, my code-intelligence MCP server, on PyPI.</figcaption>
          </figure>
        </div>

        <Facts facts={IOS_FACTS} only="ios" />
        <Facts facts={AI_FACTS} only="ai" />

        <div className="career" aria-label="Career timeline">
          <div className="career__head">
            <span className="label">Career</span>
            <span className="label" data-only="ios">
              iOS · 2020 – 2026
            </span>
            <span className="label" data-only="ai">
              AI platform · since 06/2026
            </span>
          </div>
          <div className="career__bar">
            {CAREER.map((c, i) =>
              c.label ? (
                <div key={i} className="career__seg" data-track={c.track} style={{ flex: c.flex }}>
                  <span>{c.label}</span>
                </div>
              ) : (
                <div key={i} style={{ flex: c.flex }} />
              ),
            )}
          </div>
          <div className="career__axis" style={{ position: "relative", height: 16, display: "block" }}>
            {AXIS.map((a) => (
              <span key={a.year} style={{ position: "absolute", left: a.left }}>
                {a.year}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
