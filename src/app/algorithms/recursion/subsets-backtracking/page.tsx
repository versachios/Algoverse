import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { subsetsBacktracking } from "@/algorithms/subsets-backtracking";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/subsets-backtracking.mdx";

const entry = catalogue.find((c) => c.slug === "recursion")!;

export const metadata: Metadata = {
  title: "Sinh tập con (Quay lui) — Đệ quy | Algoverse",
  description:
    "Trực quan hóa thuật toán Quay lui sinh mọi tập con qua 3 bước Chọn — Đi sâu — Hoàn tác trên ngăn xếp.",
};

export default function SubsetsBacktrackingPage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary={entry.name}
      basePath="/algorithms/recursion"
      subLessons={entry.subLessons ?? []}
      activeSlug={subsetsBacktracking.meta.slug}
      theory={null}
      active={{
        meta: subsetsBacktracking.meta,
        theory: (
          <div className="max-w-3xl">
            <TheoryContent />
          </div>
        ),
        simulation: <AlgorithmWorkbench slug={subsetsBacktracking.meta.slug} />,
      }}
    />
  );
}
