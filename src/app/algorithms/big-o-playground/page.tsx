import type { Metadata } from "next";
import { bigOPlayground } from "@/algorithms/big-o-playground";
import { AlgorithmPageShell } from "@/components/AlgorithmPageShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/big-o-playground.mdx";

export const metadata: Metadata = {
  title: "Big-O Playground — Lý thuyết & Mô phỏng trực quan | Algoverse",
  description:
    "So sánh trực quan tốc độ tăng trưởng O(1), O(log n), O(n), O(n log n), O(n²) và O(2ⁿ) khi kích thước dữ liệu n tăng lên.",
};

export default function BigOPlaygroundPage() {
  return (
    <AlgorithmPageShell
      meta={bigOPlayground.meta}
      theory={
        <div className="max-w-3xl">
          <TheoryContent />
        </div>
      }
      simulation={<AlgorithmWorkbench slug={bigOPlayground.meta.slug} />}
    />
  );
}
