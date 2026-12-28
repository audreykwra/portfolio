import { projectImageSizes } from "@/components/projectImageSizes";

// A case-study picture, shown whole and at its own proportions.
export default function GardenFigure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const [width, height] = projectImageSizes[src] ?? [];
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
