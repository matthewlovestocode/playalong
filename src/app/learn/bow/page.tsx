import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Lesson } from "@/components/Lesson";

export const metadata: Metadata = {
  title: "Holding the bow",
  description:
    "How to hold a violin bow: where the thumb and each finger go, with a photograph and a labelled diagram.",
};

/** Where each finger touches the bow, as [label, x of the contact point]. */
const FINGERS: { label: string; x: number; row: 0 | 1 }[] = [
  { label: "Little finger", x: 100, row: 0 },
  { label: "Ring finger", x: 160, row: 1 },
  { label: "Middle finger", x: 256, row: 0 },
  { label: "Index finger", x: 312, row: 1 },
];

function BowDiagram() {
  return (
    <figure className="rounded-xl border border-line bg-white p-3 shadow-sm">
      <div className="overflow-x-auto">
        <svg
          role="img"
          aria-label="Side view of the frog end of a bow. The little finger sits on top of the stick near the screw, the ring and middle fingers drape over the frog, the index finger rests on the grip, and the bent thumb touches the underside of the stick between the frog and the grip."
          viewBox="0 0 640 250"
          width={640}
          height={250}
          className="max-w-none"
          fontSize={13}
        >
          <rect x={50} y={125} width={24} height={18} rx={3} fill="var(--line)" stroke="var(--ink)" strokeWidth={0.75} />
          <rect x={74} y={130} width={556} height={8} rx={2} fill="#8a4b2a" />
          <rect x={100} y={138} width={140} height={56} rx={4} fill="var(--ink)" />
          <rect x={252} y={127} width={78} height={14} rx={3} fill="var(--muted)" />
          <line x1={240} y1={188} x2={630} y2={188} stroke="var(--muted)" strokeWidth={2} />
          <text x={170} y={171} textAnchor="middle" fill="var(--paper)" fontWeight={600}>
            Frog
          </text>
          <text x={62} y={162} textAnchor="middle" fill="var(--muted)">
            Screw
          </text>
          <text x={291} y={222} textAnchor="middle" fill="var(--muted)">
            Grip
          </text>
          <line x1={291} y1={209} x2={291} y2={144} stroke="var(--muted)" strokeWidth={0.75} strokeDasharray="3 3" />
          <text x={540} y={120} textAnchor="middle" fill="var(--muted)">
            Stick, toward the tip
          </text>
          <text x={540} y={210} textAnchor="middle" fill="var(--muted)">
            Hair
          </text>
          {FINGERS.map((finger) => {
            const x = finger.x - 10;
            const labelY = finger.row === 0 ? 44 : 76;
            return (
              <g key={finger.label}>
                <line x1={x} y1={labelY + 8} x2={x} y2={120} stroke="var(--accent)" strokeWidth={0.75} strokeDasharray="3 3" />
                <circle cx={x} cy={finger.label === "Index finger" ? 126 : 129} r={7} fill="var(--accent)" />
                <text x={x} y={labelY} textAnchor="middle" fontWeight={600} fill="var(--ink)">
                  {finger.label}
                </text>
              </g>
            );
          })}
          <line x1={252} y1={150} x2={362} y2={164} stroke="var(--accent)" strokeWidth={0.75} strokeDasharray="3 3" />
          <circle cx={246} cy={146} r={7} fill="var(--accent)" />
          <text x={368} y={168} fontWeight={600} fill="var(--ink)">
            Thumb, bent, under the stick
          </text>
        </svg>
      </div>
      <figcaption className="mt-1 text-sm text-muted">
        The frog end of the bow from the side, with the five points of contact
      </figcaption>
    </figure>
  );
}

export default function BowLesson() {
  return (
    <Lesson
      slug="bow"
      intro="The left hand chooses the notes; the right hand makes the sound. A relaxed, balanced bow hold is what makes a good tone possible."
    >
      <h2>The parts you hold</h2>
      <p>
        You hold the bow at the <strong>frog</strong>, the dark block at the
        heavy end where the hair is attached. Next to it on the stick is the{" "}
        <strong>grip</strong>, a short wrapping of leather and wire. The{" "}
        <strong>screw</strong> at the very end tightens the hair before you
        play and loosens it afterwards. Hold the wood, never the hair: the oil
        from your skin stops it gripping the string.
      </p>

      <h2>Where the fingers go</h2>
      <BowDiagram />
      <ul>
        <li>
          <strong>Thumb:</strong> bent outward at the knuckle, its tip
          touching the underside of the stick just where the frog ends. A
          straight, locked thumb is the most common beginner fault, and it
          stiffens the whole hand.
        </li>
        <li>
          <strong>Middle finger:</strong> draped over the stick directly
          opposite the thumb. These two form the pivot the bow balances on.
        </li>
        <li>
          <strong>Ring finger:</strong> beside the middle finger, hanging down
          over the side of the frog.
        </li>
        <li>
          <strong>Index finger:</strong> resting on the grip around its middle
          joint, leaning a little toward the tip. It passes the weight of your
          arm into the string.
        </li>
        <li>
          <strong>Little finger:</strong> curved, with its tip standing on top
          of the stick. It balances the weight of the bow when you play near
          the frog.
        </li>
      </ul>

      <h2>The shape of the hand</h2>
      <figure className="rounded-xl border border-line bg-white p-3 shadow-sm">
        <Image
          src="/learn/bow-hold.jpg"
          alt="The back of a right hand holding a violin bow: the fingers are curved and drape over the stick, with small gaps between them."
          width={700}
          height={563}
          unoptimized
          className="h-auto w-full max-w-md rounded-lg"
        />
        <figcaption className="mt-2 text-sm text-muted">
          The bow hand seen from the back. Photo:{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Right_hand_position_on_bow.jpg"
            rel="noreferrer"
          >
            Martin Morgenstern, Wikimedia Commons
          </a>
          , licensed{" "}
          <a
            href="https://creativecommons.org/licenses/by-sa/3.0/"
            rel="noreferrer"
          >
            CC BY-SA 3.0
          </a>
          .
        </figcaption>
      </figure>
      <ul>
        <li>
          Every finger is <strong>curved</strong>, as if the hand were holding
          a small ball. Nothing is straight or stiff.
        </li>
        <li>
          The fingers <strong>drape over</strong> the stick rather than
          gripping it with their tips, and sit a little apart from each
          other.
        </li>
        <li>
          The hand <strong>leans slightly</strong> toward the index finger, so
          the knuckles slope down toward the tip of the bow.
        </li>
        <li>
          The wrist and the back of the hand are loose. You should be able to
          wiggle each finger without dropping the bow.
        </li>
      </ul>

      <h2>Finding it step by step</h2>
      <ol>
        <li>
          Let your right arm hang by your side and shake the hand loose. Look
          at the shape it falls into: that relaxed curve is the bow hold.
        </li>
        <li>
          Hold the bow in the middle with your left hand, hair facing down.
        </li>
        <li>
          Touch the tip of your bent right thumb to the tip of your middle
          finger, making a ring. Open the ring just enough to slip the stick
          in, with the thumb landing where the frog ends.
        </li>
        <li>Let the ring finger fall next to the middle finger, over the frog.</li>
        <li>Lay the index finger on the grip.</li>
        <li>Stand the curved little finger on top of the stick.</li>
        <li>
          Take your left hand away. Hold the bow level for a few seconds, then
          rest. Squeeze only as hard as you need to stop it falling.
        </li>
      </ol>

      <h2>Check yourself</h2>
      <ul>
        <li>Is the thumb bent? Is the little finger curved, not locked straight?</li>
        <li>Are the shoulder and the wrist relaxed?</li>
        <li>
          Could someone slide the bow out of your hand with a gentle pull? They
          should be able to.
        </li>
      </ul>
      <p>
        The hold will feel unsteady for the first weeks. That is normal:
        strength in the little finger comes with practice, not with gripping
        harder. A teacher, even for a lesson or two, is the quickest way to
        get this right, because you cannot see your own hand from outside.
      </p>

      <h2>Try it</h2>
      <p>
        Play long, slow notes on the{" "}
        <Link href="/learn/violin">open strings</Link>, four beats down-bow
        and four beats up-bow, watching your hand in a mirror. Then play the{" "}
        <Link href="/tune/scale-d-major-scale-1">D major scale</Link> with the
        tempo turned right down.
      </p>
    </Lesson>
  );
}
