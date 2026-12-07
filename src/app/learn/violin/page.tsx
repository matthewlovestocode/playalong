import type { Metadata } from "next";
import Link from "next/link";
import { Lesson, StaffDiagram } from "@/components/Lesson";
import Snippet from "@/components/Snippet";
import { example } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "From the page to the violin",
  description:
    "Where the written notes are on the violin: the four open strings and the fingers in first position.",
};

export default function ViolinLesson() {
  return (
    <Lesson
      slug="violin"
      intro="Each written note is one particular place on the instrument: a string, and a finger on it."
    >
      <h2>The four open strings</h2>
      <p>
        The violin has four strings, tuned five notes apart. From the thickest
        and lowest to the thinnest and highest they are G, D, A and E. A
        string played with no finger on it is an <strong>open string</strong>,
        marked with a 0. These four notes are your landmarks on the staff.
      </p>
      <StaffDiagram
        caption="The open strings, lowest to highest: G, D, A and E"
        notes={[
          { pitch: "G3", accent: true },
          { pitch: "D4", accent: true },
          { pitch: "A4", accent: true },
          { pitch: "E5", accent: true },
        ]}
      />
      <Snippet
        bpm={60}
        label="The four open strings"
        source={example("G3:h D4:h | A4:h E5:h | A4:h D4:h | G3:w")}
      />
      <ul>
        <li>G: two ledger lines below the staff.</li>
        <li>D: hanging just under the bottom line.</li>
        <li>A: the second space.</li>
        <li>E: the top space.</li>
      </ul>

      <h2>Fingers in first position</h2>
      <p>
        Pressing a finger down shortens the string and raises the note. With
        your hand at the end of the neck, in <strong>first position</strong>,
        each finger gives you the next letter up. Fingers are numbered from
        the index finger: 1, 2, 3, 4.
      </p>
      <table>
        <thead>
          <tr>
            <th>String</th>
            <th>0 (open)</th>
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>E</td>
            <td>E</td>
            <td>F♯ (or F)</td>
            <td>G♯ (or G)</td>
            <td>A</td>
            <td>B</td>
          </tr>
          <tr>
            <td>A</td>
            <td>A</td>
            <td>B</td>
            <td>C♯ (or C)</td>
            <td>D</td>
            <td>E</td>
          </tr>
          <tr>
            <td>D</td>
            <td>D</td>
            <td>E</td>
            <td>F♯ (or F)</td>
            <td>G</td>
            <td>A</td>
          </tr>
          <tr>
            <td>G</td>
            <td>G</td>
            <td>A</td>
            <td>B (or B♭)</td>
            <td>C</td>
            <td>D</td>
          </tr>
        </tbody>
      </table>
      <p>
        The fourth finger plays the same note as the next open string, so you
        can choose either. Which version of a finger you need, the higher or
        the lower one, is decided by the key signature: that is why you read
        it before you start.
      </p>
      <StaffDiagram
        caption="The A string in first position, in a key with C sharp"
        notes={[
          { pitch: "A4", label: "0" },
          { pitch: "B4", label: "1" },
          { pitch: "C#5", label: "2" },
          { pitch: "D5", label: "3" },
          { pitch: "E5", label: "4" },
        ]}
      />
      <StaffDiagram
        caption="The D string in first position, in a key with F sharp"
        notes={[
          { pitch: "D4", label: "0" },
          { pitch: "E4", label: "1" },
          { pitch: "F#4", label: "2" },
          { pitch: "G4", label: "3" },
          { pitch: "A4", label: "4" },
        ]}
      />

      <h2>High 2 and low 2</h2>
      <p>
        There are no frets, so a half step and a whole step are simply a
        matter of how close two fingers are. A whole step leaves a gap between
        fingertips; for a half step they touch. The finger that moves most
        often is the second:
      </p>
      <ul>
        <li>
          <strong>High 2</strong> sits against the third finger: C♯ on the A
          string, F♯ on the D string. This is the pattern for D major and A
          major.
        </li>
        <li>
          <strong>Low 2</strong> sits against the first finger: C natural on
          the A string, F natural on the D string. You need it for C major and
          for G major on the upper two strings.
        </li>
      </ul>
      <Snippet
        bpm={72}
        label="High 2 (C sharp), then low 2 (C natural), on the A string"
        source={example("A4 B4 C#5 D5 | E5:h r:h | A4 B4 C5 D5 | E5:h r:h")}
      />

      <h2>One octave on two strings</h2>
      <p>
        A D major scale uses exactly the notes in the two diagrams above: open
        D, three fingers, open A, three fingers. Both strings use the same
        finger pattern, with a high second finger.
      </p>
      <Snippet
        bpm={72}
        label="D major: D string 0 1 2 3, then A string 0 1 2 3"
        source={example(
          "D4 E4 F#4 G4 | A4 B4 C#5 D5 | D5 C#5 B4 A4 | G4 F#4 E4 D4",
          { fifths: 2 },
        )}
      />

      <h2>Reading at the instrument</h2>
      <ol>
        <li>
          Look at the key signature and decide where your second finger goes
          on each string.
        </li>
        <li>Look at the time signature and count one empty bar.</li>
        <li>
          Find the first note: which string, which finger. After that, read
          the <em>shape</em> of the line. A step up is the next finger; a skip
          from line to line misses a finger out; a jump of five notes is the
          same finger on the next string.
        </li>
        <li>Keep your eyes on the page, not on your hand.</li>
      </ol>

      <h2>Higher positions</h2>
      <p>
        Notes above the B on the E string are reached by sliding the whole
        hand up the neck into third position and beyond. The reading does not
        change; only the fingering does. The Easy and Beginner tunes here stay
        in first position.
      </p>

      <h2>Try it</h2>
      <p>
        Start with the <Link href="/tune/scale-d-major-scale-1">D major
        scale</Link>, then{" "}
        <Link href="/tune/frere-jacques">Frère Jacques</Link>, which uses only
        the D and A strings. When that is comfortable,{" "}
        <Link href="/#first-tunes">pick any first tune</Link>.
      </p>
    </Lesson>
  );
}
