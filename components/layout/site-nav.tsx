"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { ThemeTextButton, ThemeToggle } from "@/components/theme/theme-toggle";
import { CloseIcon, DownloadIcon, MenuIcon } from "@/components/ui/icons";
import { CASE_LINKS, CONTACT_LINK, CV_HREF, HOME_LINKS, type NavLink } from "@/components/layout/nav-links";

function Links({ links }: { links: NavLink[] }) {
  return (
    <>
      {links.map((l) => (
        <a key={`${l.href}-${l.only ?? "all"}`} href={l.href} data-only={l.only}>
          {l.label}
        </a>
      ))}
    </>
  );
}

function CvButtons() {
  return (
    <>
      <a className="btn btn--primary btn--sm nav__cv-long" href={CV_HREF} download="DoanPhuong.pdf">
        <DownloadIcon />
        Download CV
      </a>
      <a
        className="btn btn--primary btn--sm nav__cv-short"
        href={CV_HREF}
        download="DoanPhuong.pdf"
        aria-label="Download CV (PDF)"
      >
        <DownloadIcon />
        CV
      </a>
    </>
  );
}

/** Home page nav: section links per reading, iOS / AI switch, theme, CV and the mobile menu. */
export function HomeNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Doan Duy Phuong, back to top">
            <span className="mark" aria-hidden="true">
              DP
            </span>
            <span className="brand__name">Doan Duy Phuong</span>
          </a>
          <nav className="nav__links" aria-label="Sections">
            <Links links={HOME_LINKS} />
          </nav>
          <div className="nav__right">
            <ModeToggle />
            <ThemeToggle />
            <CvButtons />
            <button
              className="icon-btn nav__menu"
              type="button"
              aria-expanded={open}
              aria-controls="sheet"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <div
        className="sheet"
        id="sheet"
        data-open={open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <nav aria-label="Menu">
          <Links links={[...HOME_LINKS, CONTACT_LINK]} />
        </nav>
        <div>
          <p className="label" id="sheet-readas" style={{ marginBottom: 10 }}>
            Read as
          </p>
          <ModeToggle variant="hero" labelledBy="sheet-readas" />
        </div>
        <ThemeTextButton />
      </div>
    </>
  );
}

/** Case-study nav: back to the home sections, theme and CV. */
export function CaseNav() {
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Doan Duy Phuong, home">
          <span className="mark" aria-hidden="true">
            DP
          </span>
          <span className="brand__name">Doan Duy Phuong</span>
        </Link>
        <nav className="nav__links" aria-label="Sections">
          <Links links={CASE_LINKS} />
        </nav>
        <div className="nav__right">
          <ThemeToggle />
          <CvButtons />
        </div>
      </div>
    </header>
  );
}
