import type { CSSProperties } from "react";

// iOS reading, Projects bento. Copy and image placement from the approved Build Sheet design,
// with Phương's decisions applied: six cards, no HVA App or xcframework-cli, CoachCal shows only
// "In development", CoachCal and SOS Mac link to GitHub only, and no mockups on the cards.

export type BadgeTone = "live" | "dev" | "beta";

export interface StageImage {
  kind: "shot" | "watch" | "mac" | "web";
  src: string;
  width: number;
  height: number;
  alt: string;
  style?: CSSProperties;
}

export interface ProjectLink {
  label: string;
  href: string;
  /** Internal case-study link, shown in the accent colour. */
  caseStudy?: boolean;
}

export interface Project {
  id: string;
  title: string;
  span: 4 | 6 | 8;
  stageBg: string;
  stage: StageImage[];
  badges: { label: string; tone: BadgeTone }[];
  description: string;
  stat?: { value: string; label: string };
  chips: string[];
  caption: string;
  links: ProjectLink[];
}

const EPOST_ALTS = {
  inbox: "ePost app inbox showing insurance and tax letters as coloured cards",
  bus: "Swiss Post app screenshot following a PostBus vehicle live on a map, with its next stops",
  letter: "Swiss Post app screenshot creating a letter code, choosing A or B Mail and the letter size",
};

export const EPOST_IMAGES = {
  inbox: { src: "/images/work/epost/epost-1.webp", width: 460, height: 997, alt: EPOST_ALTS.inbox },
  bus: { src: "/images/work/epost/epost-2.webp", width: 460, height: 997, alt: EPOST_ALTS.bus },
  letter: { src: "/images/work/epost/epost-3.webp", width: 460, height: 997, alt: EPOST_ALTS.letter },
};

export const WINDSCRIBE_IMAGE = {
  src: "/images/work/windscribe/windscribe-1.webp",
  width: 460,
  height: 995,
  alt: "Windscribe VPN App Store screenshot about unlocking streaming in 69+ countries",
};

export const SOS_IMAGES = {
  dashboard: {
    src: "/images/work/sos/macos-01-dashboard.webp",
    width: 1600,
    height: 1013,
    alt: "SOS Mac dashboard in dark mode: storage, live system summary and module cards",
  },
  junk: {
    src: "/images/work/sos/macos-03c-junk-cleaner-results.webp",
    width: 1600,
    height: 1013,
    alt: "SOS Mac Junk and Cache results: 20.1 GB found, each item listed for review",
  },
};

export const projects: Project[] = [
  {
    id: "epost",
    title: "ePost Design System",
    span: 8,
    stageBg: "var(--stage-epost)",
    stage: [
      { kind: "shot", ...EPOST_IMAGES.bus, style: { left: "8%" } },
      { kind: "shot", ...EPOST_IMAGES.inbox, style: { left: "36%", top: "6%", height: "90%", zIndex: 2 } },
      { kind: "shot", ...EPOST_IMAGES.letter, style: { left: "66%" } },
    ],
    badges: [{ label: "Live · Swiss Post app", tone: "live" }],
    description: "UIKit + SwiftUI design-system library for the ePost iOS app, adopted by 3+ teams.",
    stat: { value: "~40%", label: "reduction in UI development time" },
    chips: ["SwiftUI", "UIKit", "Design Systems"],
    caption: "Swiss Post app, App Store screenshots: PostBus vehicles followed live, the ePost inbox, sending a letter.",
    links: [
      { label: "Read the case study →", href: "/work/epost-design-system", caseStudy: true },
      { label: "App Store", href: "https://apps.apple.com/us/app/swiss-post/id378676700" },
    ],
  },
  {
    id: "windscribe",
    title: "Windscribe VPN",
    span: 4,
    stageBg: "var(--stage-windscribe)",
    stage: [{ kind: "shot", ...WINDSCRIBE_IMAGE, style: { left: "50%", transform: "translateX(-50%)" } }],
    badges: [{ label: "Live · App Store", tone: "live" }],
    description:
      "Led a team of 2–3 on the production VPN app: OAuth 2.0 with PKCE, AES credential encryption via Keychain, and zero-knowledge VPN tunnel key management.",
    chips: ["Swift", "OAuth 2.0", "PKCE", "Keychain", "Network Extension"],
    caption: "Windscribe VPN, App Store screenshot. I led a team of 2–3 on this app.",
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/vpn-windscribe-fast-secure/id1129435228" }],
  },
  {
    id: "stress-ai-coach",
    title: "Stress AI Coach",
    span: 6,
    stageBg: "var(--stage-stress)",
    stage: [
      {
        kind: "shot",
        src: "/images/work/stress/appstore-iphone-01-stress-score.webp",
        width: 720,
        height: 1564,
        alt: "Stress AI Coach App Store screenshot: stress score 32 of 100, Mild, with Ripple the otter coach",
        style: { left: "7%" },
      },
      {
        kind: "shot",
        src: "/images/work/stress/appstore-iphone-04-trends.webp",
        width: 720,
        height: 1564,
        alt: "Stress AI Coach App Store screenshot: weekly Trends, 13% calmer than the prior 7 days",
        style: { left: "37%", top: "6%", height: "88%", zIndex: 2 },
      },
      {
        kind: "watch",
        src: "/images/work/stress/appstore-watch-01-home.webp",
        width: 422,
        height: 514,
        alt: "Stress AI Coach on Apple Watch: stress 32, Mild, out of 100",
        style: { left: "69%", top: "34%" },
      },
    ],
    badges: [{ label: "Live · v1.1.0", tone: "live" }],
    description:
      "An HRV stress score for iPhone and Apple Watch, with an AI otter coach that helps you reset. HealthKit is read-only, and the coach streams over SSE from my own backend.",
    chips: ["SwiftUI", "watchOS", "HealthKit", "WidgetKit", "StoreKit 2", "SSE"],
    caption: "Stress AI Coach, App Store screenshots for iPhone and Apple Watch. Solo developer.",
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6778478266" },
      { label: "GitHub", href: "https://github.com/phuongddx/stress-coach-ios" },
    ],
  },
  {
    id: "coachcal",
    title: "CoachCal",
    span: 6,
    stageBg: "var(--stage-coachcal)",
    stage: [
      {
        kind: "shot",
        src: "/images/work/coachcal/sim-iphone-03-today-dark.webp",
        width: 720,
        height: 1565,
        alt: "CoachCal Today screen in dark mode: 663 kcal remaining of a 2,150 kcal goal",
        style: { left: "7%" },
      },
      {
        kind: "shot",
        src: "/images/work/coachcal/sim-iphone-02-today-meals-light.webp",
        width: 720,
        height: 1565,
        alt: "CoachCal Today screen: calorie ring, protein, carbs, fat and fiber, water",
        style: { left: "37%", top: "6%", height: "88%", zIndex: 2 },
      },
      {
        kind: "shot",
        src: "/images/work/coachcal/sim-iphone-24-progress-light.webp",
        width: 720,
        height: 1565,
        alt: "CoachCal Progress screen: weight trend and weekly energy",
        style: { left: "67%" },
      },
    ],
    badges: [{ label: "In development", tone: "dev" }],
    description:
      "The honest AI calorie coach: photograph a meal, get an editable calorie and macro estimate in seconds. The model only names foods and grams; calories come from nutrition databases, never from the AI.",
    chips: ["React Native", "Expo", "SwiftUI (first build)", "WidgetKit", "Node + Hono", "PostgreSQL"],
    caption: "CoachCal, Simulator captures of the React Native build. Not on the App Store yet. Solo developer.",
    links: [{ label: "GitHub", href: "https://github.com/phuongddx/cal-ai-coach-app" }],
  },
  {
    id: "sos-mac",
    title: "SOS Mac",
    span: 8,
    stageBg: "var(--stage-sos)",
    stage: [
      { kind: "mac", ...SOS_IMAGES.dashboard, style: { left: "4%", top: "9%", width: "64%", zIndex: 2 } },
      { kind: "mac", ...SOS_IMAGES.junk, style: { left: "44%", top: "30%", width: "54%" } },
    ],
    badges: [{ label: "In development", tone: "dev" }],
    description:
      "A system cleaner for macOS 14+. Everything it finds is shown to you first, and every deletion goes to the Trash, so it can be undone.",
    stat: { value: "132", label: "Swift Testing tests on a UI-free engine, CleanCore" },
    chips: ["Swift 6", "SwiftUI", "CleanCore", "XPC daemon", "YARA"],
    caption: "SOS Mac, real captures from a development build (dark mode). Not on the Mac App Store yet.",
    links: [
      { label: "Read the case study →", href: "/work/sos-mac", caseStudy: true },
      { label: "GitHub", href: "https://github.com/phuongddx/sos-mac" },
    ],
  },
  {
    id: "zillearn",
    title: "tvOS Learning Platform",
    span: 4,
    stageBg: "var(--stage-zillearn)",
    stage: [
      {
        kind: "web",
        src: "/images/work/zillearn/zillearn-1.jpg",
        width: 1600,
        height: 740,
        alt: "ZILLEARN website showing its classroom feed and a phone to-do list",
      },
    ],
    badges: [{ label: "Live · App Store", tone: "live" }],
    description:
      "tvOS course and video-playback experience built with AVFoundation for ZILLEARN, an AI-powered learning platform for schools and enterprises.",
    chips: ["tvOS", "AVFoundation", "Coordinator + MVVM"],
    caption: "ZILLEARN's website. I built its tvOS course and video-playback experience.",
    links: [{ label: "App Store", href: "https://apps.apple.com/us/app/zillearn-bite-sized-learning/id1493909762" }],
  },
];

export const projectsIntro =
  "Four apps on the App Store and two in development: a design system used across teams, a VPN, a watchOS coach, an AI calorie coach, a Mac cleaner and a tvOS platform.";
