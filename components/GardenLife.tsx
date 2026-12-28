/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { CSSProperties } from "react";
import { aboutHero, scrapbook, type ScrapbookPhoto } from "@/components/about";
import { lifePhotos } from "@/components/garden";

// ── "Life in Full Bloom": photo cards on the garden wall ──
// Edit the rows and captions in components/about.ts.

type CardStyle = CSSProperties & { "--r": number; "--f": number };

function pictureFor(photo: ScrapbookPhoto) {
  const name = photo.src.replace(/^.*\//, "").replace(/\.\w+$/, "");
  // A photo added later has no light copy yet, so it falls back to its original.
  return (
    lifePhotos[name] ?? { src: photo.src, width: 900, height: 900, alt: photo.alt }
  );
}

function ratioOf(photo: ScrapbookPhoto): number {
  const { width, height } = pictureFor(photo);
  return width / height;
}

// Cards in a row share its width by picture shape, so every picture in the row
// comes out the same height without being cropped. `--f` is the share within a
// pair, for the widths where a group of four breaks into two rows.
function cardStyle(photos: ScrapbookPhoto[], index: number): CardStyle {
  const ratio = ratioOf(photos[index]);
  let partner = index + 1;
  if (index % 2 === 1) {
    partner = index - 1;
  }
  let share = 1;
  if (photos[partner]) {
    share = ratio / (ratio + ratioOf(photos[partner]));
  }
  return { "--r": ratio, "--f": share, flex: `${ratio} 1 56px` };
}

export default function GardenLife() {
  return (
    <section className="life" id="life">
      <div className="bgc" aria-hidden="true">
        <img src="/images/garden/about-life-wall.webp" alt="" loading="lazy" />
        <img className="m u" src="/images/garden/about-hedge.webp" alt="" loading="lazy" />
        <img className="m" src="/images/garden/about-hedge.webp" alt="" loading="lazy" />
      </div>
      <div className="w">
        <h2>Life in Full Bloom</h2>
        {scrapbook.map(({ photos }) => (
          <ul className="ph" key={photos[0].src}>
            {photos.map((photo, index) => {
              const picture = pictureFor(photo);
              return (
                <li key={photo.src} style={cardStyle(photos, index)}>
                  <div className="pr">
                    <img
                      src={picture.src}
                      alt={picture.alt}
                      width={picture.width}
                      height={picture.height}
                      loading="lazy"
                    />
                    <span>{photo.caption}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        ))}
        <div className="bts">
          <Link className="btn" href="/work">
            {aboutHero.ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
