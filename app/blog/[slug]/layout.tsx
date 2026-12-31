import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import BlogPostLayout from "@/components/BlogPostLayout";
import { getBlogPosts } from "@/lib/blog-posts";

export default async function PostLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPosts().find(item => item.slug === slug);
  if (!post) notFound();
  return <BlogPostLayout {...post}>{children}</BlogPostLayout>;
}
