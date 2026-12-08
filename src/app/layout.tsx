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
        <header className="border-b border-line print:hidden">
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
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 print:p-0">
          {children}
        </main>
        <footer className="border-t border-line print:hidden">
          <p className="mx-auto max-w-5xl px-4 py-4 text-xs text-muted">
            The sheet music and lessons are free to print, copy and share: they are
            in the public domain under{" "}
            <a
              href="https://creativecommons.org/publicdomain/zero/1.0/"
              rel="license noreferrer"
              className="underline underline-offset-2 hover:text-ink"
            >
              CC0
            </a>
            , except where a page says otherwise. The code is open source under the
            MIT licence.
          </p>
        </footer>
      </body>
    </html>
  );
}
