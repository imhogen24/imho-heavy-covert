"use client";

import { track } from "@vercel/analytics";
import type { ComponentPropsWithoutRef } from "react";

import { ACADEMY_CTA_EVENT, ACADEMY_URL } from "./content";

type AcademyLinkProps = ComponentPropsWithoutRef<"a"> & {
  /** Where on the page the click came from, sent with the analytics event. */
  location: string;
};

/**
 * Outbound link to the Academy app. Each click records the sheet's
 * `academy_pitch_cta_click` event; Vercel Analytics only loads after the
 * visitor accepts measurement, so nothing is sent before consent.
 */
export function AcademyLink({
  href = ACADEMY_URL,
  location,
  onClick,
  ...props
}: AcademyLinkProps) {
  return (
    <a
      href={href}
      onClick={(event) => {
        track(ACADEMY_CTA_EVENT, { location, href });
        onClick?.(event);
      }}
      {...props}
    />
  );
}
