import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { linkedListAlgo } from "@/algorithms/linked-list";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/linked-list.mdx";

const entry = catalogue.find((c) => c.slug === "stack-queue-linked-list")!;

export const metadata: Metadata = {
  title: "Linked List — Lý thuyết & Mô phỏng trực quan | Algoverse",
  description:
    "Học Danh sách liên kết đơn (Singly Linked List) qua lý thuyết và mô phỏng từng bước chèn đầu, chèn cuối, tìm kiếm, xóa nút.",
};

export default function LinkedListPage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary={entry.name}
      basePath="/algorithms/stack-queue-linked-list"
      subLessons={entry.subLessons ?? []}
      activeSlug={linkedListAlgo.meta.slug}
      theory={null}
      active={{
        meta: linkedListAlgo.meta,
        theory: (
          <div className="max-w-3xl">
            <TheoryContent />
          </div>
        ),
        simulation: <AlgorithmWorkbench slug={linkedListAlgo.meta.slug} />,
      }}
    />
  );
}
