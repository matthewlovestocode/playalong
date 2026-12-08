# musicteacher.tech

Sheet music transcribed from old public-domain music books, made into
play-along scores at [musicteacher.tech](https://musicteacher.tech). Pick a
tune, set the tempo, and follow the cursor as you play. "Check me" grades each
note. Everything is free to print, copy, share and adapt (CC0), so teachers
can hand out a class set without paying per sheet, per student. The About
page explains the project and where each book comes from.

- Real engraved notation, rendered in the browser with
  [OpenSheetMusicDisplay](https://opensheetmusicdisplay.org/)
- Playback with recordings of a real violin, and the notes lit up as they
  play while the page scrolls for you
- Accompaniment on 218 pieces: the other string parts (violins,
  viola, cello, continuo) of the Pachelbel Canon, Eine kleine Nachtmusik,
  Haydn's "Emperor", "Surprise", "Clock" and "London", Mozart's 40th, Bach's
  orchestral suites, violin concertos and Brandenburgs, Vivaldi's Spring and
  L'estro armonico, Grieg's Peer Gynt and more; a cello bass line from the
  piano part of pieces like Für Elise, The Swan, the Méditation, Raff's
  Cavatina, the Spring Sonata, Handel's sonatas and Foster's songs, and from
  Schumann's accompaniment to Bach's solo violin music; four-part harmony
  for carols, hymns and songs from old hymnals and songbooks; and bass lines
  for old-time, Irish and Scottish fiddle tunes from 19th-century piano
  editions, O'Neill's piano book (1910), Moffat's Dance Music of the North
  (1908) and Burchenal's dance books (1918, 1924), each on its own staff,
  played by recorded strings, with a switch to turn them off
- A mixer with a volume slider for each part and for the metronome
- Tempo control from 30 to 200 bpm, changeable while playing
- Metronome, one-bar count-in, loop, and a switch to mute the melody so you
  can play it yourself
- "Check me": the page listens through your microphone while you play along
  and marks each note on the score as right, early, late, sharp, flat, wrong
  or not heard (rhythm checking can be switched off)
- A library split by genre — classical, old-time and bluegrass fiddle, Celtic
  fiddle, folk songs, hymns and carols, and études — with complete pieces,
  repeats and first/second endings
- Over a hundred scales and arpeggios in every key, generated in code
- A Learn section: six lessons on reading sheet music and holding the bow, with examples you
  can play
- A tuner for violin, viola and cello that listens through your microphone,
  with reference tones for each open string and an adjustable A (415–460 Hz)
- A Compose page: click notes onto a staff, play the tune back, and download
  it as MusicXML
- Open your own MusicXML files (`.musicxml`, `.xml`, `.mxl`) — they are read in
  the browser and never uploaded
- No accounts, no tracking, no backend

## Getting started

Requires Node.js 20 or newer.

```bash
pnpm install
pnpm dev
```

Then open <http://localhost:3000>. `npm` and `yarn` work too.

## Adding a tune

Built-in tunes live in [`src/lib/tunes.ts`](src/lib/tunes.ts) in a small text
notation, and are converted to MusicXML by
[`src/lib/musicxml.ts`](src/lib/musicxml.ts):

```ts
{
  slug: "frere-jacques",
  title: "Frère Jacques",
  composer: "Traditional (French round)",
  genre: "folk",      // which shelf on the home page; see `genres`
  key: "D major",
  fifths: 2,          // two sharps
  time: [4, 4],
  bpm: 96,
  level: "Beginner",
  notes: `
    D4 E4 F#4 D4 | D4 E4 F#4 D4 | F#4 G4 A4:h | F#4 G4 A4:h |
    A4:e B4:e A4:e G4:e F#4 D4 | A4:e B4:e A4:e G4:e F#4 D4 |
    D4 A3 D4:h | D4 A3 D4:h
  `,
}
```

A note is `<pitch><octave>[:<duration>]`. Durations are `w`, `h`, `q`
(default), `e` and `s`, with a trailing `.` for dotted notes; `r` is a rest.
`t` is a thirty-second note. Add `3` for triplets (`A4:e3`) and end a note with
`~` to tie it to the next one (`D5:h.~ D5:q`).

Repeats are written `|:` and `:|` (or `:|:` between two repeated strains) and
may fall mid-bar, before the pickup to the next strain. `[1` and `[2` open
first and second endings:

```
|: D5 E5 F#5 G5 | [1 A5:w :| [2 D5:w |
```

There is no da capo sign; write the return out in full. Bar lines are optional,
but the build fails if one is in the wrong place or a note crosses it, which
catches most typing mistakes.

**Only add music that is in the public domain** (or that you wrote and are
happy to release under this project's license). Most melodies written by
composers who died more than 70 years ago qualify, but modern arrangements and
editions of them may not.

Fiddle and bluegrass tunes need extra care, because many "standards" are not
old. Traditional tunes are safe when transcribed from a collection printed
before 1928 (Howe's, Ryan's Mammoth Collection, Ditson's *Old Time Jigs and
Reels*). Songs with a named writer are safe if they were published in the US
before 1931. Tunes written in the bluegrass era are not: anything by Bill
Monroe, Earl Scruggs's "Foggy Mountain Breakdown", "Orange Blossom Special",
"Rocky Top", "Ashokan Farewell" and the like are still under copyright, and
so are modern fakebook and website transcriptions of traditional tunes.

## How it works

| File | Role |
| --- | --- |
| `src/lib/tunes.ts` | The tune library |
| `src/lib/scales.ts` | Generates the scales and arpeggios for every key |
| `src/lib/musicxml.ts` | Turns a tune into MusicXML |
| `src/lib/score.ts` | Reads notes and cursor steps out of a rendered score |
| `src/lib/pitch.ts` | Pitch detection (McLeod Pitch Method) |
| `src/lib/microphone.ts` | Opens the microphone and reads pitch from it |
| `src/lib/practice.ts` | Judges each note you play for "Check me" |
| `src/lib/samples.ts` | The violin and cello voices, from recordings in `public/samples` |
| `src/lib/engine.ts` | Web Audio playback: scheduling, tempo, metronome, loop |
| `src/components/Player.tsx` | The score view and transport controls |
| `src/components/Snippet.tsx` | A short playable example, used in the lessons |
| `src/app/learn/` | The lessons on reading sheet music |

## Deploying

`pnpm build` exports the whole site as static files in `out/`; there is no
server, so any static host works.

**Render.** The live site, <https://musicteacher.tech>, is a Render static
site set up by the [`render.yaml`](render.yaml) blueprint. Static sites are
served from Render's CDN and never spin down, so they need no paid instance.

1. In the Render dashboard choose **New → Blueprint**, connect this GitHub
   repository and apply. Render builds the site, deploys every push to
   `main`, and gives it a `*.onrender.com` address (shown on the service's
   page, e.g. `playalong.onrender.com`).
2. The blueprint adds the custom domain `musicteacher.tech`; Render adds
   `www.musicteacher.tech` and redirects it to the root domain.
3. At IONOS, open **Domains & SSL → musicteacher.tech → DNS** and:
   - delete the existing `A` and `AAAA` records for `@` and `www` (IONOS
     parks new domains on its own servers, and Render does not use IPv6);
   - add an `A` record: host `@`, points to `216.24.57.1` (IONOS has no
     ALIAS records, so the root domain uses Render's load-balancer IP);
   - add a `CNAME` record: host `www`, points to the site's
     `*.onrender.com` address from step 1.
4. Back in Render, open the site's **Settings → Custom Domains** and click
   **Verify** on each domain. Render then issues the HTTPS certificates.
   DNS changes can take up to a few hours to be seen.

To set it up by hand instead, create a **Static Site** with build command
`corepack enable && pnpm install --frozen-lockfile && pnpm build` and publish
directory `out`.

Netlify, Cloudflare Pages, GitHub Pages and Vercel work the same way: build
with `pnpm build` and publish `out`.

## License

- **Sheet music and lessons: [CC0 1.0](LICENSE-CONTENT.md)**, public domain,
  free to print, copy, share and adapt for any purpose without asking.
  Exceptions: Pachelbel's Canon is CC BY 4.0, because it is transcribed from
  Creative Commons Attribution editions (credited on its page), and the
  photograph in the "Holding the bow" lesson is Martin Morgenstern's,
  CC BY-SA 3.0. [SOURCES.md](SOURCES.md) lists where each tune came from.
- **Code: [MIT](LICENSE).**
- **Violin and cello recordings:** Versilian Studios' VSCO 2 Community
  Edition (CC0).

Every tune page has **Download MusicXML** (opens in MuseScore, Finale,
Sibelius and other notation software) and **Print** buttons, and states its
licence.
