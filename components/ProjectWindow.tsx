/* eslint-disable @next/next/no-img-element */
import { doorPictures } from "@/components/garden";

// A project picture seen through a stone window. Frame 5 is the large one at the
// top of a project page, frame 2 the one beside the next project.
export default function ProjectWindow({
  slug,
  alt,
  frame,
  lazy = true,
}: {
  slug: string;
  alt: string;
  frame: 2 | 5;
  lazy?: boolean;
}) {
  const picture = doorPictures[slug];
  let loading: "eager" | "lazy" = "eager";
  if (lazy) {
    loading = "lazy";
  }
  return (
    <div className="bay">
      {picture && (
        <img
          className="pic"
          src={picture.src}
          alt={alt}
          width={picture.width}
          height={picture.height}
          loading={loading}
          style={{
            background: picture.background,
            objectPosition: picture.position,
          }}
        />
      )}
      <img
        className="fr"
        src={`/images/garden/window-stone-frame-${frame}.webp`}
        alt=""
        width={1000}
        height={676}
        loading={loading}
      />
    </div>
  );
}
