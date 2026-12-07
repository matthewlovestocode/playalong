import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Playalong — free play-along sheet music for violin",
    template: "%s · Playalong",
  },
  description:
    "Free, open-source play-along sheet music. Pick a tune, set the tempo, and follow the cursor as you play.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <header className="border-b border-line">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              <span aria-hidden="true" className="mr-1.5 text-accent">
                𝄞
              </span>
              Playalong
            </Link>
            <nav className="flex gap-4 whitespace-nowrap text-sm font-medium text-muted sm:gap-5">
              <Link href="/learn" className="hover:text-ink">
                Learn
              </Link>
              <Link href="/scales" className="hover:text-ink">
                Scales
              </Link>
              <Link href="/tuner" className="hover:text-ink">
                Tuner
              </Link>
              <Link href="/compose" className="hover:text-ink">
                Compose
              </Link>
              <Link href="/open" className="hover:text-ink">
                Open a file
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
