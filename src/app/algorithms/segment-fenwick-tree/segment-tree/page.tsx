import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { segmentTree } from "@/algorithms/segment-tree";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/segment-tree.mdx";

const entry = catalogue.find((c) => c.slug === "segment-fenwick-tree")!;

export const metadata: Metadata = {
  title: "Segment Tree | Algoverse",
  description:
    "Segment Tree: dựng cây, cập nhật một phần tử và truy vấn tổng đoạn trong O(log n).",
};

export default function SegmentTreePage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary={entry.name}
      basePath="/algorithms/segment-fenwick-tree"
      subLessons={entry.subLessons ?? []}
      activeSlug={segmentTree.meta.slug}
      theory={null}
      active={{
        meta: segmentTree.meta,
        theory: (
          <div className="max-w-3xl">
            <TheoryContent />
          </div>
        ),
        simulation: <AlgorithmWorkbench slug={segmentTree.meta.slug} />,
      }}
    />
  );
}
