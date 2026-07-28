import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Geist_Mono } from "next/font/google";
import { BrandMark } from "@/components/brand-mark";
import Link from "next/link";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChimichurrIA Boiler",
  description:
    "Boilerplate del equipo ChimichurrIA — Next.js, Tailwind y AI SDK listos para proyectos de clientes.",
  metadataBase: new URL("https://www.chimichurria.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${bricolage.variable} ${instrument.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col">
        <div className="grain" aria-hidden />
        <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
          <Link href="/" className="text-xl transition hover:opacity-90">
            <BrandMark />
          </Link>
          <nav className="flex items-center gap-5 text-sm text-ink-muted">
            <Link href="/chat" className="transition hover:text-brand">
              Chat demo
            </Link>
            <a
              href="mailto:team@chimichurria.com"
              className="transition hover:text-brand"
            >
              team@chimichurria.com
            </a>
          </nav>
        </header>
        <div className="relative z-10 flex flex-1 flex-col">{children}</div>
      </body>
    </html>
  );
}
