import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import TheoryContent from "@/content/theory/stack-queue-linked-list-overview.mdx";

const entry = catalogue.find((c) => c.slug === "stack-queue-linked-list")!;

export const metadata: Metadata = {
  title: "Stack, Queue & Linked List — Cấu trúc tuyến tính | Algoverse",
  description:
    "Ba cấu trúc dữ liệu tuyến tính nền tảng: Stack (LIFO), Queue (FIFO) và Singly Linked List với mô phỏng trực quan từng thao tác.",
};

export default function StackQueueLinkedListGroupPage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary="Ba cấu trúc dữ liệu tuyến tính cốt lõi — chọn một dạng con bên phải để chạy mô phỏng từng thao tác và xem code C++."
      basePath="/algorithms/stack-queue-linked-list"
      subLessons={entry.subLessons ?? []}
      activeSlug={null}
      theory={
        <div className="max-w-3xl">
          <TheoryContent />
        </div>
      }
    />
  );
}
