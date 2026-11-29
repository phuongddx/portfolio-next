// AI platform reading: Projects cards and the "How the resume update shipped" walkthrough.
// Copy from the approved Build Sheet design.

export interface AiProject {
  title: string;
  type: string;
  description: string;
  /** Bullet HTML: static copy that may contain <strong>. */
  bullets: string[];
  chips: string[];
  link: { label: string; href: string };
}

export const aiProjectsIntro = "Retrieval, gateways and an iOS app with its own backend.";

export const aiProjects: AiProject[] = [
  {
    title: "jarvis",
    type: "MCP server",
    description:
      "Local-first code-intelligence MCP server, published on PyPI (jarvis-mcp) and the official MCP Registry.",
    bullets: [
      "Hybrid retrieval fusing dense vectors, Zoekt lexical search, and SCIP symbols via reciprocal rank fusion, so NL questions and exact-symbol lookups share one index",
      "AST-aware chunking with tree-sitter, model-pinned embeddings, and atomic index publishing (zero-downtime reindex)",
      "Shipped as compiled wheels with one-command plugins for Claude Code, Cursor, and Codex",
    ],
    chips: ["Python", "LanceDB", "tree-sitter", "SCIP", "Zoekt"],
    link: { label: "GitHub", href: "https://github.com/jarvis-intelligence/jarvis" },
  },
  {
    title: "Stress AI Coach",
    type: "iOS + watchOS app",
    description: "iOS + watchOS app with a streaming AI coach, live on the App Store.",
    bullets: [
      "Privacy-first stress scoring from HealthKit; raw health data never leaves the device, only derived scores reach the model",
      "Self-owned backend: SSE proxy over a <strong>4-model fallback chain</strong>, crash-safe credit metering, Firebase auth",
      "Offline StoreKit receipt verification, Postgres on Dokploy",
    ],
    chips: ["Swift", "HealthKit", "StoreKit", "Deno/Hono", "SSE", "OpenRouter", "Postgres"],
    link: { label: "App Store", href: "https://apps.apple.com/us/app/stress-ai-coach/id6778478266" },
  },
  {
    title: "LLM Gateway & Agent Observability",
    type: "Model gateway",
    description: "OpenAI-compatible gateway and agent-run control plane for picking models on cost and speed.",
    bullets: [
      "Routes to <strong>500+ models</strong> behind one key, capturing TTFT, latency, and token usage per request",
      "DAG trace viewer and run comparison for agent runs",
      "Per-model circuit-breaker states to surface degrading providers early",
    ],
    chips: ["FastAPI", "React", "TypeScript", "SSE"],
    link: { label: "GitHub", href: "https://github.com/phuongddx/llm-gateway" },
  },
  {
    title: "Open-source Contributions",
    type: "Upstream work",
    description: "Upstream work on code intelligence, LLM routing, and Swift build tooling.",
    bullets: [
      "scip-swift: extended SCIP indexing to Swift via SourceKit-LSP; contributed a typeHierarchy fix upstream to scip-code/scip",
      "OmniRoute: <strong>2 merged PRs</strong> adding SSE streaming for GLM-5.3 effort tiers",
      "spm-cache: SPM xcframework cache proxy with Homebrew tap and GitHub Action",
    ],
    chips: ["Swift", "SourceKit-LSP", "SCIP", "SSE", "SPM"],
    link: { label: "GitHub", href: "https://github.com/phuongddx" },
  },
];

const R = "https://github.com/phuongddx/portfolio-next";

export interface WorkflowStep {
  label: string;
  clause: string;
  desc: string;
  gate: string;
  artifact: string;
  evidence: { label: string; href: string };
  /** Terminal output HTML: static copy with t-acc / t-ok / t-bad / t-dim spans. */
  output: string;
}

export const workflowIntro =
  "How the resume-content update shipped: 6 planned tasks, 7 commits, 4 Important issues caught in review.";

export const workflowSteps: WorkflowStep[] = [
  {
    label: "Context",
    clause: "First, the agent reads the repo",
    desc: "Agents map the repo before touching it, so every change starts from written conventions.",
    gate: "Read-only, no gate",
    artifact: "AGENTS.md · ARCHITECTURE.md · docs/engineering/",
    evidence: { label: "docs/engineering", href: `${R}/tree/main/docs/engineering` },
    output:
      '<span class="t-acc">$</span> ls\nAGENTS.md\nARCHITECTURE.md\ndocs/engineering/\n  conventions.md\n  infrastructure.md\n  tech-stack.md',
  },
  {
    label: "Intent & Spec",
    clause: "Then I correct what it understood",
    desc: "I state the outcome; the agent writes its understanding back, I correct it, and the design becomes a spec.",
    gate: "I correct the understanding and approve the spec",
    artifact: "spec.md",
    evidence: { label: "spec.md, this section's spec", href: `${R}/blob/main/docs/features/resume-content/spec.md` },
    output: 'docs/features/resume-content/spec.md\n\n<span class="t-ok">ok</span> owner confirmed: both modes, iOS default',
  },
  {
    label: "Plan",
    clause: "The spec becomes small tasks",
    desc: "The spec becomes bite-sized tasks, each with exact files, values, and a check to run.",
    gate: "I approve and pick the execution mode",
    artifact: "plan.md: bite-sized tasks with exact checks",
    evidence: { label: "plan.md", href: `${R}/blob/main/docs/features/resume-content/plan.md` },
    output: 'docs/features/resume-content/plan.md\n\n<span class="t-ok">ok</span> 6 tasks, each with an exact check',
  },
  {
    label: "Build",
    clause: "A fresh agent for every task",
    desc: "A fresh agent implements each task and commits it; nothing carries over between tasks.",
    gate: "Lint, type check, and build must pass",
    artifact: "One commit per task, each by a fresh agent",
    evidence: { label: "5 build commits", href: `${R}/compare/f19d974...7a41c1c` },
    output:
      '<span class="t-acc">$</span> build --task 1..5\n<span class="t-ok">✓</span> 5 commits · lint + types per task\n\n<span class="t-dim">commit list: components/data/ai-resume-data.ts</span>',
  },
  {
    label: "Review",
    clause: "Review on a stronger model",
    desc: "Each task gets a spec-and-quality review; then a stronger model reviews the whole change.",
    gate: "Reviewer verdict, then one fix wave",
    artifact: "review.md: per-task review, then whole-change review on a stronger model",
    evidence: { label: "review.md", href: `${R}/blob/main/docs/features/resume-content/review.md` },
    output:
      '<span class="t-acc">$</span> review --whole-change\n<span class="t-bad">✗</span> 4 Important findings\n\n  <span class="t-bad">1</span> 5 of 7 AI skill bars rendered grey\n  <span class="t-bad">2</span> Link-preview image route crashed\n  <span class="t-bad">3</span> Skill-category icons went missing\n  <span class="t-bad">4</span> Featured Project card overstated the CV\n\n<span class="t-ok">✓</span> All four fixed in 4881249, then re-reviewed.',
  },
  {
    label: "Ship",
    clause: "I make the integration call",
    desc: "Gates re-run on the final tree, and I decide how it integrates.",
    gate: "I make the integration call",
    artifact: "Pushed commit range",
    evidence: { label: "f19d974…f7d4237", href: `${R}/compare/f19d974...f7d4237` },
    output: '<span class="t-acc">$</span> ship\n<span class="t-ok">ok</span> build · pushed f19d974..f7d4237',
  },
];
