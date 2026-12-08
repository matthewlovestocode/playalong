/** The site's name, address and the words it uses to describe itself. */
export const site = {
  name: "musicteacher.tech",
  url: "https://musicteacher.tech",
  tagline: "Free play-along sheet music for teachers and students",
  description:
    "Sheet music transcribed from public-domain music books into play-along scores: slow it down, hear the accompaniment, have each note checked, then print and share it for free.",
  repo: "https://github.com/matthewlovestocode/playalong",
};

/** The main sections, in the order the header and footer list them. */
export const sections = [
  { href: "/#library", label: "Library" },
  { href: "/scales", label: "Scales" },
  { href: "/learn", label: "Learn" },
  { href: "/tuner", label: "Tuner" },
  { href: "/compose", label: "Compose" },
  { href: "/open", label: "Open a file" },
  { href: "/about", label: "About" },
] as const;
