import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import TheoryContent from "@/content/theory/recursion-overview.mdx";

const entry = catalogue.find((c) => c.slug === "recursion")!;

export const metadata: Metadata = {
  title: "Đệ quy & Quay lui | Algoverse",
  description:
    "Nhóm bài học Đệ quy & Quay lui: Tháp Hà Nội, Sinh tập con và N-Queens với mô phỏng 2.5D/3D từng bước.",
};

export default function RecursionGroupPage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary="Làm chủ tư duy đệ quy từ bài toán Tháp Hà Nội cơ bản đến khung Quay lui Chọn — Đi sâu — Hoàn tác."
      basePath="/algorithms/recursion"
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
