import Image from "next/image";
import { CONTACT } from "@/components/data/contact-data";
import { CONTACT_LINK, HOME_LINKS } from "@/components/layout/nav-links";

const LEGAL =
  '© 2026 Doan Duy Phuong. Photograph: "Ho Chi Minh City - Saigon1324" by lumoplank, CC0, via Wikimedia Commons. App screenshots are from the App Store, development builds of SOS Mac and CoachCal, and the ZILLEARN website.';

// Home page footer: Saigon at night, the name large, links for the current reading.
export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__photo">
        <Image
          src="/images/site/saigon-night.jpg"
          alt="Ho Chi Minh City at night, seen across the Saigon River"
          fill
          sizes="100vw"
        />
        <div className="footer__inner">
          <div className="wrap">
            <p className="footer__name">Doan Duy Phuong</p>
            <div className="footer__cols">
              <ul>
                {HOME_LINKS.map((l) => (
                  <li key={`${l.href}-${l.only}`} data-only={l.only}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
                <li>
                  <a href={CONTACT_LINK.href}>{CONTACT_LINK.label}</a>
                </li>
              </ul>
              <ul>
                <li>
                  <a href={CONTACT.mailto}>{CONTACT.email}</a>
                </li>
                <li>
                  <a href={CONTACT.linkedin.href} target="_blank" rel="noopener noreferrer">
                    LinkedIn<span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
                <li>
                  <a href={CONTACT.github.href} target="_blank" rel="noopener noreferrer">
                    GitHub<span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
                <li>
                  <span className="footer__place">{CONTACT.city}</span>
                </li>
              </ul>
            </div>
            <p className="footer__legal">{LEGAL}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
