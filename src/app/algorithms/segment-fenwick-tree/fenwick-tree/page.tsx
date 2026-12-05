import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { fenwickTree } from "@/algorithms/fenwick-tree";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/fenwick-tree.mdx";

const entry = catalogue.find((c) => c.slug === "segment-fenwick-tree")!;

export const metadata: Metadata = {
  title: "Fenwick Tree (BIT) | Algoverse",
  description:
    "Fenwick Tree (BIT): tổng tiền tố bằng lowbit, cập nhật và truy vấn trong O(log n).",
};

export default function FenwickTreePage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary={entry.name}
      basePath="/algorithms/segment-fenwick-tree"
      subLessons={entry.subLessons ?? []}
      activeSlug={fenwickTree.meta.slug}
      theory={null}
      active={{
        meta: fenwickTree.meta,
        theory: (
          <div className="max-w-3xl">
            <TheoryContent />
          </div>
        ),
        simulation: <AlgorithmWorkbench slug={fenwickTree.meta.slug} />,
      }}
    />
  );
}
