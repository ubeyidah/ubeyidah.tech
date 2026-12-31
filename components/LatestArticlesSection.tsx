import type { BlogPostWithReadTime } from "@/lib/blog-posts";
import BlogListSection from "./BlogListSection";

export default function LatestArticlesSection({ posts }: { posts: BlogPostWithReadTime[] }) {
  return (
    <section id="articles">
      <BlogListSection preview posts={posts.slice(0, 3)} />
    </section>
  );
}
