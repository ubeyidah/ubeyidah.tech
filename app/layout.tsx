import type { Metadata } from "next";
import { Geist_Mono, Geist, Instrument_Serif, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PixelGrid from "@/components/PixelGrid";
import { ThemeProvider } from "@/components/theme-provider";
import { baseMetadata } from "@/lib/seo";
import { PersonSchema } from "@/components/StructuredData";
import { Analytics } from "@vercel/analytics/next"

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerifItalic = Instrument_Serif({
  subsets: ['latin'],
  style: 'italic',
  weight: '400',
  variable: '--font-instrument-serif-italic',
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = { ...baseMetadata };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <body
        className={`${geistMono.variable} ${instrumentSerifItalic.variable} ${sourceSerif.variable} font-sans antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:shadow-lg"
        >
          Skip to content
        </a>
        <PersonSchema />
        <ThemeProvider>
          <PixelGrid />
          <div className="relative mx-auto max-w-[864px]">
            <Header />
            {children}
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
