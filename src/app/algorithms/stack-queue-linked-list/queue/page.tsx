import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { queueAlgo } from "@/algorithms/queue";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/queue.mdx";

const entry = catalogue.find((c) => c.slug === "stack-queue-linked-list")!;

export const metadata: Metadata = {
  title: "Queue (FIFO) — Lý thuyết & Mô phỏng trực quan | Algoverse",
  description:
    "Học cấu trúc dữ liệu Queue (hàng đợi FIFO) qua lý thuyết, ứng dụng BFS và mô phỏng từng bước push, pop, front.",
};

export default function QueuePage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary={entry.name}
      basePath="/algorithms/stack-queue-linked-list"
      subLessons={entry.subLessons ?? []}
      activeSlug={queueAlgo.meta.slug}
      theory={null}
      active={{
        meta: queueAlgo.meta,
        theory: (
          <div className="max-w-3xl">
            <TheoryContent />
          </div>
        ),
        simulation: <AlgorithmWorkbench slug={queueAlgo.meta.slug} />,
      }}
    />
  );
}
