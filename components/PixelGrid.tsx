"use client";

import { useEffect, useRef } from "react";

const heart = [
  "0110110",
  "1111111",
  "1111111",
  "0111110",
  "0011100",
  "0001000",
];

export default function PixelGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;

    function schedule() {
      window.clearInterval(timer);
      if (visible && !reduced.matches && !document.hidden) {
        timer = window.setInterval(() => paint(false), 160);
      }
    }

    const paint = (all: boolean) => {
      if (all) {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        ctx.fillStyle = getComputedStyle(canvas).color;
      }
      const columns = Math.ceil(canvas.width / 4);
      const green = document.documentElement.hasAttribute("data-green-grid");
      const cells = columns * Math.ceil(canvas.height / 4);
      const count = all ? cells : Math.floor(cells * 0.05);
      for (let i = 0; i < count; i++) {
        const cell = all ? i : Math.floor(Math.random() * cells);
        const x = (cell % columns) * 4;
        const y = Math.floor(cell / columns) * 4;
        ctx.clearRect(x, y, 2, 2);
        const heartX = (cell % columns) % 32 - 12;
        const heartY = Math.floor(cell / columns) - 3;
        ctx.globalAlpha = green && heart[heartY]?.[heartX] === "1" ? 1 : Math.random() * 0.3;
        ctx.fillRect(x, y, 2, 2);
      }
    };

    const resize = new ResizeObserver(() => paint(true));
    const theme = new MutationObserver(() => paint(true));
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    resize.observe(canvas);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-green-grid"] });
    view.observe(canvas);
    reduced.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearInterval(timer);
      resize.disconnect();
      theme.disconnect();
      view.disconnect();
      reduced.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[100px] w-full pixel-grid [mask-image:linear-gradient(black,transparent)]" />;
}
