import type { BlogPostWithReadTime } from "@/lib/blog-posts";
import Gallery from "./Gallery";

export default function BlogListSection({
  posts,
  preview = false,
  initialQuery,
  initialCategory,
}: {
  posts: BlogPostWithReadTime[];
  preview?: boolean;
  initialQuery?: string;
  initialCategory?: string;
}) {
  const items = posts.map(post => ({
    href: `/blog/${post.slug}`,
    title: post.title,
    summary: post.excerpt,
    image: post.image,
    categories: post.tags.slice(0, 1),
    keywords: [post.author, post.date, ...post.tags].join(" "),
    date: post.date,
    readTime: post.readTime,
  }));
  return (
    <Gallery items={items} kind="writing" preview={preview}
      initialQuery={initialQuery} initialCategory={initialCategory} />
  );
}
