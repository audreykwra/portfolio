import MatchingDiagram from "@/components/MatchingDiagram";
import ProcessFlow from "@/components/ProcessFlow";
import ProcessFindings from "@/components/ProcessFindings";
import ProcessGroups from "@/components/ProcessGroups";
import ProcessImage from "@/components/ProcessImage";
import ProcessPictograms from "@/components/ProcessPictograms";
import ProcessNumberedCards from "@/components/ProcessNumberedCards";
import ProcessNumberedCompact from "@/components/ProcessNumberedCompact";
import ProcessNumberedSteps from "@/components/ProcessNumberedSteps";
import ProcessPoints from "@/components/ProcessPoints";
import ProcessSpecList from "@/components/ProcessSpecList";
import ProcessStatBoard from "@/components/ProcessStatBoard";
import ProcessTable from "@/components/ProcessTable";
import ProcessTimeline from "@/components/ProcessTimeline";
import SurveyInsights from "@/components/SurveyInsights";
import type { ResearchBlock } from "@/components/projects";

// ── One method block in the case-study format ──
// Orange subheading → bold black description → optional body title / bullets /
// paragraph → supporting image + caption. This is the shared "FullStory" look,
// reused for every research method and for single-block process sections.
//
// The body and the artwork are built separately so `splitImage` can sit them in
// two columns instead of stacking them. Without it the two render one after the
// other exactly as before.
//
// Edit the COPY in components/projects.ts, not here.

// Frame ratio for side-by-side images when a block doesn't name one. 4:3 suits
// the landscape artwork most pairs use; portrait pairs set `imageAspect`.
const DEFAULT_GRID_ASPECT = "4 / 3";

export default function ProcessMethodBlock({
  block,
}: {
  block: ResearchBlock;
}) {
  const stacked = block.imagesLayout === "stack";
  const split = block.splitImage === true;

  // Prose is held to a readable line length across the full column. In a split
  // block the column is already half the width, so the cap would only make the
  // text column narrower than the image beside it.
  const prose = split ? "" : "max-w-3xl";

  // Only the side-by-side layout needs a shared frame. A stacked image owns its
  // whole row, so nothing has to line up with it and it keeps its true shape.
  let gridAspect: string | undefined = block.imageAspect;
  if (!stacked && !gridAspect) {
    gridAspect = DEFAULT_GRID_ASPECT;
  }
  if (stacked) {
    gridAspect = undefined;
  }

  const body = (
    <>
      {/* optional normal-text paragraph under the bold description */}
      {block.intro && (
        <p
          className={`mt-4 text-base leading-relaxed text-ink/75 md:text-lg ${prose}`}
        >
          {block.intro}
        </p>
      )}

      {/* survey results drawn as animated meters, a diverging scale bar, and
          ranked bars. They sit directly under the lead-in so the numbers land
          first, and any bullets below them read as the conclusion drawn. */}
      {block.survey && block.survey.length > 0 && (
        <SurveyInsights panels={block.survey} />
      )}

      {/* optional bold lead-in above the bullets */}
      {block.bodyTitle && (
        <p className="mt-6 text-lg font-bold text-ink">{block.bodyTitle}</p>
      )}

      {/* bold lead-in above the pictogram rows */}
      {block.pictogramTitle && (
        <p className="mt-6 text-lg font-bold text-ink">
          {block.pictogramTitle}
        </p>
      )}

      {/* "4 of 5 users …" ratios drawn as people. Full column width, not the
          max-w-3xl the prose uses, so the tiles have room to sit in one row. */}
      {block.pictograms && block.pictograms.length > 0 && (
        <ProcessPictograms stats={block.pictograms} />
      )}

      {/* bullet insights */}
      {block.bullets && block.bullets.length > 0 && (
        <ul
          className={`${block.bodyTitle ? "mt-3" : "mt-6"} space-y-3 ${prose}`}
        >
          {block.bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex gap-3 text-base leading-relaxed text-ink/75 md:text-lg"
            >
              <span aria-hidden className="mt-1 text-chai">
                •
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {/* label / value rows — the same slot as the bullets, for facts that are
          a list of labels rather than sentences */}
      {block.specs && block.specs.length > 0 && (
        <ProcessSpecList specs={block.specs} />
      )}

      {/* validation figures as a scoreboard, above the paragraph that explains
          how they were reached */}
      {block.statBoard && <ProcessStatBoard board={block.statBoard} />}

      {/* a run of stops on one rail (the weeks of a longitudinal study), under
          its own plain heading so it reads as part of the block above it rather
          than as a new orange-kicker section */}
      {block.timelineTitle && (
        <p className="mt-8 text-lg font-bold text-ink">{block.timelineTitle}</p>
      )}
      {block.timelineText && (
        <p
          className={`mt-3 text-base leading-relaxed text-ink/75 md:text-lg ${prose}`}
        >
          {block.timelineText}
        </p>
      )}
      {block.timeline && block.timeline.length > 0 && (
        <ProcessTimeline stops={block.timeline} />
      )}

      {/* paragraph body. Prose is held to a readable measure, but a stat board
          spans the full column, so text explaining one is measured against
          those cards rather than against the rest of the copy. */}
      {block.bodyText && (
        <p
          className={`mt-6 text-base leading-relaxed text-ink/75 md:text-lg ${
            block.statBoard ? "" : prose
          }`}
        >
          {block.bodyText}
        </p>
      )}

      {/* optional bold lead-in above the numbered list */}
      {block.numberedTitle && (
        <p className="mt-8 text-lg font-bold text-ink">{block.numberedTitle}</p>
      )}

      {/* numbered list (e.g. diary study questions), or the same steps drawn as
          pills, oversized numerals, or a tight run when the block asks for it */}
      {block.numbered &&
        block.numbered.length > 0 &&
        block.numberedLayout === "cards" && (
          <ProcessNumberedCards items={block.numbered} />
        )}

      {block.numbered &&
        block.numbered.length > 0 &&
        block.numberedLayout === "steps" && (
          <ProcessNumberedSteps items={block.numbered} />
        )}

      {block.numbered &&
        block.numbered.length > 0 &&
        block.numberedLayout === "compact" && (
          <ProcessNumberedCompact items={block.numbered} />
        )}

      {block.numbered &&
        block.numbered.length > 0 &&
        block.numberedLayout !== "cards" &&
        block.numberedLayout !== "steps" &&
        block.numberedLayout !== "compact" && (
          <ol
            className={`mt-4 list-decimal space-y-4 pl-6 marker:font-bold marker:text-chai ${prose}`}
          >
            {block.numbered.map((item, i) => (
              <li
                key={i}
                className="pl-1 text-base leading-relaxed text-ink/75 md:text-lg"
              >
                <span className="font-bold text-ink">{item.text}</span>
                {item.note && (
                  <span className="mt-1 block italic text-ink/60">
                    {item.note}
                  </span>
                )}
              </li>
            ))}
          </ol>
        )}

      {/* optional bold lead-in above the title + paragraph points */}
      {block.pointsTitle && (
        <p className="mt-8 text-lg font-bold text-ink">{block.pointsTitle}</p>
      )}

      {/* what worked beside what did not, as one result */}
      {block.findings && block.findings.length > 0 && (
        <ProcessFindings panels={block.findings} />
      )}

      {/* a long list sorted into its few real directions */}
      {block.groups && block.groups.length > 0 && (
        <ProcessGroups groups={block.groups} />
      )}

      {/* steps that hand off to each other, in one card */}
      {block.flow && block.flow.length > 0 && (
        <ProcessFlow steps={block.flow} />
      )}

      {/* title + paragraph points (Key Findings, Priority Legend, lessons, …) */}
      {block.points && block.points.length > 0 && (
        <ProcessPoints
          points={block.points}
          layout={block.pointsLayout}
          collapsible={block.pointsCollapsible}
        />
      )}

      {/* comparison table (competitor analysis, usability testing, …).
          `tableAfterImage` moves it below the supporting image instead, for
          blocks where the image is the study setup and the table is its result. */}
      {block.table && !block.tableAfterImage && (
        <ProcessTable table={block.table} />
      )}

      {/* optional closing paragraph, shown after the points/table */}
      {block.closingText && (
        <p
          className={`mt-8 text-base leading-relaxed text-ink/75 md:text-lg ${prose}`}
        >
          {block.closingText}
        </p>
      )}
    </>
  );

  const media = (
    <>
      {/* a diagram drawn inline, where an image would have been */}
      {block.diagram === "matching-compatibility" && <MatchingDiagram />}

      {/* multiple images, each with its own caption.
          "grid" (default) sits them side by side inside identical frames: every
          image is centered in a box of the same `imageAspect` ratio, so a
          portrait board and a landscape one still render the same size with
          their captions on the same line. "stack" gives each its own
          full-width row at its natural proportions. */}
      {block.images && block.images.length > 0 && (
        <div
          className={
            block.imagesLayout === "stack"
              ? "mt-10 space-y-8"
              : "mt-10 grid items-stretch gap-6 sm:grid-cols-2"
          }
        >
          {block.images.map((img, i) => (
            <figure
              key={i}
              className={
                block.imagesLayout === "stack"
                  ? img.size === "small"
                    ? "mx-auto max-w-md"
                    : img.size === "medium"
                      ? "mx-auto max-w-2xl"
                      : ""
                  : "flex h-full flex-col"
              }
            >
              <ProcessImage src={img.src} alt={img.alt} aspect={gridAspect} />
              {img.caption && (
                <figcaption
                  className={`text-center text-sm italic text-ink/50 ${
                    block.imagesLayout === "stack" ? "mt-3" : "mt-auto pt-3"
                  }`}
                >
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {/* single supporting image + caption (shown below any gallery).
          `imageSize` narrows tall artwork so it doesn't dominate the page. In a
          split block the image is already in its own column, so it fills it. */}
      {block.image && (
        <figure
          className={
            split
              ? // a bare image fills its container, so a phone screenshot is
                // held to roughly device width here rather than in the component
                "mx-auto max-w-[300px]"
              : `mt-10 ${
                  block.imageSize === "small"
                    ? "mx-auto max-w-md"
                    : block.imageSize === "medium"
                      ? "mx-auto max-w-2xl"
                      : ""
                }`
          }
        >
          <ProcessImage
            src={block.image}
            alt={block.imageAlt}
            aspect={split && !block.imageBare ? "4 / 5" : undefined}
            bare={block.imageBare}
          />
          {block.caption && (
            <figcaption className="mt-3 text-center text-sm italic text-ink/50">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )}

      {/* the table, when it belongs under the image rather than above it */}
      {block.table && block.tableAfterImage && (
        <ProcessTable table={block.table} />
      )}
    </>
  );

  return (
    <div>
      {/* orange subheading — larger than the description. Sections that only
          carry a lead-in paragraph leave these empty, so both are skipped
          rather than rendering an empty heading and its margins. */}
      {block.subheading && (
        <p className="text-2xl font-extrabold text-chai md:text-3xl">
          {block.subheading}
        </p>
      )}

      {/* bold black description */}
      {block.description && (
        <h3
          className={`${
            block.subheading ? "mt-3" : ""
          } max-w-3xl text-lg font-bold leading-snug text-ink md:text-xl`}
        >
          {block.description}
        </h3>
      )}

      {split ? (
        <div className="mt-2 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div>{body}</div>
          <div>{media}</div>
        </div>
      ) : (
        <>
          {body}
          {media}
        </>
      )}
    </div>
  );
}
