import type { Metadata } from "next";
import Link from "next/link";
import { Lesson, StaffDiagram } from "@/components/Lesson";
import Snippet from "@/components/Snippet";
import { example } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "The staff and note names",
  description:
    "How to read notes on the treble staff: lines, spaces, ledger lines and the treble clef.",
};

export default function StaffLesson() {
  return (
    <Lesson
      slug="staff"
      intro="Sheet music is a graph. Left to right is time; up and down is pitch. Everything else is detail."
    >
      <h2>Five lines and four spaces</h2>
      <p>
        Music is written on a <strong>staff</strong> (or stave): five
        horizontal lines. A note is an oval placed either <em>on a line</em>,
        with the line running through its middle, or <em>in a space</em>{" "}
        between two lines. The higher the oval sits, the higher the note
        sounds. Stepping from a line to the next space, or from a space to the
        next line, moves you one note up or down.
      </p>

      <h2>Seven letters</h2>
      <p>
        Notes are named with the first seven letters of the alphabet: A, B, C,
        D, E, F, G. After G comes A again, eight notes higher than the last A.
        That distance is called an <strong>octave</strong>, and two notes an
        octave apart sound like the same note at different heights.
      </p>

      <h2>The treble clef</h2>
      <p>
        The curly sign at the start of every line is the{" "}
        <strong>treble clef</strong>, also called the G clef. Its curl wraps
        around the second line from the bottom and tells you that line is the
        note G. Every other note is counted from there. Violin music is always
        written in the treble clef.
      </p>
      <StaffDiagram
        caption="The notes on the five lines, from the bottom up"
        notes={[
          { pitch: "E4" },
          { pitch: "G4", accent: true },
          { pitch: "B4" },
          { pitch: "D5" },
          { pitch: "F5" },
        ]}
      />
      <p>
        A sentence helps you remember the lines:{" "}
        <strong>E</strong>very <strong>G</strong>ood <strong>B</strong>ird{" "}
        <strong>D</strong>oes <strong>F</strong>ly. The G line, shown in
        colour, is the one the clef points at.
      </p>
      <StaffDiagram
        caption="The notes in the four spaces, from the bottom up"
        notes={[
          { pitch: "F4" },
          { pitch: "A4" },
          { pitch: "C5" },
          { pitch: "E5" },
        ]}
      />
      <p>
        The spaces spell a word: <strong>FACE</strong>. Put lines and spaces
        together and the letters simply run in order.
      </p>
      <Snippet
        label="Every line and space in turn, from the bottom line to the top line"
        source={example("E4 F4 G4 A4 | B4 C5 D5 E5 | F5:w")}
      />

      <h2>Ledger lines</h2>
      <p>
        The violin can play lower and much higher than five lines can show.
        Notes beyond the staff get short extra lines of their own, called{" "}
        <strong>ledger lines</strong>. They work exactly like staff lines: keep
        counting letters, alternating line and space.
      </p>
      <StaffDiagram
        caption="Below the staff, down to the violin’s lowest note"
        notes={[
          { pitch: "G3", label: "G", accent: true },
          { pitch: "A3" },
          { pitch: "B3" },
          { pitch: "C4", label: "C" },
          { pitch: "D4" },
          { pitch: "E4" },
        ]}
      />
      <p>
        The C on one ledger line below the staff is <strong>middle C</strong>.
        The G two ledger lines down is the lowest note a violin has: its
        thickest string played open.
      </p>
      <StaffDiagram
        caption="Above the staff"
        notes={[
          { pitch: "F5" },
          { pitch: "G5" },
          { pitch: "A5" },
          { pitch: "B5" },
          { pitch: "C6" },
          { pitch: "D6" },
          { pitch: "E6" },
        ]}
      />

      <h2>Stems, flags and beams</h2>
      <p>
        Most notes have a vertical line attached, the <strong>stem</strong>.
        Whether it points up or down makes no difference to the sound; it is
        chosen to keep the page tidy, so notes high on the staff usually have
        stems pointing down. What is attached to the stem tells you how long
        the note lasts, which is the subject of the next lesson.
      </p>

      <h2>Try it</h2>
      <p>
        Open <Link href="/tune/scale-c-major-scale-1">a one-octave scale</Link>{" "}
        from the <Link href="/scales">Scales</Link> page, press Play, and say
        each letter aloud as the cursor reaches it.
      </p>
    </Lesson>
  );
}
