# Licence for the sheet music and lessons

The code of Playalong is under the [MIT licence](LICENSE). Everything else it
is made of, the music and the teaching, is free to use with **no conditions at
all**, wherever the sources allow it.

## CC0: no rights reserved

To the extent possible under law, the Playalong contributors have waived all
copyright and related or neighbouring rights to the following, under the
[Creative Commons CC0 1.0 Universal Public Domain Dedication](https://creativecommons.org/publicdomain/zero/1.0/)
([legal code](https://creativecommons.org/publicdomain/zero/1.0/legalcode)):

- the tune transcriptions in `src/lib/tunes.ts`, including their accompaniment
  parts, and the MusicXML generated from them (`/scores/<tune>.musicxml` on
  the site);
- the scales and arpeggios in `src/lib/scales.ts`;
- the lessons in `src/app/learn/` and `src/lib/lessons.ts`: their text,
  examples and diagrams.

This means anyone, people and software alike, may copy, print, share,
arrange, adapt, sell, perform, record, and use them to teach or to train
software, for any purpose, without asking permission and without giving
credit. Music teachers can hand out copies freely.

The music itself is in the public domain: it is traditional, or its composers
died long ago. [SOURCES.md](SOURCES.md) records the edition each transcription
came from or was checked against.

## Exceptions

| What | Licence | Why |
| --- | --- | --- |
| Pachelbel's Canon in D (all its parts) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Transcribed from Creative Commons Attribution editions, which ask for credit. The credit is on the tune's page and in its MusicXML file. |
| Any other tune with a `credit` | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | The same reason; its page says so. |
| `public/learn/bow-hold.jpg` | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | A photograph by Martin Morgenstern, under his licence. |
| `public/samples/` (violin and cello recordings) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | From Versilian Studios' VSCO 2 Community Edition, already CC0. |

Each tune page states its licence, links to it with `rel="license"`, and
describes it in schema.org data, and every downloaded MusicXML file carries
the licence in its `<rights>` field.

## Contributing

By contributing a transcription, lesson or other non-code content, you agree
to release it under CC0 1.0. Use only sources that allow this: see
"Adding a tune" in SOURCES.md.
