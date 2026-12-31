"use client";

import { useState } from "react";
import { Award02Icon, ZoomInAreaIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import CertificateLightbox from "./CertificateLightbox";
import { Button } from "./ui/button";

export default function AchievementsSection() {
  const [open, setOpen] = useState(false);
  return (
    <section id="achievements">
      <div className="section-heading"><h2>Recognition</h2></div>
      <article className="flex items-start gap-4 sm:gap-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-amber-50 text-amber-800 dark:bg-amber-200/10 dark:text-amber-200">
          <HugeiconsIcon icon={Award02Icon} size={24} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-lg font-semibold tracking-tight">First place · THRIVE Hackathon</h3>
            <span className="text-xs tabular-nums text-muted-foreground">May 14–15, 2026</span>
          </div>
          <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted-foreground">
            As a developer on <strong className="font-medium text-foreground">TwoStack</strong>, I helped build
            the winning sales management system. We focused on writing maintainable code and designing
            the system to handle a growing volume of sales.
          </p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Organized by Qelem Meda Technologies and Wollo University.
          </p>
          <Button
            type="button"
            variant="plain"
            size="sm"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            className="mt-2 px-0 text-foreground shadow-none underline-offset-4 hover:underline"
          >
            <HugeiconsIcon icon={ZoomInAreaIcon} size={16} aria-hidden="true" />
            View certificate
          </Button>
        </div>
      </article>
      <CertificateLightbox open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
