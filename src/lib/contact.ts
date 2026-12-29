/**
 * Contact details shown in the catalog. They come from the main MieTech site's
 * admin-managed contact info, so they are edited in one place (the main site's
 * admin panel).
 */

import { useEffect, useState } from "react";
import { BASE_URL, endpoints } from "./api/endpoints";

export interface ContactLink {
  id: number;
  displayText: string | null;
  url: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ContactInfo {
  email: string | null;
  phone: string | null;
  links: ContactLink[];
}

/** Used until the backend answers, and if it can't, so customers can always write in. */
const FALLBACK: ContactInfo = {
  email: "contact@mietechnologies.com",
  phone: null,
  links: [],
};

let request: Promise<ContactInfo> | null = null;

function loadContactInfo(): Promise<ContactInfo> {
  if (!BASE_URL) return Promise.resolve(FALLBACK);

  request ??= fetch(endpoints.contactInfo())
    .then(async (res) => {
      if (!res.ok) throw new Error(`Contact info request failed: ${res.status}`);
      const data: Partial<ContactInfo> = await res.json();
      return {
        email: data.email || FALLBACK.email,
        phone: data.phone || null,
        links: (data.links ?? [])
          .filter((link) => link.isActive && /^https?:\/\//i.test(link.url))
          .sort((a, b) => a.sortOrder - b.sortOrder),
      };
    })
    .catch(() => {
      request = null; // try again next time
      return FALLBACK;
    });

  return request;
}

export function useContactInfo(): ContactInfo {
  const [info, setInfo] = useState<ContactInfo>(FALLBACK);

  useEffect(() => {
    let cancelled = false;
    loadContactInfo().then((loaded) => {
      if (!cancelled) setInfo(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return info;
}

export function contactLinkLabel(link: ContactLink): string {
  return link.displayText?.trim() || new URL(link.url).hostname.replace(/^www\./, "");
}

/** The stored phone may or may not already start with "tel:". */
export function phoneDisplay(phone: string): string {
  return phone.replace(/^tel:/i, "").replace(/^(\(\d{3}\))(?=\d)/, "$1 ");
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/^tel:/i, "").replace(/[^\d+]/g, "")}`;
}

/** A mailto link with the subject and body already written. */
export function inquiryMailto(email: string): string {
  const subject = "Product inquiry from the MieTech catalog";
  const body = [
    "Hi MieTech,",
    "",
    "I'm interested in buying from your catalog.",
    "",
    "Product name or code:",
    "Size or variant (if any):",
    "Quantity:",
    "",
    "Thanks,",
  ].join("\r\n");

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
