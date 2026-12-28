/* eslint-disable @next/next/no-img-element */
import { aboutHero } from "@/components/about";
import { journeyItems } from "@/components/JourneySection";

// ── "How I've Grown": each role on a stone, drifting past in a loop ──
// Edit the milestones in components/JourneySection.tsx.

const STONE_SHAPES = 5;

function Stones({ copy = false }: { copy?: boolean }) {
  // The second row only exists so the loop has no gap; readers skip it.
  let hidden: true | undefined;
  if (copy) {
    hidden = true;
  }
  return (
    <ul aria-hidden={hidden}>
      {journeyItems.map((stop, index) => (
        <li key={`${stop.org}-${stop.role}`}>
          <div className="sg">
            <img
              className="sn"
              src={`/images/garden/stone-step-${(index % STONE_SHAPES) + 1}.webp`}
              alt=""
              width={648}
              height={456}
              loading="lazy"
            />
            <div>
              {stop.logo && (
                <img src={stop.logo} alt="" width={50} height={50} loading="lazy" />
              )}
              <b>{stop.role}</b>
            </div>
          </div>
          <time>{stop.date}</time>
          <span>{stop.org}</span>
        </li>
      ))}
    </ul>
  );
}

export default function GardenJourney() {
  return (
    <section className="jr" id="journey">
      <img
        className="fill"
        src="/images/garden/wall-moss.webp"
        alt=""
        loading="lazy"
      />
      <div className="shade" aria-hidden="true" />
      <div className="hd2">
        <h2>How I’ve Grown</h2>
        <ul className="roles">
          {aboutHero.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </div>
      <div className="mqw" tabIndex={0} role="region" aria-label="Experience Timeline">
        <div className="mq">
          <Stones />
          <Stones copy />
        </div>
      </div>
    </section>
  );
}
