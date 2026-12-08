import Link from "next/link";
import { site } from "@/lib/site";
import { Wordmark } from "./SiteHeader";

const columns = [
  {
    title: "Play",
    links: [
      { href: "/#library", label: "Sheet music library" },
      { href: "/scales", label: "Scales and arpeggios" },
      { href: "/open", label: "Open your own file" },
    ],
  },
  {
    title: "Practise",
    links: [
      { href: "/learn", label: "Learn to read music" },
      { href: "/tuner", label: "Tuner" },
      { href: "/compose", label: "Compose" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "About the project" },
      { href: "/about#teachers", label: "For music teachers" },
      { href: "/about#sources", label: "Where the music comes from" },
      { href: site.repo, label: "Source code on GitHub" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-white/60 print:hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-sm">
          <Wordmark />
          <p className="mt-3 text-sm text-muted">
            Sheet music from old public-domain books, brought back as scores
            you can play along with. Free to print, copy and share, for every
            student, without asking.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-xs font-semibold tracking-wider text-muted uppercase">
              {column.title}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("http") ? (
                    <a href={link.href} className="hover:text-accent">
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="hover:text-accent">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted">
          Sheet music and lessons:{" "}
          <a
            href="https://creativecommons.org/publicdomain/zero/1.0/"
            rel="license noreferrer"
            className="underline underline-offset-2 hover:text-ink"
          >
            CC0
          </a>{" "}
          (public domain) unless a page says otherwise. Code: MIT licence. No
          accounts, no ads, no tracking.
        </p>
      </div>
    </footer>
  );
}
