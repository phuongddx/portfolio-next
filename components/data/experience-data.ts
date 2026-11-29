// Experience and skills for both readings. Copy from the approved Build Sheet design.
// Bullet strings are static HTML and may contain <strong>.

export interface Job {
  when: string;
  duration: string;
  company: string;
  role: string;
  meta: string;
  /** Shown only in the AI reading, above the bullets. */
  aiImpact?: string;
  bullets: string[];
  /** Different bullets for the AI reading; falls back to `bullets`. */
  aiBullets?: string[];
  stack: string;
}

export const experienceIntro =
  "Four companies since 2020, from team lead on a VPN app to the AI platform at Axon Active.";

const PLATFORM =
  "Since 2026-06, core engineer on the company's internal AI agent platform: agents, tools, knowledge, and code search delivered to <strong>~100 users'</strong> IDEs via MCP";

export const jobs: Job[] = [
  {
    when: "07/2024 – Present",
    duration: "2 years 5 months",
    company: "Axon Active",
    role: "Software Engineer (iOS → AI Platform)",
    meta: "Ho Chi Minh City · Hybrid",
    aiImpact: "Internal AI agent platform serving ~100 users",
    bullets: [
      "Built a UIKit + SwiftUI design-system library adopted by <strong>3+ teams</strong>, cutting UI development time <strong>~40%</strong> on the ePost iOS app",
      PLATFORM,
      "Built the code-intelligence service (SCIP + Zoekt, hybrid search, call/type hierarchy, blast radius) indexing <strong>11 pilot repos</strong> on free OSS, avoiding a <strong>~$2.2k/month</strong> vendor tool",
    ],
    aiBullets: [
      PLATFORM,
      "Built the code-intelligence service (SCIP + Zoekt, hybrid search, call/type hierarchy, blast radius) indexing <strong>11 pilot repos</strong> (<strong>~30k symbols</strong> in the largest) on free OSS, avoiding a <strong>~$2.2k/month</strong> vendor tool",
      "Designed the tool admission gate every agent tool call passes through: fail-open catalog/governance, fail-closed enforcement, full audit trail; verified with ArchUnit contracts and mutation testing",
      "Shipped per-user OAuth gateways for Jira/Confluence and Bitbucket (OAuth 2.0 3LO, KMS envelope encryption, SSRF allowlists), unblocking agents on company data",
      "Replaced the MCP server's fixed tool list with discover / executeRead / executeWrite meta-tools and hardened session expiry, so IDE agents reach the full catalog reliably",
      "Earlier: built a UIKit + SwiftUI design-system library adopted by <strong>3+ teams</strong>, cutting UI development time <strong>~40%</strong> on the ePost iOS app",
    ],
    stack:
      "Java 21 / Quarkus · Python / FastAPI · Google ADK · TypeScript MCP · Vertex AI · pgvector · GKE · Cloud Build · Swift / SwiftUI",
  },
  {
    when: "12/2023 – 06/2024",
    duration: "7 months",
    company: "S3 Corp",
    role: "Software Engineer (iOS)",
    meta: "Ho Chi Minh City · Remote",
    bullets: [
      "Delivered feature screens on Coordinator + MVVM with RxSwift, integrating REST, APNs push, and real-time WebSocket connections",
      "Reached <strong>90%</strong> unit-test coverage at the ViewModel layer with XCTest and RxTest",
    ],
    stack: "Swift · RxSwift · Coordinator + MVVM · XCTest · WebSocket",
  },
  {
    when: "05/2022 – 12/2023",
    duration: "1 year 8 months",
    company: "ZILLEARN",
    role: "iOS Engineer",
    meta: "Ho Chi Minh City · On-site",
    bullets: [
      "Led the refactor to Coordinator + MVVM across iOS and tvOS, and built the tvOS course and video-playback experience with AVFoundation",
      "Set up CI/CD with Fastlane and Bitrise for automated Firebase App Distribution and TestFlight releases",
    ],
    stack: "Swift · tvOS · AVFoundation · Fastlane · Bitrise",
  },
  {
    when: "04/2020 – 03/2022",
    duration: "2 years",
    company: "Windscribe",
    role: "Software Engineer (iOS), Team Lead",
    meta: "Canada · Remote",
    bullets: [
      "Led a <strong>team of 2–3</strong> on the production VPN app, owning planning, code review, and feature strategy with the CEO and CTO",
      "Implemented OAuth 2.0 with PKCE, AES credential encryption via Keychain, and zero-knowledge VPN tunnel key management",
      "Built session-state and refresh-token handling, deep links, and a Notification Service Extension for rich push",
    ],
    stack: "Swift · OAuth 2.0 / PKCE · Keychain · Network Extension · Push extensions",
  },
];

export type SkillTone = "core" | "normal" | "quiet";
export interface SkillRow {
  label: string;
  tone: SkillTone;
  items: string[];
}

export const skillsIntro = {
  ios: "Six years of native iOS, plus the Python and Java I now use on the AI platform.",
  ai: "Retrieval, backend and delivery for the AI platform, with the six iOS years still in hand.",
};

export const iosSkills: SkillRow[] = [
  { label: "Languages", tone: "core", items: ["Swift", "Python", "Java", "TypeScript", "Ruby", "Bash"] },
  {
    label: "Frameworks",
    tone: "core",
    items: ["UIKit", "SwiftUI", "Combine", "RxSwift", "RxCocoa", "AVFoundation", "HealthKit", "StoreKit", "Network Extension", "Core Data", "SwiftData"],
  },
  {
    label: "Architecture",
    tone: "normal",
    items: ["Coordinator Pattern", "MVVM (Input/Output)", "SOLID", "Clean Architecture", "CI/CD", "Multi-scheme (Dev/Staging/Prod)"],
  },
  {
    label: "Expertise",
    tone: "normal",
    items: [
      "Design Systems",
      "REST APIs",
      "WebSocket",
      "Token Refresh / Session State",
      "Deep Links",
      "Push Notifications (APNs)",
      "Notification Service Extension",
      "OAuth 2.0 / PKCE",
      "AES Encryption / Keychain",
      "Zero-Knowledge",
    ],
  },
  {
    label: "Tools",
    tone: "normal",
    items: ["Xcode", "Swift Package Manager (SPM)", "Fastlane", "Bitrise", "Firebase App Distribution", "TestFlight", "Instruments", "XCTest", "RxTest"],
  },
  { label: "Services", tone: "quiet", items: ["Firebase Suite", "Firebase Analytics", "Crashlytics", "OneSignal", "APNs"] },
  {
    label: "AI Platform",
    tone: "quiet",
    items: ["MCP", "Python / FastAPI", "Java 21 / Quarkus", "Google ADK", "Vertex AI", "pgvector"],
  },
];

export const aiSkills: SkillRow[] = [
  { label: "AI & Retrieval", tone: "core", items: ["MCP", "Hybrid Search (SCIP + Zoekt)", "Google ADK", "Vertex AI"] },
  { label: "Languages", tone: "core", items: ["Swift", "Python", "Java 21", "TypeScript"] },
  { label: "Backend", tone: "normal", items: ["FastAPI", "Quarkus", "Postgres / pgvector", "Deno / Hono"] },
  { label: "Cloud & Delivery", tone: "normal", items: ["GKE", "Cloud Build", "Fastlane", "Bitrise"] },
  { label: "Mobile", tone: "normal", items: ["SwiftUI", "UIKit", "RxSwift", "HealthKit / StoreKit"] },
  { label: "Security", tone: "quiet", items: ["OAuth 2.0 / PKCE", "Keychain Services", "KMS Envelope Encryption", "SSRF Allowlists"] },
  { label: "Quality", tone: "quiet", items: ["XCTest / RxTest", "ArchUnit", "Mutation Testing"] },
];

export const openSource = [
  {
    title: "jarvis",
    lang: "Python",
    description:
      "Local-first code-intelligence MCP server. Hybrid retrieval fuses dense vectors, Zoekt lexical search, and SCIP symbols via reciprocal rank fusion. On PyPI (jarvis-mcp) and the official MCP Registry.",
    topics: "mcp · code-intelligence · scip · tree-sitter · lancedb",
    href: "https://github.com/jarvis-intelligence/jarvis",
  },
  {
    title: "LLM Gateway",
    lang: "Python",
    description:
      "OpenAI-compatible gateway routing to 500+ models behind one key, capturing TTFT, latency, and token usage per request, with an agent-run trace viewer and per-model circuit breakers.",
    topics: "llm · gateway · observability · fastapi · sse",
    href: "https://github.com/phuongddx/llm-gateway",
  },
  {
    title: "spm-cache",
    lang: "Ruby",
    description: "Swift Package Manager xcframework cache proxy, shipped with a Homebrew tap and a GitHub Action.",
    topics: "swift-package-manager · xcframework · cache · homebrew · github-actions",
    href: "https://github.com/phuongddx/spm-cache",
  },
];
