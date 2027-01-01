"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Portrait() {
  const [green, setGreen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-green-grid", green);
    return () => root.removeAttribute("data-green-grid");
  }, [green]);

  return (
    <button type="button" aria-label="Green pixel grid" aria-pressed={green}
      title="Change the pixel grid" onClick={() => setGreen(value => !value)}
      className="size-24 shrink-0 cursor-pointer rounded-full shadow-md ring-4 ring-muted motion-safe:transition-transform motion-safe:hover:rotate-3 motion-safe:active:scale-95 sm:size-28">
      <Image src="/profile.jpg" alt="Ubeyidah" width={224} height={224} priority
        className="size-full rounded-full object-cover object-top" />
    </button>
  );
}
