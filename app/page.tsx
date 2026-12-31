import HeroSection from "@/components/HeroSection";
import HobbySection from "@/components/HobbySection";
import AchievementsSection from "@/components/AchievementsSection";
import GitHubGraph from "@/components/GitHubGraph";
import ProjectsSection from "@/components/ProjectsSection";
import LatestArticlesSection from "@/components/LatestArticlesSection";
import { getBlogPosts } from "@/lib/blog-posts";
import { Suspense } from "react";

export default function Page() {
  const posts = getBlogPosts();
  return (
    <main id="main" className="gutter space-y-14 pb-14">
      <HeroSection />
      <ProjectsSection featuredOnly />
      <Suspense fallback={<div className="h-40 rounded-xl bg-muted" />}>
        <GitHubGraph />
      </Suspense>
      <LatestArticlesSection posts={posts} />
      <AchievementsSection />
      <Suspense fallback={null}>
        <HobbySection />
      </Suspense>
    </main>
  );
}
