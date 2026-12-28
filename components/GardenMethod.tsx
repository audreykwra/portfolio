import type { ReactNode } from "react";
import GardenFigure from "@/components/GardenFigure";
import GardenTable from "@/components/GardenTable";
import MatchingDiagram from "@/components/MatchingDiagram";
import ProcessFindings from "@/components/ProcessFindings";
import ProcessFlow from "@/components/ProcessFlow";
import ProcessGroups from "@/components/ProcessGroups";
import ProcessNumberedCards from "@/components/ProcessNumberedCards";
import ProcessNumberedCompact from "@/components/ProcessNumberedCompact";
import ProcessNumberedSteps from "@/components/ProcessNumberedSteps";
import ProcessPictograms from "@/components/ProcessPictograms";
import ProcessSpecList from "@/components/ProcessSpecList";
import ProcessStatBoard from "@/components/ProcessStatBoard";
import ProcessTimeline from "@/components/ProcessTimeline";
import SurveyInsights from "@/components/SurveyInsights";
import { projectImageSizes } from "@/components/projectImageSizes";
import type { ProcessPoint, ResearchBlock } from "@/components/projects";

// ── One method of a case study (User Interviews, Wireframing, ...) ──
// Headings, prose, pictures, tables and findings follow the PathPal reference
// page. Charts and diagrams come from the shared Process* components, wrapped in
// `.kit`, which carries the garden colours (see app/garden.css).
//
// Edit the COPY in components/projects.ts, not here.

// Wider and larger than this, a picture is a board of small text that needs the
// full page width to stay readable.
const BOARD_WIDTH = 1900;
const BOARD_RATIO = 1.15;

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="dots">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// Chooses columns so that no row ends with one item on its own: two and four go
// in pairs, five as two then three, and three and six in threes.
export function columnsFor(count: number): string {
  if (count === 2 || count === 4) {
    return "tri f";
  }
  if (count === 5) {
    return "tri five";
  }
  return "tri";
}

export function Points({ points }: { points: Pick<ProcessPoint, "title" | "text">[] }) {
  return (
    <div className={columnsFor(points.length)}>
      {points.map((point) => (
        <div key={point.title}>
          <h3>{point.title}</h3>
          <p>{point.text}</p>
        </div>
      ))}
    </div>
  );
}

function Numbered({ block }: { block: ResearchBlock }) {
  const items = block.numbered;
  if (!items || items.length === 0) {
    return null;
  }
  if (block.numberedLayout === "cards") {
    return <ProcessNumberedCards items={items} />;
  }
  if (block.numberedLayout === "steps") {
    return <ProcessNumberedSteps items={items} />;
  }
  if (block.numberedLayout === "compact") {
    return <ProcessNumberedCompact items={items} />;
  }
  return (
    <ol className="max-w-3xl list-decimal space-y-4 pl-6 marker:font-bold marker:text-chai">
      {items.map((item) => (
        <li key={item.text} className="pl-1">
          <b>{item.text}</b>
          {item.note && <span className="mt-1 block">{item.note}</span>}
        </li>
      ))}
    </ol>
  );
}

function Kit({ children }: { children: ReactNode }) {
  return <div className="kit">{children}</div>;
}

function isBoard(src: string): boolean {
  const size = projectImageSizes[src];
  if (!size) {
    return false;
  }
  const [width, height] = size;
  return width >= BOARD_WIDTH && width / height >= BOARD_RATIO;
}

// Everything short enough to sit under the heading, in the order it is written.
// Bullets that conclude a survey, and text that explains a stat board, wait until
// after the figures they are about.
function Prose({ block }: { block: ResearchBlock }) {
  const hasSurvey = Boolean(block.survey && block.survey.length > 0);
  return (
    <>
      {block.description && <p>{block.description}</p>}
      {block.intro && <p>{block.intro}</p>}
      {!hasSurvey && <BulletGroup block={block} />}
      {block.bodyText && !block.statBoard && !block.specs && !hasSurvey && (
        <p>{block.bodyText}</p>
      )}
    </>
  );
}

function BulletGroup({ block }: { block: ResearchBlock }) {
  return (
    <>
      {block.bodyTitle && <p className="lb">{block.bodyTitle}</p>}
      {block.bullets && block.bullets.length > 0 && (
        <Bullets items={block.bullets} />
      )}
    </>
  );
}

// `stepMark` is the numbered flower for a method that a stone on the path leads to.
export default function GardenMethod({
  block,
  id,
  stepMark,
  half = false,
}: {
  block: ResearchBlock;
  id: string;
  stepMark?: ReactNode;
  half?: boolean;
}) {
  const hasSurvey = Boolean(block.survey && block.survey.length > 0);
  const lateText = Boolean(
    block.bodyText && (block.statBoard || block.specs || hasSurvey),
  );
  const hasTable = Boolean(block.table);
  const beside =
    Boolean(block.image) &&
    (half || Boolean(block.splitImage) || (!isBoard(block.image) && !block.specs && !hasTable));

  let heading: ReactNode = null;
  if (block.subheading && !stepMark) {
    heading = <h3>{block.subheading}</h3>;
  }

  let intro: ReactNode = null;
  if (beside) {
    let className = "sub";
    if (block.imageBare) {
      className = "sub phone";
    }
    intro = (
      <div className={className}>
        <div className="tx">
          {heading}
          <Prose block={block} />
          {block.splitImage && (
            <Kit>
              <Numbered block={block} />
            </Kit>
          )}
        </div>
        <GardenFigure
          src={block.image}
          alt={block.imageAlt}
          caption={block.caption}
        />
      </div>
    );
  } else if (block.subheading || block.description) {
    if (stepMark) {
      intro = (
        <div className="bd in">
          <Prose block={block} />
        </div>
      );
    } else {
      intro = (
        <div className="sub">
          <div className="tx">{heading}</div>
          <div className="bd">
            <Prose block={block} />
          </div>
        </div>
      );
    }
  }

  return (
    <div id={id}>
      {stepMark && (
        <div className="hh">
          {stepMark}
          <h3 className="step">{block.subheading}</h3>
        </div>
      )}
      {intro}

      {block.survey && hasSurvey && (
        <Kit>
          <SurveyInsights panels={block.survey} />
        </Kit>
      )}
      {hasSurvey && (block.bodyTitle || block.bullets) && (
        <div className="after bd">
          <BulletGroup block={block} />
        </div>
      )}
      {block.pictogramTitle && (
        <p className="after lb">{block.pictogramTitle}</p>
      )}
      {block.pictograms && block.pictograms.length > 0 && (
        <Kit>
          <ProcessPictograms stats={block.pictograms} />
        </Kit>
      )}
      {block.specs && block.specs.length > 0 && (
        <Kit>
          <ProcessSpecList specs={block.specs} />
        </Kit>
      )}
      {block.statBoard && (
        <Kit>
          <ProcessStatBoard board={block.statBoard} />
        </Kit>
      )}
      {(block.timelineTitle || block.timelineText) && (
        <div className="after bd">
          {block.timelineTitle && <p className="lb">{block.timelineTitle}</p>}
          {block.timelineText && <p>{block.timelineText}</p>}
        </div>
      )}
      {block.timeline && block.timeline.length > 0 && (
        <Kit>
          <ProcessTimeline stops={block.timeline} />
        </Kit>
      )}
      {lateText && <p className="after">{block.bodyText}</p>}
      {block.numberedTitle && <p className="after lb">{block.numberedTitle}</p>}
      {block.numbered && !block.splitImage && (
        <Kit>
          <Numbered block={block} />
        </Kit>
      )}
      {block.pointsTitle && <p className="after lb">{block.pointsTitle}</p>}
      {block.findings && block.findings.length > 0 && (
        <Kit>
          <ProcessFindings panels={block.findings} />
        </Kit>
      )}
      {block.groups && block.groups.length > 0 && (
        <Kit>
          <ProcessGroups groups={block.groups} />
        </Kit>
      )}
      {block.flow && block.flow.length > 0 && (
        <Kit>
          <ProcessFlow steps={block.flow} />
        </Kit>
      )}
      {block.points && block.points.length > 0 && (
        <Points points={block.points} />
      )}
      {block.table && !block.tableAfterImage && (
        <GardenTable table={block.table} label={block.subheading} />
      )}
      {block.closingText && <p className="after">{block.closingText}</p>}

      {block.diagram === "matching-compatibility" && (
        <Kit>
          <MatchingDiagram />
        </Kit>
      )}
      {block.images && block.images.length > 0 && (
        <div className="shots">
          {block.images.map((image) => (
            <GardenFigure key={image.src} {...image} />
          ))}
        </div>
      )}
      {block.image && !beside && (
        <div className="full">
          <GardenFigure
            src={block.image}
            alt={block.imageAlt}
            caption={block.caption}
          />
        </div>
      )}
      {block.table && block.tableAfterImage && (
        <GardenTable table={block.table} label={block.subheading} />
      )}
    </div>
  );
}
