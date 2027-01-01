import type { Metadata } from "next";
import { baseMetadata } from "@/lib/seo";
import BlogListSection from "@/components/BlogListSection";
import { getBlogPosts } from "@/lib/blog-posts";

export const metadata: Metadata = {
  ...baseMetadata,
  title: "Blogs",
  description:
    "Writing by Ubeyidah on software engineering, AI systems, Linux, self-learning, and building real-world tools.",
  alternates: {
    canonical: "https://ubeyidah.tech/blog",
  },
  openGraph: {
    ...baseMetadata.openGraph,
    title: "Blogs | Ubeyidah",
    description:
      "Thoughts and notes on software engineering, AI, Linux, and learning by building.",
    url: "https://ubeyidah.tech/blog",
    type: "website",
  },
  twitter: {
    ...baseMetadata.twitter,
    title: "Blogs | Ubeyidah",
    description:
      "Software engineering, AI, Linux, and learning by building.",
  },
};

export default async function Blog({ searchParams }: PageProps<"/blog">) {
  const { q, topic } = await searchParams;
  const posts = getBlogPosts();
  return (
    <main id="main" className="gutter min-h-[70vh] py-10 sm:py-14">
      <h1 className="mb-8 text-4xl font-semibold tracking-tighter">Blogs</h1>
      <BlogListSection
        posts={posts}
        initialQuery={typeof q === "string" ? q : ""}
        initialCategory={typeof topic === "string" ? topic : undefined}
      />
    </main>
  );
}
