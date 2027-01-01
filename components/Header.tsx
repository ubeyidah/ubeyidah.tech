"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Folder01Icon, Home03Icon, QuillWrite01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { siteLinks } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const icons = { "/": Home03Icon, "/projects": Folder01Icon, "/blog": QuillWrite01Icon };

export default function Header() {
  const path = usePathname();
  const active = siteLinks.findIndex(([href]) => path === href || path.startsWith(href + "/"));

  return (
    <header className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-40 w-max -translate-x-1/2">
      <nav aria-label="Main" className="relative flex rounded-full bg-muted/95 p-1 shadow-lg shadow-black/10 ring-1 ring-foreground/10 backdrop-blur-md">
        {active >= 0 && (
          <span aria-hidden="true"
            className="pointer-events-none absolute top-1 left-1 h-11 w-28 rounded-full bg-background motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-[cubic-bezier(.22,1,.36,1)]"
            style={{ transform: `translateX(${active * 3}rem)` }} />
        )}
        {siteLinks.map(([href, label], index) => (
          <Link key={href} href={href} aria-label={label} aria-current={index === active ? "page" : undefined}
            className={cn(
              "group relative flex h-11 shrink-0 items-center justify-center rounded-full text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring motion-safe:transition-[width,color] motion-safe:duration-400 motion-safe:ease-[cubic-bezier(.22,1,.36,1)]",
              index === active ? "w-28 text-foreground" : "w-12 text-muted-foreground hover:text-foreground"
            )}>
            <HugeiconsIcon icon={icons[href]} size={17} aria-hidden="true"
              className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:-rotate-6" />
            <span className={cn(
              "overflow-hidden whitespace-nowrap motion-safe:transition-[max-width,opacity,margin] motion-safe:duration-300 motion-safe:ease-out",
              index === active ? "ml-2 max-w-20 opacity-100" : "ml-0 max-w-0 opacity-0"
            )}>{label}</span>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 rounded-md bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background opacity-0 shadow-md motion-safe:transition-[opacity,transform] motion-safe:duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">{label}</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}
