"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

import { AcademyLink } from "./academy-link";
import { HERO_CTA_ID } from "./content";

/** The bar under the site's menu, once the hero's button has scrolled away. */
export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(HERO_CTA_ID);

    if (!target) return;

    const observer = new IntersectionObserver(([entry]) => {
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
        "fixed inset-x-0 top-18 z-40 border-b bg-background/95 backdrop-blur transition duration-300 ease-out motion-reduce:transition-none muted-border",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-[68rem] items-center justify-between gap-4 px-6 py-2 md:px-10">
        <p className="min-w-0 truncate text-sm font-medium max-[30rem]:hidden">
          IMHOGEN Academy{" "}
          <span className="hidden font-normal text-muted-foreground sm:inline">
            is free to start
          </span>
        </p>
        <Button
          asChild
          variant="primary"
          size="standard"
          className="ml-auto h-9 shrink-0 px-5 md:h-9"
        >
          <AcademyLink location="sticky-bar">Launch Academy Studio</AcademyLink>
        </Button>
      </div>
    </div>
  );
}
