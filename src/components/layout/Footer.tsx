"use client";

import { contactLinkLabel, phoneDisplay, phoneHref, useContactInfo } from "@/lib/contact";

const linkStyles = "text-neutral-dark hover:text-primary hover:underline transition-colors";

export default function Footer() {
  const { email, phone, links } = useContactInfo();

  return (
    <footer className="border-t border-neutral/15 bg-surface py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-3 text-center">
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
          {email && (
            <li>
              <a href={`mailto:${email}`} className={linkStyles}>
                {email}
              </a>
            </li>
          )}
          {phone && (
            <li>
              <a href={phoneHref(phone)} className={linkStyles}>
                {phoneDisplay(phone)}
              </a>
            </li>
          )}
          {links.map((link) => (
            <li key={link.id}>
              <a href={link.url} target="_blank" rel="noopener noreferrer" className={linkStyles}>
                {contactLinkLabel(link)}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs text-neutral">MieTechnologies &mdash; Making It Easier</p>
      </div>
    </footer>
  );
}
