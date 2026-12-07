import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { stackAlgo } from "@/algorithms/stack";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/stack.mdx";

const entry = catalogue.find((c) => c.slug === "stack-queue-linked-list")!;

export const metadata: Metadata = {
  title: "Stack (LIFO) — Lý thuyết & Mô phỏng trực quan | Algoverse",
  description:
    "Học cấu trúc dữ liệu Stack (ngăn xếp LIFO) qua lý thuyết, ứng dụng Monotonic Stack và mô phỏng từng bước push, pop, top.",
};

export default function StackPage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary={entry.name}
      basePath="/algorithms/stack-queue-linked-list"
      subLessons={entry.subLessons ?? []}
      activeSlug={stackAlgo.meta.slug}
      theory={null}
      active={{
        meta: stackAlgo.meta,
        theory: (
          <div className="max-w-3xl">
            <TheoryContent />
          </div>
        ),
        simulation: <AlgorithmWorkbench slug={stackAlgo.meta.slug} />,
      }}
    />
  );
}
