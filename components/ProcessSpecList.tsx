import type { ProcessSpec } from "@/components/projects";

// ── Label / value spec rows ──
// A tech stack or toolchain written as bullets makes every line restate its own
// label mid-sentence. Setting the labels in their own column lines them up and
// leaves the values as the only thing to read across.
//
// Below sm the two parts stack, because a 12rem label column would leave the
// values almost no room on a phone.
//
// Edit the COPY in components/projects.ts, not here.
export default function ProcessSpecList({ specs }: { specs: ProcessSpec[] }) {
  return (
    <dl className="mt-6 max-w-3xl">
      {specs.map((spec) => (
        <div
          key={spec.label}
          className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:gap-6"
        >
          <dt className="font-mono text-xs uppercase tracking-[0.18em] text-chai sm:w-48 sm:flex-none">
            {spec.label}
          </dt>
          <dd className="text-base leading-relaxed text-ink/80 md:text-lg">
            {spec.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
