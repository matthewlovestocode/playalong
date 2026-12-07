import type { Metadata } from "next";
import Link from "next/link";
import { Lesson } from "@/components/Lesson";
import Snippet from "@/components/Snippet";
import { example } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Bar lines, repeats and other signs",
  description:
    "Repeat signs, first and second endings, pickup bars, dynamics, slurs and bowing marks explained.",
};

export default function RoadMapLesson() {
  return (
    <Lesson
      slug="road-map"
      intro="You do not always read a page straight through from the first bar to the last. A few signs tell you where to go."
    >
      <h2>Bar lines</h2>
      <ul>
        <li>A single thin line separates one bar from the next.</li>
        <li>
          A <strong>double bar line</strong> (two thin lines) marks the end of
          a section.
        </li>
        <li>
          A thin line followed by a thick one is the <strong>final bar
          line</strong>: the piece ends here.
        </li>
      </ul>
      <p>
        Bars are often numbered at the start of each line, which is how
        musicians tell each other where to start: “from bar 9”.
      </p>

      <h2>Repeat signs</h2>
      <p>
        A final-looking bar line with <strong>two dots</strong> beside it is a
        repeat sign. When you reach the one with dots on its left, go back to
        the matching sign with dots on its right, or to the very beginning if
        there is none, and play that stretch once more. Then carry on.
      </p>
      <Snippet
        bpm={96}
        label="Four bars played twice, then an ending"
        source={example(
          "|: D4 F#4 A4 F#4 | G4 B4 A4:h | D5 C#5 B4 A4 | G4 E4 D4:h :| A4 F#4 D4:h",
          { fifths: 2 },
        )}
      />

      <h2>First and second endings</h2>
      <p>
        Sometimes the repeat should end differently the second time. A bracket
        marked <strong>1.</strong> covers the bars to play the first time
        only. On the repeat, skip them and jump straight to the bracket
        marked <strong>2.</strong>
      </p>
      <Snippet
        bpm={96}
        label="First time through bar 4, second time skip it and play bar 5"
        source={example(
          "|: G4 A4 B4 G4 | A4 B4 C5 A4 | B4 C5 D5 B4 | [1 A4:h D4:h :| [2 A4 F#4 G4:h",
          { fifths: 1 },
        )}
      />

      <h2>Pickup bars</h2>
      <p>
        Many tunes start before the first strong beat, with one or more
        lead-in notes: the “Hap-py” of “Happy Birthday”. Those notes form an
        incomplete bar at the start called a <strong>pickup</strong> (or
        upbeat, or anacrusis). The beats missing from it are usually taken
        off the very last bar, so the two add up to one whole bar.
      </p>
      <Snippet
        bpm={96}
        label="A tune in 3/4 that starts on beat 3"
        source={example(
          "D4:e D4:e | E4 D4 G4 | F#4:h D4:e D4:e | E4 D4 A4 | G4:h",
          { fifths: 1, time: [3, 4], pickup: 1 },
        )}
      />

      <h2>Going back: D.C., D.S., Fine and Coda</h2>
      <p>
        Printed music saves paper with a few Italian instructions. The tunes
        on this site write everything out in full, so you will not meet these
        here, but you will elsewhere.
      </p>
      <table>
        <thead>
          <tr>
            <th>Sign</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>D.C. (da capo)</td>
            <td>Go back to the beginning.</td>
          </tr>
          <tr>
            <td>D.S. (dal segno)</td>
            <td>Go back to the 𝄋 sign.</td>
          </tr>
          <tr>
            <td>Fine</td>
            <td>The end. After a D.C. or D.S., stop here.</td>
          </tr>
          <tr>
            <td>Coda (𝄌)</td>
            <td>
              A separate ending. “To Coda” means jump from here to the section
              marked with the coda sign.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        “D.C. al Fine” therefore means: return to the start and play until the
        word Fine. A minuet and trio works this way: minuet, trio, then the
        minuet again.
      </p>

      <h2>Loud and soft</h2>
      <p>
        Letters under the staff are <strong>dynamics</strong>: how loudly to
        play.
      </p>
      <table>
        <thead>
          <tr>
            <th>Mark</th>
            <th>Italian</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <em>pp</em>
            </td>
            <td>pianissimo</td>
            <td>Very soft</td>
          </tr>
          <tr>
            <td>
              <em>p</em>
            </td>
            <td>piano</td>
            <td>Soft</td>
          </tr>
          <tr>
            <td>
              <em>mp</em>, <em>mf</em>
            </td>
            <td>mezzo piano, mezzo forte</td>
            <td>Medium soft, medium loud</td>
          </tr>
          <tr>
            <td>
              <em>f</em>
            </td>
            <td>forte</td>
            <td>Loud</td>
          </tr>
          <tr>
            <td>
              <em>ff</em>
            </td>
            <td>fortissimo</td>
            <td>Very loud</td>
          </tr>
        </tbody>
      </table>
      <p>
        A long opening wedge (&lt;) or the word <em>crescendo</em> means get
        gradually louder; a closing wedge (&gt;) or <em>diminuendo</em> means
        get gradually softer.
      </p>

      <h2>Marks on the notes</h2>
      <ul>
        <li>
          A <strong>slur</strong> is a curved line over notes of{" "}
          <em>different</em> pitch. On the violin, play them all in one bow
          stroke. (The same curve between two notes of the <em>same</em> pitch
          is a tie.)
        </li>
        <li>
          A dot above or below a notehead is <strong>staccato</strong>: play
          the note short and detached. Do not confuse it with the dot{" "}
          <em>after</em> a note, which makes it longer.
        </li>
        <li>
          A small wedge (&gt;) over a note is an <strong>accent</strong>: give
          it extra weight.
        </li>
        <li>
          An arc over a dot is a <strong>fermata</strong>: hold the note
          longer than written.
        </li>
        <li>
          <em>tr</em> is a <strong>trill</strong>: alternate quickly with the
          note above.
        </li>
      </ul>

      <h2>Violin marks</h2>
      <ul>
        <li>
          <strong>⊓</strong> is a <strong>down-bow</strong>: pull the bow from
          the frog towards the tip. <strong>V</strong> is an{" "}
          <strong>up-bow</strong>: push from the tip towards the frog.
        </li>
        <li>
          Small numbers over notes are <strong>fingerings</strong>: 0 is an
          open string, 1 the index finger, up to 4 for the little finger.
        </li>
        <li>
          <em>pizz.</em> means pluck the string; <em>arco</em> means go back
          to the bow.
        </li>
      </ul>
      <p>
        This site shows the notes and rhythms only, so you are free to choose
        your own bowings and dynamics.
      </p>

      <h2>Try it</h2>
      <p>
        Follow the cursor through the repeats in the{" "}
        <Link href="/tune/petzold-minuet-in-g">Minuet in G</Link>, then through
        the first and second endings in{" "}
        <Link href="/tune/oh-susanna">Oh! Susanna</Link>.
      </p>
    </Lesson>
  );
}
