import type { Metadata } from "next";
import Link from "next/link";
import { Lesson } from "@/components/Lesson";
import Snippet from "@/components/Snippet";
import { example } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Rhythm: how long notes last",
  description:
    "Note values, rests, dotted notes, ties, time signatures and tempo, each with an example you can play.",
};

export default function RhythmLesson() {
  return (
    <Lesson
      slug="rhythm"
      intro="Where a note sits tells you which note to play. Its shape tells you how long to hold it."
    >
      <h2>The beat</h2>
      <p>
        Music has a steady pulse, the <strong>beat</strong>: the thing you tap
        your foot to. Note lengths are measured in beats, not in seconds, so
        the same page can be played slowly or quickly. The examples on this
        page click on every beat so you can hear the pulse under the notes.
      </p>

      <h2>Note values</h2>
      <p>Each shape lasts half as long as the one before it.</p>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Looks like</th>
            <th>Lasts</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Whole note (semibreve)</td>
            <td>Hollow oval, no stem</td>
            <td>4 beats</td>
          </tr>
          <tr>
            <td>Half note (minim)</td>
            <td>Hollow oval with a stem</td>
            <td>2 beats</td>
          </tr>
          <tr>
            <td>Quarter note (crotchet)</td>
            <td>Filled oval with a stem</td>
            <td>1 beat</td>
          </tr>
          <tr>
            <td>Eighth note (quaver)</td>
            <td>Filled, with one flag or beam</td>
            <td>½ beat</td>
          </tr>
          <tr>
            <td>Sixteenth note (semiquaver)</td>
            <td>Filled, with two flags or beams</td>
            <td>¼ beat</td>
          </tr>
        </tbody>
      </table>
      <Snippet
        metronome
        bpm={72}
        label="One bar each of whole, half, quarter, eighth and sixteenth notes"
        source={example(
          "A4:w | A4:h A4:h | A4 A4 A4 A4 | A4:e A4:e A4:e A4:e A4:e A4:e A4:e A4:e | " +
            "A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s A4:s | A4:w",
        )}
      />
      <p>
        A single eighth note has a curly <strong>flag</strong> on its stem.
        When several come in a row the flags are joined into a thick{" "}
        <strong>beam</strong>, usually grouping one beat’s worth of notes. It
        is the same rhythm; beams just make the beats easier to see.
      </p>

      <h2>Counting</h2>
      <p>
        Count the beats of each bar aloud: “1, 2, 3, 4”. For eighth notes say
        “1 and 2 and 3 and 4 and”, with a note on every word. For sixteenths,
        “1 e and a, 2 e and a”. If you can say a rhythm, you can play it.
      </p>

      <h2>Rests</h2>
      <p>
        Silence is written too. Every note value has a <strong>rest</strong>{" "}
        of the same length: the whole rest hangs under a line, the half rest
        sits on top of one, the quarter rest is a zigzag, and eighth and
        sixteenth rests are slanted strokes with one or two hooks. Count
        through rests exactly as you count through notes.
      </p>
      <Snippet
        metronome
        bpm={72}
        label="Notes and rests: play, rest, play, rest"
        source={example(
          "D5 r D5 r | D5:h r:h | D5:e r:e D5:e r:e D5 r | D5:w",
          { fifths: 2 },
        )}
      />

      <h2>Dots and ties</h2>
      <p>
        A <strong>dot</strong> after a note makes it half as long again. A
        dotted half note lasts 2 + 1 = 3 beats; a dotted quarter lasts 1 + ½ =
        1½ beats and is very often followed by a single eighth note to
        complete two beats.
      </p>
      <p>
        A <strong>tie</strong> is a curved line joining two notes of the same
        pitch. Play the first and keep holding through the second without
        sounding it again. Ties let a note last across a bar line.
      </p>
      <Snippet
        metronome
        bpm={72}
        label="A dotted half note, dotted quarters, and a note tied across the bar line"
        source={example(
          "D5:h. E5 | F#5:q. E5:e D5:q. E5:e | F#5:h~ F#5:h~ | F#5 E5 D5:h",
          { fifths: 2 },
        )}
      />

      <h2>Bars and time signatures</h2>
      <p>
        Vertical lines divide the staff into <strong>bars</strong> (or
        measures), each holding the same number of beats. The two numbers
        after the clef are the <strong>time signature</strong>. The top number
        says how many beats are in each bar; the bottom number says which note
        value counts as one beat (4 means a quarter note, 8 an eighth note).
      </p>
      <ul>
        <li>
          <strong>4/4</strong>: four quarter-note beats. The most common; a
          march or most pop songs.
        </li>
        <li>
          <strong>3/4</strong>: three quarter-note beats. A waltz or minuet:
          <em> one</em>-two-three.
        </li>
        <li>
          <strong>2/4</strong>: two quarter-note beats. Polkas and quick
          marches.
        </li>
        <li>
          <strong>6/8</strong>: six eighth notes, felt as two groups of three.
          A jig: <em>one</em>-two-three-<em>four</em>-five-six.
        </li>
      </ul>
      <p>The first beat of every bar is a little stronger than the others.</p>
      <Snippet
        metronome
        bpm={110}
        label="Three beats in a bar (3/4)"
        source={example("G4 B4 D5 | G5:h. | F#5 D5 A4 | G4:h.", {
          fifths: 1,
          time: [3, 4],
        })}
      />
      <Snippet
        metronome
        bpm={150}
        label="Six eighth notes in a bar, in two groups of three (6/8)"
        source={example(
          "D5:e E5:e F#5:e A5:e F#5:e D5:e | E5:q. A4:q. | D5:e E5:e F#5:e G5:e F#5:e E5:e | D5:h.",
          { fifths: 2, time: [6, 8] },
        )}
      />

      <h2>Triplets</h2>
      <p>
        A small “3” over a group of three notes is a <strong>triplet</strong>:
        three notes squeezed evenly into the time of two. Three triplet
        eighths fill one beat.
      </p>
      <Snippet
        metronome
        bpm={72}
        label="Two eighths to a beat, then three triplet eighths to a beat"
        source={example(
          "A4:e B4:e C#5:e D5:e E5:e3 D5:e3 C#5:e3 B4:e3 C#5:e3 D5:e3 | E5:w",
          { fifths: 3 },
        )}
      />

      <h2>Tempo</h2>
      <p>
        How fast the beat goes is the <strong>tempo</strong>, written above the
        first bar as a note and a number: ♩ = 96 means 96 quarter-note beats
        per minute (bpm). Older music uses Italian words instead, such as
        Adagio (slow), Andante (walking pace), Allegro (lively) and Presto
        (very fast). On this site the tempo slider overrides whatever is
        written, so start slow.
      </p>

      <h2>Try it</h2>
      <p>
        Open <Link href="/tune/twinkle-twinkle-little-star">Twinkle, Twinkle</Link>,
        switch the metronome on, and clap the rhythm while counting “1, 2, 3,
        4”. Then try the dotted rhythm in{" "}
        <Link href="/tune/ode-to-joy">Ode to Joy</Link>.
      </p>
    </Lesson>
  );
}
