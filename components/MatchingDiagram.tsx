// ── How a compatibility score is calculated ──
// NP Companion's matching is reciprocal: to score User X against User Y, the
// system looks at who Y has already right-swiped and asks how similar X is to
// each of them. Three relationships, so three marks:
//
//   ink dashed   the compatibility score being calculated (the question)
//   chai solid   a right swipe Y has already made (the evidence)
//   grey dashed  the similarity between X and someone Y liked (the input)
//
// Only the evidence is in colour. The other two are neutral, so the one thing
// the reader should follow is the one thing that stands out.
//
// Drawn inline rather than dropped in as an image so it uses the site's own
// palette and type, and stays sharp at any width.
//
// Edit the COPY in components/projects.ts where the block is defined; the
// diagram itself is fixed, because its shape is the explanation.

// Palette, kept as literals because SVG strokes cannot read Tailwind classes.
const INK = "#1F1F1F";
const CHAI = "#E8995C";
const CHAI_SOFT = "#FBE6D2";
const SAND = "#E8DCC8";
const GREY = "#8C8375";

// The three people User Y has right-swiped, as x positions on the bottom row.
const LIKED_X = [140, 320, 500];
const TOP_Y = 80;
const BOTTOM_Y = 232;
const USER_X_POS = 150;
const USER_Y_POS = 490;

function Person({
  x,
  y,
  scale = 1,
  stroke,
  fill,
}: {
  x: number;
  y: number;
  scale?: number;
  stroke: string;
  fill: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle
        cx="0"
        cy="-20"
        r="13"
        fill={fill}
        stroke={stroke}
        strokeWidth="3"
      />
      <path
        d="M -22 22 C -22 3 -12 -4 0 -4 C 12 -4 22 3 22 22 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </g>
  );
}

function LegendRow({
  color,
  dashed,
  label,
}: {
  color: string;
  dashed: boolean;
  label: string;
}) {
  return (
    <li className="flex items-center gap-2.5">
      <svg aria-hidden viewBox="0 0 34 8" className="h-2 w-[34px] flex-none">
        <line
          x1="1"
          y1="4"
          x2="33"
          y2="4"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={dashed ? "6 5" : undefined}
        />
      </svg>
      <span className="text-sm text-ink/70">{label}</span>
    </li>
  );
}

export default function MatchingDiagram() {
  return (
    <figure className="mt-8">
      <div className="rounded-card border border-sand bg-cream-deep p-6 md:p-7">
        <p className="text-base font-extrabold text-ink md:text-lg">
          Calculating a Compatibility Score
        </p>

        <svg
          viewBox="0 0 640 310"
          className="mx-auto mt-4 h-auto w-full max-w-2xl"
          role="img"
          aria-label="User X and User Y sit above three other nurse practitioners. A solid arrow runs from User Y to each of the three, marking the people Y has right-swiped. A dashed line runs from User X to each of the same three, marking how similar X is to them. Those similarities add up to the dashed compatibility score between User X and User Y."
        >
          <defs>
            <marker
              id="np-arrow-chai"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill={CHAI} />
            </marker>
            <marker
              id="np-arrow-grey"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill={GREY} />
            </marker>
            <marker
              id="np-arrow-ink"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill={INK} />
            </marker>
          </defs>

          {/* ── The input: how similar User X is to each of them ── */}
          {LIKED_X.map((x) => (
            <line
              key={`similarity-${x}`}
              x1={USER_X_POS + 18}
              y1={TOP_Y + 22}
              x2={x}
              y2={BOTTOM_Y - 32}
              stroke={GREY}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="8 7"
              markerEnd="url(#np-arrow-grey)"
            />
          ))}

          {/* ── The evidence: everyone User Y has right-swiped ── */}
          {LIKED_X.map((x) => (
            <line
              key={`swipe-${x}`}
              x1={USER_Y_POS - 20}
              y1={TOP_Y + 22}
              x2={x + (x < USER_Y_POS ? 22 : 0)}
              y2={BOTTOM_Y - 32}
              stroke={CHAI}
              strokeWidth="2.5"
              strokeLinecap="round"
              markerEnd="url(#np-arrow-chai)"
            />
          ))}

          {/* ── The question: the score those similarities produce ── */}
          <line
            x1={USER_X_POS + 38}
            y1={TOP_Y - 10}
            x2={USER_Y_POS - 46}
            y2={TOP_Y - 10}
            stroke={INK}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="9 8"
            markerEnd="url(#np-arrow-ink)"
          />
          <text
            x={(USER_X_POS + USER_Y_POS) / 2}
            y={TOP_Y - 26}
            textAnchor="middle"
            fill={INK}
            fontSize="24"
            fontWeight="800"
          >
            ?
          </text>

          {/* ── The people ── */}
          <Person
            x={USER_X_POS}
            y={TOP_Y}
            scale={1.05}
            stroke={CHAI}
            fill={CHAI_SOFT}
          />
          <Person
            x={USER_Y_POS}
            y={TOP_Y}
            scale={1.05}
            stroke={CHAI}
            fill={CHAI_SOFT}
          />
          {LIKED_X.map((x) => (
            <Person
              key={`person-${x}`}
              x={x}
              y={BOTTOM_Y}
              scale={0.85}
              stroke={SAND}
              fill="#FFFFFF"
            />
          ))}

          <text
            x={USER_X_POS}
            y={TOP_Y - 48}
            textAnchor="middle"
            fill={INK}
            fontSize="17"
            fontWeight="700"
          >
            User X
          </text>
          <text
            x={USER_Y_POS}
            y={TOP_Y - 48}
            textAnchor="middle"
            fill={INK}
            fontSize="17"
            fontWeight="700"
          >
            User Y
          </text>

          {/* The row User Y already liked, bracketed and named so the arrows
              have something to land on. */}
          <path
            d={`M ${LIKED_X[0] - 30} ${BOTTOM_Y + 30} v 7 H ${LIKED_X[2] + 30} v -7`}
            fill="none"
            stroke={SAND}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x={(LIKED_X[0] + LIKED_X[2]) / 2}
            y={BOTTOM_Y + 60}
            textAnchor="middle"
            fill={INK}
            fillOpacity="0.6"
            fontSize="15"
          >
            NPs User Y has already liked
          </text>
        </svg>

        <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2 border-t border-sand pt-4">
          <LegendRow color={INK} dashed label="Compatibility Score" />
          <LegendRow color={CHAI} dashed={false} label="Right Swipe (Like)" />
          <LegendRow color={GREY} dashed label="Similarity Score" />
        </ul>
      </div>

      <figcaption className="mt-3 text-center text-sm italic text-ink/50">
        Compatibility runs in both directions: User X is scored against User Y
        by measuring how similar X is to the NPs that Y has already liked.
      </figcaption>
    </figure>
  );
}
