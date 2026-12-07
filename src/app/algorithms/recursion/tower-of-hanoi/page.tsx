import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { towerOfHanoi } from "@/algorithms/tower-of-hanoi";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/tower-of-hanoi.mdx";

const entry = catalogue.find((c) => c.slug === "recursion")!;

export const metadata: Metadata = {
  title: "Tháp Hà Nội (Tower of Hanoi) — Đệ quy | Algoverse",
  description:
    "Hiểu đệ quy qua bài Tháp Hà Nội: công thức 2^n − 1 bước và mô phỏng 3D từng lần nhấc, dời, thả đĩa.",
};

export default function TowerOfHanoiInGroupPage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary={entry.name}
      basePath="/algorithms/recursion"
      subLessons={entry.subLessons ?? []}
      activeSlug={towerOfHanoi.meta.slug}
      theory={null}
      active={{
        meta: towerOfHanoi.meta,
        theory: (
          <div className="max-w-3xl">
            <TheoryContent />
          </div>
        ),
        simulation: <AlgorithmWorkbench slug={towerOfHanoi.meta.slug} />,
      }}
    />
  );
}
