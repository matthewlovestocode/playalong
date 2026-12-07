import type { Metadata } from "next";
import Link from "next/link";
import { Lesson, StaffDiagram } from "@/components/Lesson";
import Snippet from "@/components/Snippet";
import { example } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Sharps, flats and key signatures",
  description:
    "What sharps, flats and naturals mean, how long they last, and how to read a key signature.",
};

export default function KeysLesson() {
  return (
    <Lesson
      slug="keys"
      intro="Seven letters are not quite enough: there are notes in between them. Sharps and flats are how they are written."
    >
      <h2>Half steps</h2>
      <p>
        The smallest distance between two notes is a <strong>half step</strong>{" "}
        (or semitone): on the violin, one finger placed right against the
        next. Most neighbouring letters are a <strong>whole step</strong>{" "}
        apart, two half steps, with an unnamed note in between. The two
        exceptions are B to C and E to F, which are only a half step apart.
      </p>

      <h2>Sharps, flats and naturals</h2>
      <ul>
        <li>
          A <strong>sharp</strong> (♯) before a note raises it a half step. F♯
          is the note just above F.
        </li>
        <li>
          A <strong>flat</strong> (♭) lowers it a half step. B♭ is the note
          just below B.
        </li>
        <li>
          A <strong>natural</strong> (♮) cancels a sharp or flat and gives you
          the plain letter again.
        </li>
      </ul>
      <p>
        These signs are called <strong>accidentals</strong>. The sign is
        written before the notehead, on the same line or space, even though
        you say it after the letter.
      </p>
      <StaffDiagram
        caption="F sharp is a half step above F, on the way to G. B flat is a half step below B, on the way to A."
        notes={[
          { pitch: "F4" },
          { pitch: "F#4", accent: true },
          { pitch: "G4" },
          { pitch: "B4" },
          { pitch: "Bb4", accent: true },
          { pitch: "A4" },
        ]}
      />
      <Snippet
        bpm={72}
        label="Every half step from D up to A, then the plain letters back down"
        source={example("D4 D#4 E4 F4 | F#4 G4 G#4 A4 | A4 G4 F4 E4 | D4:w")}
      />

      <h2>How long an accidental lasts</h2>
      <p>
        An accidental applies to that note, on that line or space,{" "}
        <strong>until the end of the bar</strong>. The bar line wipes it out.
        So in the example below the second F in the first bar is still sharp
        although it has no sign, and the F in the second bar is plain again.
        Careful editors add a natural as a reminder, but they do not have to.
      </p>
      <Snippet
        bpm={72}
        label="The sharp lasts to the bar line, then is gone"
        source={example("E4 F#4 G4 F#4 | E4 F4 G4 F4 | E4:w")}
      />

      <h2>Key signatures</h2>
      <p>
        Most pieces use the same sharps or flats throughout. Rather than
        writing them on every note, they are written once at the start of
        each line, straight after the clef. That is the{" "}
        <strong>key signature</strong>, and it applies to every note of that
        letter, in every octave, for the whole piece.
      </p>
      <p>
        One sharp in the key signature sits on the F line: every F is played
        as F♯ unless a natural says otherwise. This is the same scale written
        both ways.
      </p>
      <Snippet
        bpm={84}
        label="G major written with an accidental on each F"
        source={example("G4 A4 B4 C5 | D5 E5 F#5 G5 | F#5 E5 D5 C5 | B4 A4 G4:h")}
      />
      <Snippet
        bpm={84}
        label="The same notes with a key signature of one sharp"
        source={example(
          "G4 A4 B4 C5 | D5 E5 F#5 G5 | F#5 E5 D5 C5 | B4 A4 G4:h",
          { fifths: 1 },
        )}
      />

      <h2>Reading a key signature</h2>
      <p>
        Sharps and flats always appear in the same order, so you only need to
        count them.
      </p>
      <table>
        <thead>
          <tr>
            <th>Signature</th>
            <th>Which notes</th>
            <th>Major key</th>
            <th>Minor key</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Nothing</td>
            <td>—</td>
            <td>C</td>
            <td>A</td>
          </tr>
          <tr>
            <td>1 sharp</td>
            <td>F♯</td>
            <td>G</td>
            <td>E</td>
          </tr>
          <tr>
            <td>2 sharps</td>
            <td>F♯ C♯</td>
            <td>D</td>
            <td>B</td>
          </tr>
          <tr>
            <td>3 sharps</td>
            <td>F♯ C♯ G♯</td>
            <td>A</td>
            <td>F♯</td>
          </tr>
          <tr>
            <td>4 sharps</td>
            <td>F♯ C♯ G♯ D♯</td>
            <td>E</td>
            <td>C♯</td>
          </tr>
          <tr>
            <td>1 flat</td>
            <td>B♭</td>
            <td>F</td>
            <td>D</td>
          </tr>
          <tr>
            <td>2 flats</td>
            <td>B♭ E♭</td>
            <td>B♭</td>
            <td>G</td>
          </tr>
          <tr>
            <td>3 flats</td>
            <td>B♭ E♭ A♭</td>
            <td>E♭</td>
            <td>C</td>
          </tr>
        </tbody>
      </table>
      <ul>
        <li>
          The order of sharps is F C G D A E B; the order of flats is the same
          backwards, B E A D G C F.
        </li>
        <li>
          With sharps, the major key is the note a half step above the last
          sharp. Three sharps end on G♯, so the key is A major.
        </li>
        <li>
          With flats, the major key is the second-to-last flat. Three flats
          are B♭ E♭ A♭, so the key is E♭ major. One flat is F major; that one
          you just remember.
        </li>
      </ul>
      <p>
        Every signature is shared by a major key and a minor key. The key is
        the note the music feels at home on, which is very often its last
        note. Beginner violin music lives mostly in G, D and A major, because
        those keys fit the open strings.
      </p>
      <Snippet
        bpm={84}
        label="D major: two sharps, so every F and C is sharp"
        source={example(
          "D4 E4 F#4 G4 | A4 B4 C#5 D5 | C#5 B4 A4 G4 | F#4 E4 D4:h",
          { fifths: 2 },
        )}
      />
      <Snippet
        bpm={84}
        label="F major: one flat, so every B is flat"
        source={example("F4 G4 A4 Bb4 | C5 D5 E5 F5 | E5 D5 C5 Bb4 | A4 G4 F4:h", {
          fifths: -1,
        })}
      />

      <h2>Try it</h2>
      <p>
        The <Link href="/scales">Scales</Link> page has every key. Before you
        press Play on one, read the key signature and say which notes are
        sharp or flat.
      </p>
    </Lesson>
  );
}
