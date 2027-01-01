"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const topOffset = 32;

export default function ReadingProgress() {
  const [headings, setHeadings] = useState<HTMLElement[]>([]);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;

    let frame = 0;
    let sections: HTMLElement[] = [];

    function update() {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      if (range <= 0) {
        setActive(null);
        return;
      }
      const atEnd = window.scrollY >= range - 1;
      let current = 0;
      for (const [index, heading] of sections.entries()) {
        if (heading.getBoundingClientRect().top > topOffset + 2) break;
        current = index;
      }
      setActive(atEnd ? sections.length - 1 : current);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const collect = () => {
      sections = Array.from(main.querySelectorAll<HTMLElement>("h1, article h2, article h3"));
      setHeadings(sections);
      schedule();
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(main);
    observer.observe(document.body);
    const content = new MutationObserver(collect);
    const article = main.querySelector("article");
    if (article) content.observe(article, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    collect();
    return () => {
      observer.disconnect();
      content.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (active === null || headings.length < 2) return null;

  const ticks = Math.max(2, Math.round(27 / headings.length));

  return (
    <nav aria-label="On this page"
      className="fixed top-1/2 right-0 z-10 flex max-h-[85dvh] -translate-y-1/2 flex-col lg:right-3">
      {headings.map((heading, index) => {
        const label = index === 0 ? "Overview" : heading.textContent;
        return (
          <button
            key={index}
            type="button"
            aria-current={active === index ? "location" : undefined}
            onClick={() => {
              const top = index === 0 ? 0 : window.scrollY + heading.getBoundingClientRect().top - topOffset;
              window.scrollTo({ top });
            }}
            className="group relative flex w-5 min-h-0 cursor-pointer flex-col items-center justify-evenly focus-visible:outline-offset-0 sm:w-8 lg:w-10"
            style={{ height: Math.max(26, ticks * 10) }}
          >
            <span className="pointer-events-none absolute right-full top-1/2 w-max max-w-[min(65vw,16rem)] -translate-y-1/2 rounded-lg bg-foreground px-3 py-2 text-left text-xs text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {label}
            </span>
            {Array.from({ length: ticks }, (_, tick) => (
              <span key={tick} aria-hidden="true" className={cn(
                "rounded-full transition-colors group-hover:bg-foreground group-focus-visible:bg-foreground",
                tick === 0 ? "h-0.5 w-3 sm:w-4" : "h-px w-2 sm:w-3",
                active === index && tick === 0 ? "bg-foreground" : "bg-foreground/40"
              )} />
            ))}
          </button>
        );
      })}
    </nav>
  );
}
