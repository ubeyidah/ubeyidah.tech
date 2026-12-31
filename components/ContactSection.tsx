import { HugeiconsIcon } from "@hugeicons/react";
import { Github01Icon, Linkedin01Icon, NewTwitterIcon, TelegramIcon } from "@hugeicons/core-free-icons";
import PixelGrid from "./PixelGrid";

const profiles = [
  { icon: Github01Icon, label: "GitHub", href: "https://github.com/ubeyidah" },
  { icon: Linkedin01Icon, label: "LinkedIn", href: "https://linkedin.com/in/ubeyidahh" },
  { icon: NewTwitterIcon, label: "X", href: "https://x.com/ubeyidah" },
  { icon: TelegramIcon, label: "Telegram", href: "https://t.me/ubecom" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative isolate overflow-hidden rounded-xl px-4 pt-12 pb-4 text-center">
      <div className="absolute inset-0 -z-10">
        <PixelGrid />
      </div>
      <h2 className="text-4xl font-semibold tracking-tighter">Let’s talk<span className="text-primary">.</span></h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Have an idea or a question about something I’ve built? I’d love to hear from you.
      </p>
      <a href="mailto:ubeyidah@gmail.com" className="ink-link my-5 inline-block">ubeyidah [at] gmail.com</a>
      <div className="flex flex-wrap justify-center gap-x-5">
        {profiles.map(({ icon, label, href }) => (
          <a key={label} href={href} className="flex items-center gap-1.5 py-3 text-sm text-muted-foreground hover:text-foreground">
            <HugeiconsIcon icon={icon} size={16} />{label}
          </a>
        ))}
      </div>
    </section>
  );
}
