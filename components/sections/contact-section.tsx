"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CONTACT, contactCopy } from "@/components/data/contact-data";

function formatLocalTime() {
  return new Intl.DateTimeFormat("en-GB", { timeZone: CONTACT.timeZone, hour: "2-digit", minute: "2-digit" }).format(
    new Date(),
  );
}

export function ContactSection() {
  // Rendered after mount only, so server and client markup agree.
  const [time, setTime] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setTime(formatLocalTime());
    const id = window.setInterval(() => setTime(formatLocalTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.location.href = `${CONTACT.mailto}?subject=${encodeURIComponent(contactCopy.subject)}&body=${encodeURIComponent(message)}`;
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <div className="contact__panel">
          <div>
            <h2 id="contact-h">{contactCopy.heading}</h2>
            <p className="contact__intro">{contactCopy.intro}</p>
            <ul className="contact__list">
              <li>
                <span className="label">Email</span>
                <a href={CONTACT.mailto}>{CONTACT.email}</a>
              </li>
              <li>
                <span className="label">LinkedIn</span>
                <a href={CONTACT.linkedin.href} target="_blank" rel="noopener noreferrer">
                  {CONTACT.linkedin.label}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
              <li>
                <span className="label">GitHub</span>
                <a href={CONTACT.github.href} target="_blank" rel="noopener noreferrer">
                  {CONTACT.github.label}
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
              <li>
                <span className="label">Based in</span>
                <span>
                  {CONTACT.city}
                  {time && (
                    <>
                      , <time>{time}</time> local time
                    </>
                  )}
                </span>
              </li>
            </ul>
          </div>
          <form className="form" onSubmit={onSubmit}>
            <label htmlFor="msg">{contactCopy.fieldLabel}</label>
            <textarea
              id="msg"
              name="msg"
              placeholder={contactCopy.placeholder}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <div className="form__row">
              <button className="btn btn--primary" type="submit">
                {contactCopy.submitLabel}
              </button>
              <span className="form__note">{contactCopy.note}</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
