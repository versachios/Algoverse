import type { ReactNode } from "react";
import type { AlgorithmMeta } from "@/algorithms/types";
import { groupLabel } from "@/algorithms/catalogue";
import { Footer } from "@/components/Footer";
import { LessonUtilityButtons, TheorySimTabs } from "@/components/LessonChrome";

export function AlgorithmPageShell({
  meta,
  theory,
  simulation,
}: {
  meta: AlgorithmMeta;
  theory: ReactNode;
  simulation: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl w-full px-4 md:px-6 py-8 flex flex-col gap-6">
      <LessonUtilityButtons slug={meta.slug} />

      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[var(--color-muted)]">
          <span>{groupLabel(meta.group)}</span>
          <span aria-hidden="true">·</span>
          <span>{meta.level}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[var(--color-signal-amber)]">
            chế độ: {meta.renderMode}
          </span>
        </div>
        <h1 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-[var(--color-text)]">
          {meta.name}
        </h1>
        <p className="text-[var(--color-muted)] max-w-2xl text-sm md:text-base">
          {meta.summary}
        </p>
      </header>

      <TheorySimTabs theory={theory} simulation={simulation} />

      <Footer />
    </div>
  );
}
