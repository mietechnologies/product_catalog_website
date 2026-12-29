"use client";

import { inquiryMailto, useContactInfo } from "@/lib/contact";

/** Opens the visitor's email app with an order inquiry already drafted. */
export default function ContactUsButton() {
  const { email } = useContactInfo();
  if (!email) return null;

  return (
    <a
      href={inquiryMailto(email)}
      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-solid px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-solid-hover active:bg-solid-active"
    >
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
        />
      </svg>
      Contact Us
    </a>
  );
}
