import type { ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Github01Icon, LockIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Arrow from "@/components/Arrow";
import ReadingProgress from "@/components/ReadingProgress";
import { TechIcons } from "@/components/icons/TechIcons";
import { Button } from "@/components/ui/button";
import { projectStories } from "@/lib/project-stories";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  const url = `/projects/${project.slug}`;
  const preview = {
    title: project.title,
    description: project.summary,
    images: [project.image, ...("darkImage" in project ? [project.darkImage] : [])],
  };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { ...preview, url },
    twitter: { ...preview, card: "summary_large_image" },
  };
}

function linkProjectMentions(text: string, currentSlug: string): ReactNode {
  const targets = projects
    .filter(project => project.slug !== currentSlug)
    .sort((a, b) => b.title.length - a.title.length);
  const pattern = new RegExp(`\\b(${targets.map(t => t.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "g");
  const slugByTitle = new Map<string, string>(targets.map(t => [t.title, t.slug]));
  const parts = text.split(pattern);

  return parts.map((part, i) => {
    const slug = slugByTitle.get(part);
    return slug ? (
      <Link key={`${slug}-${i}`} href={`/projects/${slug}`} className="font-medium text-foreground underline underline-offset-4 hover:text-primary">
        {part}
      </Link>
    ) : part;
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const story = projectStories[project.slug];
  const liveUrl = project.livePrivate ? null : project.live;
  const screenshotUrl = liveUrl ?? (project.githubPrivate ? null : project.github);
  const screenshot = (
    <>
      <Image src={project.image} alt={project.title + " interface"} width={1280} height={800}
        sizes="(min-width: 864px) 800px, 95vw" priority
        className={`h-auto w-full rounded-xl bg-muted ${"darkImage" in project ? "dark:hidden" : ""}`} />
      {"darkImage" in project && (
        <Image src={project.darkImage} alt={project.title + " interface in dark mode"} width={1280} height={800}
          sizes="(min-width: 864px) 800px, 95vw" priority className="hidden h-auto w-full rounded-xl bg-muted dark:block" />
      )}
    </>
  );
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main" className="gutter py-8 sm:py-12">
      <nav aria-label="Project navigation" className="flex items-center justify-between text-sm text-muted-foreground">
        <Link href="/projects" className="inline-flex items-center gap-2 py-2 hover:text-foreground">
          <Arrow direction="left" /> All projects
        </Link>
        <span className="font-mono text-xs tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
      </nav>

      <header className="mt-8 mb-7 sm:mt-12">
        <h1 className="text-4xl font-semibold tracking-tighter sm:text-6xl">
          {project.title}<span className="text-primary">.</span>
        </h1>
        <p className="mt-3 text-lg tracking-tight text-muted-foreground sm:text-xl">{project.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium empty:hidden">
          {liveUrl && (
            <Button asChild>
              <a href={liveUrl}>{project.slug === "nviron" ? "Read docs" : project.slug === "omaclock" ? "View plugin" : "Visit project"} <Arrow direction="external" /></a>
            </Button>
          )}
          {project.github ? project.githubPrivate ? (
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <HugeiconsIcon icon={LockIcon} size={16} /> Private repository
            </span>
          ) : (
            <Button asChild variant={liveUrl ? "ghost" : "default"}>
              <a href={project.github}><HugeiconsIcon icon={Github01Icon} size={16} /> Source code</a>
            </Button>
          ) : null}
        </div>
      </header>

      {screenshotUrl ? (
        <a href={screenshotUrl} target="_blank" rel="noopener noreferrer"
          className="group relative block rounded-xl"
          aria-label={liveUrl ? `Visit ${project.title} in a new tab` : `View ${project.title} on GitHub in a new tab`}>
          {screenshot}
          <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-background/90 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1">
            <Arrow direction="external" />
          </span>
        </a>
      ) : screenshot}

      <div className="my-10 grid gap-10 md:my-14 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-14">
        <aside aria-label="Project details">
          <dl className="grid grid-cols-2 gap-5 sm:grid-cols-4 md:sticky md:top-10 md:grid-cols-1 md:gap-7">
            {[
              ["Status", story.status],
              ...(story.year ? [["Started", story.year]] : []),
              ["My role", story.role],
              ["Built for", story.audience],
            ].map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-sm font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <article className="min-w-0 space-y-10">
          {story.sections.map(({ heading, paragraphs, steps, code, link }, index) => (
            <section key={heading}>
              <h2 className="text-2xl font-semibold tracking-tight">{heading}</h2>
              <div className="mt-4 space-y-4 leading-7">
                {paragraphs.map((paragraph, i) => (
                  <p key={paragraph} className={index === 0 && i === 0 ? "text-lg leading-8" : "text-muted-foreground"}>
                    {linkProjectMentions(paragraph, project.slug)}
                  </p>
                ))}
                {steps && (
                  <ol className="list-decimal space-y-3 pl-5 marker:font-medium marker:text-primary">
                    {steps.map(step => <li key={step} className="pl-2">{step}</li>)}
                  </ol>
                )}
                {code && (
                  <pre className="overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                    <code>{code}</code>
                  </pre>
                )}
                {link && (
                  <a href={link.href} className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:text-primary">
                    {link.label} <Arrow direction="external" />
                  </a>
                )}
              </div>
            </section>
          ))}
          <section>
            <h2 className="mb-4 text-xl font-semibold tracking-tight">Built with</h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map(tech => {
                const Icon = "iconKey" in tech ? TechIcons[tech.iconKey as keyof typeof TechIcons] : undefined;
                return (
                  <a key={tech.name} href={tech.url}
                    className="inline-flex items-center gap-2 rounded-lg bg-muted/70 px-3 py-2 text-sm hover:bg-muted hover:underline">
                    {Icon && <Icon className="size-4" />}{tech.name}
                  </a>
                );
              })}
            </div>
          </section>
        </article>
      </div>

      <Link href={`/projects/${next.slug}`}
        className="group flex items-center gap-4 rounded-xl bg-muted/50 p-3 transition-colors hover:bg-muted sm:gap-6 sm:p-5">
        <Image src={next.image} alt="" width={240} height={150}
          className="h-14 w-20 shrink-0 rounded-lg object-cover sm:h-20 sm:w-32" />
        <div className="min-w-0">
          <span className="text-xs text-muted-foreground">Next project</span>
          <p className="text-lg font-semibold tracking-tight">{next.title}</p>
          <p className="hidden text-sm text-muted-foreground sm:block">{next.summary}</p>
        </div>
        <span className="ml-auto pr-2 motion-safe:transition-transform motion-safe:group-hover:translate-x-1">
          <Arrow />
        </span>
      </Link>
      <ReadingProgress />
    </main>
  );
}
