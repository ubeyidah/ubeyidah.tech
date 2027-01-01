"use client";

import { useState } from "react";

export default function ChessIllustration() {
  const [captured, setCaptured] = useState(false);

  return (
    <button
      type="button"
      aria-label={captured ? "Reset the chessboard" : "Capture the pawn with the knight"}
      title={captured ? "Play again" : "Your move"}
      onClick={() => setCaptured(value => !value)}
      className="block w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-primary"
    >
      <svg viewBox="0 0 300 230" aria-hidden="true" className="w-full" data-captured={captured}>
        <circle cx="150" cy="103" r="89" className="fill-primary/10" />
        <circle cx="150" cy="103" r="99" fill="none" className="stroke-primary/40" strokeDasharray="2 5" />
        <g className="fill-primary">
          <path d="M57 49Q58 56 65 57Q58 58 57 65Q56 58 49 57Q56 56 57 49Z" />
          <path d="M201 37Q202 47 211 48Q202 49 201 59Q200 49 191 48Q200 47 201 37Z" />
          <path d="M261 108Q262 113 267 114Q262 115 261 120Q260 115 255 114Q260 113 261 108Z" />
        </g>
        <g fill="none" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="stroke-foreground/65" transform="rotate(-12 40 96)">
          <path d="m30 88-9 8 9 8m20-16 9 8-9 8" />
          <path d="m44 83-8 26" className="stroke-primary" />
        </g>
        <path d="M14 160 150 214 286 160v6l-136 54L14 166Z" className="fill-foreground/25" />
        <g transform="matrix(17 6.75 -17 6.75 150 106)">
          <rect width="8" height="8" className="fill-background" />
          {Array.from({ length: 32 }, (_, i) => {
            const row = Math.floor(i / 4);
            return <rect key={i} x={2 * (i % 4) + row % 2} y={row} width="1" height="1" className="fill-foreground/25" />;
          })}
          <rect width="8" height="8" fill="none" strokeWidth=".1" className="stroke-foreground/40" />
        </g>
        <g stroke="#292522" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
          <g transform="translate(207 149)" className="chess-pawn">
            <ellipse rx="25" ry="6" fill="#292522" opacity=".19" stroke="none" />
            <path d="M-19 -3Q-19 -10 -13 -12Q-6 -20 -7 -33H7Q6 -20 13 -12Q19 -10 19 -3Q0 3 -19 -3Z" fill="#e49743" />
            <circle cy="-45" r="13" fill="#ffbb61" />
            <rect x="-12" y="-35" width="24" height="6" rx="3" fill="#ffd394" />
            <path d="M-13 -12Q0 -9 13 -12" fill="none" />
          </g>
          <g className="chess-knight">
            <ellipse cy="1" rx="50" ry="10" fill="#292522" opacity=".21" stroke="none" />
            <path fill="#34302d" d="M-22 -122Q4 -139 28 -110Q49 -85 34 -24L13 -26L-6 -98Z" />
            <path d="M9 -113Q35 -93 29 -52M18 -117Q44 -88 34 -46" stroke="#a49a89" strokeWidth="1.3" fill="none" />
            <path fill="#faf3e5" d="M-30 -25Q-28 -46 -9 -64L0 -79L-20 -71L-29 -60Q-34 -55 -41 -60L-51 -69Q-55 -73 -51 -80L-30 -110L-32 -130L-18 -119L-6 -137L-3 -119Q19 -112 24 -82Q30 -51 14 -25Z" />
            <path fill="#d7c8b0" stroke="none" d="M-26 -26Q-24 -43 -6 -61Q10 -77 7 -97Q22 -71 0 -27Z" />
            <path d="M-30 -110L-20 -114M-47 -70L-38 -69M-23 -72Q-1 -75 4 -88" fill="none" />
            <circle cx="-24" cy="-98" r="3.2" fill="#292522" stroke="none" />
            <circle cx="-44" cy="-80" r="2" fill="#292522" stroke="none" />
            <path d="M-37 -21H29L39 -9V-3Q0 6 -47 -3V-9Z" fill="#ded1bb" />
            <rect x="-39" y="-29" width="70" height="10" rx="5" fill="#fff9ed" />
            <path d="M-45 -9Q-5 -3 37 -9" fill="none" />
          </g>
        </g>
      </svg>
    </button>
  );
}
