import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import TheoryContent from "@/content/theory/segment-fenwick-tree-overview.mdx";

const entry = catalogue.find((c) => c.slug === "segment-fenwick-tree")!;

export const metadata: Metadata = {
  title: "Segment Tree / Fenwick Tree | Algoverse",
  description:
    "Hai cấu trúc dữ liệu cho bài toán truy vấn đoạn có cập nhật: Segment Tree và Fenwick Tree (BIT), cùng độ phức tạp O(log n).",
};

export default function SegmentFenwickGroupPage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary="Cùng giải bài toán 'tổng đoạn + cập nhật', khác nhau ở độ tổng quát và độ ngắn của code — chọn 1 cấu trúc bên phải để xem mô phỏng."
      basePath="/algorithms/segment-fenwick-tree"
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
