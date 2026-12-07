import type { ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";
import type { AlgorithmMeta } from "@/algorithms/types";
import type { SubLesson } from "@/algorithms/catalogue";
import { groupLabel } from "@/algorithms/catalogue";
import { Footer } from "@/components/Footer";
import { LessonUtilityButtons, TheorySimTabs } from "@/components/LessonChrome";

export function LessonGroupShell({
  group,
  title,
  summary,
  basePath,
  subLessons,
  activeSlug,
  theory,
  active,
}: {
  group: string;
  title: string;
  summary: string;
  basePath: string;
  subLessons: SubLesson[];
  activeSlug: string | null;
  theory: ReactNode;
  active?: { meta: AlgorithmMeta; theory: ReactNode; simulation: ReactNode };
}) {
  const firstReady = subLessons.find((s) => s.ready);

  return (
    <div className="mx-auto max-w-6xl w-full px-4 md:px-6 py-8 flex flex-col gap-6">
      <LessonUtilityButtons
        slug={active?.meta.slug}
        groupHref={activeSlug ? basePath : undefined}
      />

      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[var(--color-muted)]">
          <span>{groupLabel(group)}</span>
          {active && (
            <>
              <span aria-hidden="true">·</span>
              <span>{active.meta.level}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--color-signal-amber)]">
                chế độ: {active.meta.renderMode}
              </span>
            </>
          )}
        </div>
        <h1 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-[var(--color-text)]">
          {title}
          {active && (
            <span className="text-[var(--color-muted)] font-normal">
              {" "}
              — {active.meta.name}
            </span>
          )}
        </h1>
        <p className="text-[var(--color-muted)] max-w-2xl text-sm md:text-base">
          {active ? active.meta.summary : summary}
        </p>
      </header>

      <div className="grid lg:grid-cols-[1fr_240px] gap-6 items-start">
        <div className="min-w-0">
          {active ? (
            <TheorySimTabs theory={active.theory} simulation={active.simulation} />
          ) : (
            <div className="flex flex-col gap-6">
              {firstReady && (
                <div className="blueprint-frame rounded-md p-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm text-[var(--color-text)]">
                    Chọn một dạng con để mở trình mô phỏng trực quan và mã nguồn C++ từng dòng:
                  </span>
                  <Link
                    href={`${basePath}/${firstReady.slug}`}
                    className="control-btn !border-[var(--color-signal-amber)] !text-[var(--color-signal-amber)]"
                  >
                    Mở {firstReady.name} →
                  </Link>
                </div>
              )}
              {theory}
            </div>
          )}
        </div>

        <aside className="flex flex-col gap-2 lg:sticky lg:top-6">
          <div className="text-xs font-mono-tech text-[var(--color-muted)] px-1 pb-1">
            Các dạng trong nhóm
          </div>
          {subLessons.map((sl) => {
            const isActive = sl.slug === activeSlug;
            const content = (
              <div
                className={clsx(
                  "blueprint-frame rounded-md px-3.5 py-2.5 text-sm transition-colors",
                  sl.ready ? "cursor-pointer hover:border-[var(--color-signal-amber)]" : "opacity-50",
                  isActive &&
                    "!border-[var(--color-signal-amber)] text-[var(--color-signal-amber)] font-medium bg-[var(--color-panel-raised)]"
                )}
              >
                {sl.name}
                {!sl.ready && (
                  <span className="block text-[10px] text-[var(--color-muted)] font-mono-tech uppercase tracking-widest mt-0.5">
                    sắp ra mắt
                  </span>
                )}
              </div>
            );
            return sl.ready ? (
              <Link key={sl.slug} href={`${basePath}/${sl.slug}`}>
                {content}
              </Link>
            ) : (
              <div key={sl.slug}>{content}</div>
            );
          })}
        </aside>
      </div>

      <Footer />
    </div>
  );
}
