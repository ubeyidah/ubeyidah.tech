import { projects } from "@/lib/projects";
import { projectStories } from "@/lib/project-stories";
import Gallery from "./Gallery";

export default function ProjectsSection({
  featuredOnly = false,
  initialQuery,
  initialCategory,
}: {
  featuredOnly?: boolean;
  initialQuery?: string;
  initialCategory?: string;
}) {
  const selection = featuredOnly ? projects.filter(project => project.featured) : projects;
  const items = selection.map(project => ({
    href: `/projects/${project.slug}`,
    title: project.title,
    summary: project.summary,
    image: project.image,
    darkImage: "darkImage" in project ? project.darkImage : undefined,
    categories: [project.type],
    keywords: [
      projectStories[project.slug].audience,
      projectStories[project.slug].status,
      ...projectStories[project.slug].sections.flatMap(({ heading, paragraphs, steps }) => [
        heading, ...paragraphs, ...(steps ?? []),
      ]),
      ...project.technologies.map(tech => tech.name),
      ...(project.github ? [project.githubPrivate ? "Private repository" : "Public repository"] : []),
      ...(project.live && !project.livePrivate ? ["Live demo"] : []),
    ].join(" "),
  }));

  return (
    <section id="projects">
      <Gallery items={items} kind="projects" preview={featuredOnly}
        initialQuery={initialQuery} initialCategory={initialCategory} />
    </section>
  );
}
