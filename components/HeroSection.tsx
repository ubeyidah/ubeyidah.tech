import { Button } from "./ui/button";
import Portrait from "./Portrait";
import Link from "next/link";
import AboutSection from "./AboutSection";

export default function HeroSection() {
  return (
    <section className="pt-9 sm:pt-10">
      <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[clamp(2.35rem,7vw,3.15rem)] leading-tight font-semibold tracking-tighter">
            Hi, I’m <span className="signature text-[1.15em]">Ubeyidah</span><span className="text-primary">.</span>
          </h1>
          <p className="mt-2 text-lg tracking-tight text-muted-foreground sm:text-xl">
            Software developer and computer science student in Ethiopia.
          </p>
        </div>
        <Portrait />
      </div>
      <AboutSection />
      <div className="mt-6 flex flex-wrap items-center gap-2 text-sm font-medium">
        <Button asChild size="lg" className="px-5">
          <Link href="#contact">Get in touch</Link>
        </Button>
        <Button asChild variant="ghost" size="lg">
          <Link href="#projects">My projects</Link>
        </Button>
      </div>
    </section>
  );
}
