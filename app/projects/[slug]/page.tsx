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
    description: project.details[0],
    images: [project.image, ...("darkImage" in project ? [project.darkImage] : [])],
  };
  return {
    title: project.title,
    description: project.details[0],
    alternates: { canonical: url },
    openGraph: { ...preview, url },
    twitter: { ...preview, card: "summary_large_image" },
  };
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
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium">
          {liveUrl && (
            <Button asChild>
              <a href={liveUrl}>Visit project <Arrow direction="external" /></a>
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
          <dl className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:sticky md:top-10 md:grid-cols-1 md:gap-7">
            {[
              ["Project type", project.type],
              ["My role", story.role],
              ["Built for", story.audience],
            ].map(([label, value]) => (
              <div key={label} className="last:col-span-full sm:last:col-span-1">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-sm font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <article className="min-w-0 space-y-10">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">The story</h2>
            <p className="mt-4 text-lg leading-8">{story.opening}</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">{story.decision}</h2>
            <div className="mt-4 space-y-4 leading-7 text-muted-foreground">
              <p>{story.explanation}</p>
              <p>{project.details[1]}</p>
            </div>
          </section>
          <section className="rounded-xl bg-muted/60 p-6 sm:p-8">
            <h2 className="text-sm font-medium text-muted-foreground">What I learned</h2>
            <p className="signature mt-3 text-3xl leading-tight text-balance sm:text-4xl">{story.lesson}</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">What’s next</h2>
            <p className="mt-4 leading-7 text-muted-foreground">{story.nextStep}</p>
          </section>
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
