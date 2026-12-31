"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { siteLinks } from "@/lib/navigation";
import ContactSection from "./ContactSection";
import { ThemeToggle } from "./theme-toggle";

export default function Footer() {
  const path = usePathname();

  return (
    <footer className="gutter pb-[var(--dock-clearance)]">
      {path === "/" && <ContactSection />}
      <div className="grid items-center justify-items-center gap-y-3 pt-6 text-muted-foreground sm:grid-cols-[1fr_auto_1fr]">
        <small className="text-xs sm:justify-self-start">© {new Date().getFullYear()} Ubeyidah</small>
        <nav aria-label="Footer" className="flex items-center gap-5 text-sm">
          {siteLinks.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
              className="py-2 transition-colors hover:text-foreground aria-current:text-foreground">
              {label}
            </Link>
          ))}
        </nav>
        <div className="sm:justify-self-end"><ThemeToggle /></div>
      </div>
    </footer>
  );
}
