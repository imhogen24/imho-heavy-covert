"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

import { AcademyLink } from "../../academy-link";
import { HERO_CTA_ID } from "../../content";

/** Sticky top bar CTA (sheet dev note), pinned under the site navbar. */
export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(HERO_CTA_ID);

    if (!target) return;

    const observer = new IntersectionObserver(([entry]) => {
      // Show only after scrolling past the hero buttons, not before them.
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });

    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        "fixed inset-x-0 top-18 z-40 px-[10px] md:px-[11px] transition duration-300 ease-out motion-reduce:transition-none",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-[68rem] items-center justify-between gap-4 rounded-b-lg border border-t-0 muted-border bg-background/95 px-4 py-2 backdrop-blur">
        <p className="min-w-0 truncate text-sm">
          <span className="font-semibold text-[#EF7D00]">Start Free</span>{" "}
          <span className="text-muted-foreground">(AC0-P6 = GHS 0)</span>
        </p>
        <Button
          asChild
          variant="primary"
          size="standard"
          className="w-fit shrink-0 h-9 md:h-10"
        >
          <AcademyLink location="sticky-bar">
            Launch Academy Studio
            <ArrowRightIcon size={16} weight="light" />
          </AcademyLink>
        </Button>
      </div>
    </div>
  );
}
