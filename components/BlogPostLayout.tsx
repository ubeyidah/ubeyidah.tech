import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import ReadingProgress from "./ReadingProgress";

type BlogPostLayoutProps = {
  title: string;
  excerpt?: string;
  image?: string;
  date?: string;
  author?: string;
  readTime?: string;
  tags?: string[];
  mediumUrl?: string;
  slug?: string;
  canonicalUrl?: string;
  children: ReactNode;
};

export default function BlogPostLayout({
  title,
  excerpt,
  image,
  date,
  author,
  readTime,
  tags,
  mediumUrl,
  slug,
  canonicalUrl,
  children,
}: BlogPostLayoutProps) {
  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  const resolvedCanonicalUrl =
    canonicalUrl ?? (slug ? `https://ubeyidah.tech/blog/${slug}` : undefined);

  const structuredData: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: excerpt,
    image: image ? [image] : undefined,
    datePublished: date,
    dateModified: date,
    author: {
      "@type": "Person",
      name: author ?? "Ubeyidah",
      url: "https://ubeyidah.tech",
    },
    publisher: {
      "@type": "Person",
      name: "Ubeyidah",
      url: "https://ubeyidah.tech",
      image: "https://ubeyidah.tech/profile.jpg",
    },
    inLanguage: "en",
    keywords: tags?.length ? tags.join(", ") : undefined,
    mainEntityOfPage: resolvedCanonicalUrl,
  };

  return (
    <main id="main" className="gutter py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-3 py-3">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors"
          >
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              size={18}
              className="text-muted-foreground transition-transform group-hover:-translate-x-0.5"
            />
            Back to all posts
          </Link>
        </div>

        <div className="py-8">
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tighter md:text-5xl">
              {title}
            </h1>
            {excerpt && (
              <p className="text-muted-foreground text-base leading-relaxed">
                {excerpt}
              </p>
            )}
          </div>
        </div>

        {image && (
          <div>
            <Image
              src={image}
              alt={title}
              width={1200}
              height={630}
              className="h-auto w-full rounded-xl"
              priority
            />
          </div>
        )}


        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm text-muted-foreground">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://github.com/ubeyidah"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/90 transition-colors hover:text-foreground"
              >
                {author ?? "Ubeyidah"}
              </a>
              <span className="opacity-60">•</span>
              {formattedDate && date ? (
                <time dateTime={date}>{formattedDate}</time>
              ) : (
                <span>—</span>
              )}
              <span className="opacity-60">•</span>
              <span>{readTime ?? "1 min read"}</span>
            </div>

            {tags?.length ? (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-muted/40 px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="px-4 py-10">
          <article className="space-y-6 blog-content text-lg leading-8">
            {children}
          </article>
        </div>

        <div>
          <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">Enjoyed this read?</p>
              <p className="text-sm text-muted-foreground">
                Clap or leave a response on Medium.
              </p>
            </div>

            {mediumUrl && (
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={mediumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-border/60 px-4 py-2 text-sm font-medium text-foreground/90 transition-colors hover:border-primary/60 hover:text-foreground"
                >
                  Clap on Medium
                </a>
                <a
                  href={`${mediumUrl}?responses=1`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-border/60 px-4 py-2 text-sm font-medium text-foreground/90 transition-colors hover:border-primary/60 hover:text-foreground"
                >
                  Write a response
                </a>
              </div>
            )}
          </div>
        </div>

      </div>
      <ReadingProgress />
    </main>
  );
}
