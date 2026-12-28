import ImpactCharts from "@/components/ImpactCharts";
import { Bullets, Points } from "@/components/GardenMethod";
import GardenFigure from "@/components/GardenFigure";
import type { ResultsSectionData } from "@/components/projects";

// ── The Results section for projects that set `resultsSection` ──
// Edit the COPY in components/projects.ts, not here.
export default function GardenResults({ data }: { data: ResultsSectionData }) {
  const decisions = data.decisions.map(({ title, description }) => ({
    title,
    text: description,
  }));

  return (
    <>
      <h3 className="cap">{data.decisionsTitle}</h3>
      <Points points={decisions} />

      {data.impactTitle && <h3 className="cap">{data.impactTitle}</h3>}
      {data.impactHeadline && (
        <div className="after">
          <p className="quote">{data.impactHeadline.text}</p>
          <p className="meta">{data.impactHeadline.meta}</p>
        </div>
      )}
      {data.impactText && <p className="after">{data.impactText}</p>}
      {data.impactChips && data.impactChips.length > 0 && (
        <ul className="chips after">
          {data.impactChips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
      )}
      {data.impactText2 && <p className="after">{data.impactText2}</p>}
      {data.impactBullets && data.impactBullets.length > 0 && (
        <div className="after">
          <Bullets items={data.impactBullets} />
        </div>
      )}
      {data.impactText3 && <p className="after">{data.impactText3}</p>}
      {data.impactCharts && data.impactCharts.length > 0 && (
        <div className="kit">
          <ImpactCharts
            charts={data.impactCharts}
            highlight={data.impactHighlight}
          />
        </div>
      )}
      {data.metrics && data.metrics.length > 0 && (
        <Points
          points={data.metrics.map((metric) => ({
            title: `${metric.value} ${metric.label}`,
            text: metric.supportingText,
          }))}
        />
      )}
      {data.image && (
        <div className="full">
          <GardenFigure src={data.image} alt={data.imageAlt ?? ""} />
        </div>
      )}
    </>
  );
}
