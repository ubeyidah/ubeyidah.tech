import ChessIllustration from "./ChessIllustration";
import Arrow from "./Arrow";
import { Button } from "./ui/button";
import { getLichessProfile } from "@/lib/lichess";

const formats = [
  { key: "bullet", label: "Bullet" },
  { key: "blitz", label: "Blitz" },
  { key: "rapid", label: "Rapid" },
] as const;

export default async function HobbySection() {
  const profile = await getLichessProfile();
  const ratings = formats.flatMap(({ key, label }) => {
    const perf = profile?.perfs?.[key];
    return perf && perf.games > 0 ? [{ label, rating: perf.rating }] : [];
  });

  return (
    <section id="hobbies">
      <div className="section-heading"><h2>Beyond coding</h2></div>
      <div className="grid items-center gap-5 sm:grid-cols-[2fr_3fr] sm:gap-9">
        <div className="mx-auto w-full max-w-60 sm:max-w-xs">
          <ChessIllustration />
        </div>
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">Fancy a game?</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            I play chess for fun. Half the game for me is figuring out what my opponent is up to.
            You’ll find me on Lichess as @ubeyidah.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="https://lichess.org/@/ubeyidah" className="inline-flex items-center gap-1.5 py-2 text-sm font-medium hover:underline">
              Challenge me on Lichess <Arrow direction="external" />
            </a>
            {ratings.length > 0 && (
              <details className="group open:basis-full">
                <Button asChild variant="ghost" size="sm" className="rounded-full text-muted-foreground">
                  <summary className="list-none [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">Show ratings</span>
                    <span className="hidden group-open:inline">Hide ratings</span>
                  </summary>
                </Button>
                <dl className="mt-3 flex gap-8">
                  {ratings.map(({ label, rating }) => (
                    <div key={label}>
                      <dt className="text-xs text-muted-foreground">{label}</dt>
                      <dd className="mt-1 font-mono text-lg">{rating}</dd>
                    </div>
                  ))}
                </dl>
                {profile?.count?.all != null && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    {profile.count.all.toLocaleString("en-US")} games played on Lichess
                  </p>
                )}
              </details>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
