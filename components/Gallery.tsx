"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon, GridViewIcon, ListViewIcon, Search01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger } from "./ui/select";

export type GalleryItem = {
  href: string;
  title: string;
  image: string;
  darkImage?: string;
  summary: string;
  categories: string[];
  keywords: string;
  date?: string;
  readTime?: string;
};

const views = [
  { name: "Cards", icon: GridViewIcon },
  { name: "List", icon: ListViewIcon },
] as const;

export default function Gallery({ items, kind, preview = false, initialQuery = "", initialCategory }: {
  items: GalleryItem[];
  kind: "projects" | "writing";
  preview?: boolean;
  initialQuery?: string;
  initialCategory?: string;
}) {
  const writing = kind === "writing";
  const categories = ["All", ...new Set(items.flatMap(item => item.categories))];
  const sorts = writing ? ["Newest first", "Oldest first", "A–Z", "Z–A"] : ["Featured first", "A–Z", "Z–A"];
  const [category, setCategory] = useState(() =>
    categories.find(name => name.toLowerCase() === initialCategory?.toLowerCase()) ?? "All"
  );
  const [query, setQuery] = useState(initialQuery);
  const [searchOpen, setSearchOpen] = useState(Boolean(initialQuery.trim()));
  const searchButton = useRef<HTMLButtonElement>(null);
  const searchLabel = writing ? "Search writing" : "Search projects";
  const [sort, setSort] = useState(sorts[0]);
  const [view, setView] = useState("Cards");
  const list = view === "List";
  const framed = !writing && view === "Cards";
  const sizes = list
    ? "(min-width: 640px) 144px, 80px"
    : "(min-width: 768px) 254px, (min-width: 480px) 46vw, 94vw";
  const Heading = preview ? "h3" : "h2";

  function updateFilters(nextQuery: string, nextCategory: string) {
    setQuery(nextQuery);
    setCategory(nextCategory);
    if (preview) return;
    const url = new URL(window.location.href);
    if (nextQuery.trim()) url.searchParams.set("q", nextQuery);
    else url.searchParams.delete("q");
    const key = writing ? "topic" : "category";
    if (nextCategory === "All") url.searchParams.delete(key);
    else url.searchParams.set(key, nextCategory.toLowerCase());
    window.history.replaceState(null, "", url);
  }

  function closeSearch() {
    if (query) updateFilters("", category);
    setSearchOpen(false);
    searchButton.current?.focus();
  }

  function reset() {
    updateFilters("", "All");
    setSort(sorts[0]);
  }

  const term = query.trim().toLowerCase();
  const results = items.filter(item =>
    (category === "All" || item.categories.includes(category)) &&
    [item.title, item.summary, item.keywords, ...item.categories].join(" ").toLowerCase().includes(term)
  );
  if (sort === "A–Z" || sort === "Z–A") {
    results.sort((a, b) => a.title.localeCompare(b.title, "en") * (sort === "A–Z" ? 1 : -1));
  } else if (sort === "Oldest first") {
    results.reverse();
  }

  const layoutSwitch = (
    <TabsList aria-label={kind + " layout"}>
      {views.map(({ name, icon }) => (
        <TabsTrigger key={name} value={name} aria-label={name} title={name} className="w-8 px-0 pointer-coarse:w-10">
          <HugeiconsIcon icon={icon} size={15} aria-hidden="true" />
        </TabsTrigger>
      ))}
    </TabsList>
  );

  return (
    <Tabs value={view} onValueChange={setView} className="gap-0">
      {preview ? (
        <div className="section-heading">
          <h2>{writing ? "Things I’ve Written" : "Things I’ve Built"}</h2>
          {layoutSwitch}
        </div>
      ) : (
        <>
          <div className="mb-4 flex flex-col gap-x-4 gap-y-2 md:flex-row md:items-center md:justify-between">
            <div role="group" aria-label={kind + " categories"} className="flex min-w-0 gap-0.5 overflow-x-auto [scrollbar-width:thin]">
              {categories.map(name => (
                <Button variant="ghost" size="sm" key={name} type="button" aria-pressed={category === name} onClick={() => updateFilters(query, name)}
                  className="px-2 text-muted-foreground shadow-none focus-visible:ring-inset">
                  {name}
                </Button>
              ))}
            </div>
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 md:justify-start">
              <div className="flex items-center gap-0.5">
                <Button ref={searchButton} type="button" variant="plain" size="sm"
                  aria-expanded={searchOpen} aria-controls={kind + "-search"}
                  onClick={() => searchOpen ? closeSearch() : setSearchOpen(true)}
                  className="rounded-none shadow-none focus-visible:ring-0 focus-visible:underline focus-visible:outline-none!">
                  Filter
                </Button>
                <Select value={sort} onValueChange={setSort}>
                  <SelectTrigger size="sm" aria-label={`Sort by ${sort}`}
                    className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "bg-transparent py-0 shadow-none")}>
                    Sort
                  </SelectTrigger>
                  <SelectContent position="popper" align="start">
                    {sorts.map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              {layoutSwitch}
            </div>
          </div>
          <div id={kind + "-search"} hidden={!searchOpen}>
            {searchOpen && (
              <div className="mb-5 flex w-full items-center gap-3 border-b border-foreground/25 text-muted-foreground transition-colors focus-within:border-foreground focus-within:text-foreground">
                <HugeiconsIcon icon={Search01Icon} size={18} aria-hidden="true" className="shrink-0" />
                <Input type="search" autoFocus value={query} aria-label={searchLabel}
                  placeholder={searchLabel + "…"}
                  onChange={event => updateFilters(event.target.value, category)}
                  onKeyDown={event => {
                    if (event.key === "Escape" && !event.nativeEvent.isComposing) {
                      event.preventDefault();
                      closeSearch();
                    }
                  }}
                  className="h-11 flex-1 appearance-none rounded-none border-0 bg-transparent px-0 text-foreground shadow-none! outline-none! focus-visible:bg-transparent focus-visible:ring-0 [&::-webkit-search-cancel-button]:appearance-none" />
                <Button type="button" variant="plain" size="icon-lg" aria-label="Close search"
                  className="rounded-none shadow-none focus-visible:ring-0 focus-visible:text-primary focus-visible:outline-none!" onClick={closeSearch}>
                  <HugeiconsIcon icon={Cancel01Icon} aria-hidden="true" className="size-[18px]" />
                </Button>
              </div>
            )}
          </div>
          {sort !== sorts[0] && (
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              {sort}
              <Button type="button" variant="link" size="xs" className="cursor-pointer text-foreground" onClick={() => setSort(sorts[0])}>Reset sort</Button>
            </div>
          )}
        </>
      )}
      <p className="sr-only" role="status">{results.length} results</p>
      {!preview && !results.length && (
        <div className="py-12 text-center text-sm text-muted-foreground">
          No matches. <Button type="button" variant="link" onClick={reset} className="ink-link cursor-pointer">Clear filters</Button>
        </div>
      )}
      <TabsContent value={view} className={cn("grid gap-x-5", list ? "gap-y-5" :
        "gap-y-9 min-[480px]:grid-cols-2 md:grid-cols-3")}>
        {results.map(item => (
          <Link key={item.href} href={item.href}
            className={cn("group min-w-0 rounded-lg", list && "flex items-center gap-4 sm:gap-6")}>
            <div className={cn("relative overflow-hidden rounded-lg bg-muted",
              list ? "size-20 shrink-0 sm:h-24 sm:w-36" : "aspect-square")}>
              {framed && (
                <>
                  <Image src={item.image} alt="" fill sizes={sizes}
                    className="scale-125 object-cover opacity-60 blur-xl" />
                  <svg aria-hidden="true" viewBox="0 0 240 240" className="absolute inset-0 h-full w-full text-foreground/20">
                    {Array.from({ length: 9 }, (_, i) => (
                      <ellipse key={i} cx="120" cy="120" rx={120 + i * 8} ry={69 + i * 6}
                        transform={`rotate(${i * 4 - 16} 120 120)`} fill="none" stroke="currentColor" strokeWidth=".6" />
                    ))}
                  </svg>
                  <span className="signature absolute bottom-3 left-4 text-lg leading-none font-normal text-foreground/65">
                    {item.categories[0]}
                  </span>
                </>
              )}
              <div className={cn("absolute motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04]",
                framed ? "inset-[6%] drop-shadow-xl" : "inset-0")}>
                <Image src={item.image} alt="" fill sizes={sizes}
                  className={cn(writing ? "object-cover" : "object-contain", item.darkImage && "dark:hidden")} />
                {item.darkImage && (
                  <Image src={item.darkImage} alt="" fill sizes={sizes}
                    className="hidden object-contain dark:block" />
                )}
              </div>
            </div>
            <div className={cn("min-w-0", !list && "mt-3")}>
              <Heading className="text-base leading-snug font-medium tracking-tight group-hover:underline group-hover:underline-offset-4">{item.title}</Heading>
              {list && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>}
              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-muted-foreground">
                {!framed && <span className="font-medium text-foreground">{item.categories[0]}</span>}
                {item.date ? (
                  <time dateTime={item.date}>{new Date(item.date).toLocaleDateString("en-US", {
                    month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
                  })}</time>
                ) : !list && <span>{item.summary}</span>}
                {item.readTime && <span>{item.readTime}</span>}
              </div>
            </div>
          </Link>
        ))}
      </TabsContent>
      {preview && (
        <div className="mt-7 flex justify-center">
          <Button asChild variant="ghost" size="sm" className="rounded-full bg-muted/50 px-4 text-muted-foreground">
            <Link href={writing ? "/blog" : "/projects"}>
              {writing ? "All Writing" : "All Projects"}
            </Link>
          </Button>
        </div>
      )}
    </Tabs>
  );
}
