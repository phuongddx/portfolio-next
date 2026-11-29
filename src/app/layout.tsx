import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ModeProvider } from "@/components/context/mode-context";
import { MODE_SCRIPT } from "@/components/context/mode-script";
import { CONTACT } from "@/components/data/contact-data";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const siteUrl = "https://www.phuongddx.cc";
const title = "iOS Engineer | Doan Duy Phuong";
const description =
  "iOS Engineer with 6+ years shipping production apps, including 2 years as a team lead. Based in Ho Chi Minh City, open to remote.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "iOS Engineer",
    "Swift",
    "SwiftUI",
    "UIKit",
    "watchOS",
    "macOS",
    "Design Systems",
    "MCP",
    "AI Platform Engineer",
    "Ho Chi Minh City",
  ],
  authors: [{ name: "Doan Duy Phuong" }],
  creator: "Doan Duy Phuong",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    locale: "en_US",
    title: "Doan Duy Phuong, iOS Engineer",
    description,
    siteName: "Doan Duy Phuong — iOS Engineer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Doan Duy Phuong, iOS Engineer",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0e10" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Doan Duy Phuong",
  jobTitle: "iOS Engineer",
  url: siteUrl,
  email: CONTACT.email,
  sameAs: [CONTACT.linkedin.href, CONTACT.github.href],
  knowsAbout: [
    "iOS Development",
    "Swift",
    "SwiftUI",
    "UIKit",
    "Design Systems",
    "watchOS",
    "macOS",
    "Model Context Protocol",
    "AI Agents",
    "Python",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ho Chi Minh City",
    addressCountry: "VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-mode="ios"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        {/* Theme: saved choice ("portfolio-theme") > system setting, set before paint. */}
        <ThemeProvider
          attribute="data-theme"
          storageKey="portfolio-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ModeProvider>
            <a className="skip" href="#main">
              Skip to main content
            </a>
            {children}
          </ModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
