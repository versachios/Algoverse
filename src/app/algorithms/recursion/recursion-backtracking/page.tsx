import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { recursionBacktracking } from "@/algorithms/recursion-backtracking";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/recursion-backtracking.mdx";

const entry = catalogue.find((c) => c.slug === "recursion")!;

export const metadata: Metadata = {
  title: "Quay lui N-Queens — Đệ quy | Algoverse",
  description:
    "Học đệ quy quay lui qua bài N-Queens: thử, kiểm tra, đi sâu và rút lại khi bí đường.",
};

export default function RecursionBacktrackingInGroupPage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary={entry.name}
      basePath="/algorithms/recursion"
      subLessons={entry.subLessons ?? []}
      activeSlug={recursionBacktracking.meta.slug}
      theory={null}
      active={{
        meta: recursionBacktracking.meta,
        theory: (
          <div className="max-w-3xl">
            <TheoryContent />
          </div>
        ),
        simulation: <AlgorithmWorkbench slug={recursionBacktracking.meta.slug} />,
      }}
    />
  );
}
