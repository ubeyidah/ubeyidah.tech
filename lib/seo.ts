import type { Metadata } from "next";

export const baseMetadata: Metadata = {
  metadataBase: new URL("https://ubeyidah.tech"),
  title: {
    default: "Ubeyidah | Software Developer & CS Student",
    template: "%s | Ubeyidah",
  },
  description:
    "Ubeyidah is a software developer and computer science student in Ethiopia, founder of WaitKit, and builder of Txsure.",
  keywords: [
    "software engineer",
    "self-taught developer",
    "computer science student",
    "AI agents",
    "systems programming",
    "Linux",
    "Arch Linux",
    "developer tooling",
    "open-source",
    "Ethiopia",
  ],
  authors: [{ name: "Ubeyidah", url: "https://ubeyidah.tech" }],
  creator: "Ubeyidah",
  publisher: "Ubeyidah",
  category: "Software Development",
  alternates: {
    canonical: "https://ubeyidah.tech",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Ubeyidah | Software Developer & CS Student",
    description:
      "Ubeyidah is a software developer and computer science student in Ethiopia, founder of WaitKit, and builder of Txsure.",
    url: "https://ubeyidah.tech",
    siteName: "Ubeyidah",
    images: [
      {
        url: "https://ubeyidah.tech/og.png",
        width: 1200,
        height: 630,
        alt: "Ubeyidah – Software Developer & CS Student",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ubeyidah | Software Developer & CS Student",
    description:
      "Ubeyidah is a software developer and computer science student in Ethiopia, founder of WaitKit, and builder of Txsure.",
    images: ["https://ubeyidah.tech/og.png"],
  },
};
