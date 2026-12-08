"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sections } from "@/lib/site";

/** Whether a nav link belongs to the page being shown. */
function isCurrent(href: string, pathname: string) {
  if (href === "/#library") {
    return pathname === "/" || pathname.startsWith("/tune/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2">
      {/* The same mark as the favicon (src/app/icon.svg). */}
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 shrink-0">
        <rect width="32" height="32" rx="7" className="fill-accent" />
        <g className="fill-paper">
          <ellipse cx="12.6" cy="22.4" rx="4.6" ry="3.4" transform="rotate(-22 12.6 22.4)" />
          <rect x="15.6" y="6" width="2.1" height="16.4" />
          <path d="M17.7 6c.6 3.6 6.4 4.6 5.2 11.4-.5-3.4-2.9-4.9-5.2-5.3z" />
        </g>
      </svg>
      <span className="text-[1.05rem] font-semibold tracking-tight">
        musicteacher<span className="text-accent">.tech</span>
      </span>
    </span>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3">
        <Link href="/" aria-label="musicteacher.tech home">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm font-medium">
            {sections.map((section) => {
              const current = isCurrent(section.href, pathname);
              return (
                <li key={section.href}>
                  <Link
                    href={section.href}
                    aria-current={current ? "page" : undefined}
                    className={`rounded-full px-3 py-1.5 transition ${
                      current
                        ? "bg-ink text-paper"
                        : "text-muted hover:bg-white hover:text-ink"
                    }`}
                  >
                    {section.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="rounded-lg border border-line px-3 py-1.5 text-sm font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-line md:hidden"
        >
          <ul className="mx-auto grid max-w-6xl gap-1 px-4 py-3 text-base font-medium">
            {sections.map((section) => {
              const current = isCurrent(section.href, pathname);
              return (
                <li key={section.href}>
                  <Link
                    href={section.href}
                    aria-current={current ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2 ${
                      current ? "bg-ink text-paper" : "hover:bg-white"
                    }`}
                  >
                    {section.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
