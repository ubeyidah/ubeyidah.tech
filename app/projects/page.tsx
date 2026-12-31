import type { Metadata } from "next";
import { baseMetadata } from "@/lib/seo";
import ProjectsSection from "@/components/ProjectsSection";

export const metadata: Metadata = {
  ...baseMetadata,
  title: "Projects",
  description: "Selected projects and experiments by Ubeyidah.",
  alternates: {
    canonical: "https://ubeyidah.tech/projects",
  },
  openGraph: {
    ...baseMetadata.openGraph,
    title: "Projects | Ubeyidah",
    description: "Selected projects and experiments by Ubeyidah.",
    url: "https://ubeyidah.tech/projects",
    type: "website",
  },
  twitter: {
    ...baseMetadata.twitter,
    title: "Projects | Ubeyidah",
    description: "Selected projects and experiments by Ubeyidah.",
  },
};

export default async function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  const { q, category } = await searchParams;
  return (
    <main id="main" className="gutter min-h-[70vh] py-10 sm:py-14">
      <h1 className="mb-8 text-4xl font-semibold tracking-tighter">Projects</h1>
      <ProjectsSection
        initialQuery={typeof q === "string" ? q : ""}
        initialCategory={typeof category === "string" ? category : undefined}
      />
    </main>
  );
}
