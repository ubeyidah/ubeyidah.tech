import Arrow from "./Arrow";
import { getGithubContributions } from "@/lib/github-contributions";
import GithubActivity from "./github-activity";

export default async function GitHubGraph() {
  const { contributions } = await getGithubContributions();
  return (
    <section>
      <div className="section-heading">
        <h2>GitHub activity</h2>
        <a href="https://github.com/ubeyidah">@ubeyidah <Arrow direction="external" /></a>
      </div>
      {contributions.length > 0 ? <GithubActivity data={contributions} /> : (
        <p className="text-sm text-muted-foreground">See my latest contributions on GitHub.</p>
      )}
    </section>
  );
}
