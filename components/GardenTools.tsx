/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import { toolPots } from "@/components/garden";

// ── "Tools I Grow With": one flower per tool, grouped in pots ──
// Edit the tools in components/garden.ts.

const FLOWERS = 3;

// How each stem leans (degrees) and how long it is (px), by the number of
// flowers in the pot, so the blooms fan out without covering each other.
const fans: Record<number, [number, number][]> = {
  3: [[-31.3, 131], [0, 180], [31.1, 135]],
  4: [[-39.9, 128], [-12.8, 180], [14.2, 188], [39.4, 129]],
  5: [[-41.9, 132], [-16.7, 188], [0, 108], [10.5, 197], [38.2, 142]],
  6: [[-40.7, 132], [-21, 195], [-1, 116], [2.2, 204], [23.7, 194], [40.4, 123]],
};

type StemStyle = CSSProperties & { "--a": string; "--l": string };

function stemStyle([angle, length]: [number, number]): StemStyle {
  return {
    "--a": `${angle}deg`,
    "--l": `${length}px`,
    // Shorter stems stand in front of taller ones.
    zIndex: 400 - length,
  };
}

export default function GardenTools() {
  return (
    <section className="tb2" id="tools">
      <div className="w2">
        <h2>Tools I Grow With</h2>
        <p>
          They help me take an idea from seed to something real. Hover or tap a
          flower to pull it out.
        </p>
        <ul className="tt">
          {toolPots.map((pot, potIndex) => (
            <li key={pot.label}>
              <div className="stg">
                <img
                  className="lv"
                  src={`/images/garden/tools-leaves-${(potIndex % 2) + 1}.webp`}
                  alt=""
                  loading="lazy"
                />
                <ul className="fls" aria-label={pot.label}>
                  {pot.tools.map((tool, index) => (
                    <li
                      key={tool.name}
                      tabIndex={0}
                      style={stemStyle(fans[pot.tools.length][index])}
                    >
                      <div className="ht">
                        <div className="mv">
                          <i className="stm" />
                          <div className="hdr">
                            <img
                              className="ptl"
                              src={`/images/garden/tools-flower-${((index * 2 + potIndex) % FLOWERS) + 1}.webp`}
                              alt=""
                              width={210}
                              height={210}
                              loading="lazy"
                            />
                            <img
                              className="lgo"
                              src={tool.icon}
                              alt=""
                              width={27}
                              height={27}
                              loading="lazy"
                            />
                            <em>{tool.name}</em>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <img
                  className="pb"
                  src="/images/garden/tools-pot.webp"
                  alt=""
                  width={288}
                  height={251}
                  loading="lazy"
                />
              </div>
              <h3>{pot.label}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
