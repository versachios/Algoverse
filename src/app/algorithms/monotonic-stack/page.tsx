import type { Metadata } from "next";
import { monotonicStack } from "@/algorithms/monotonic-stack";
import { AlgorithmPageShell } from "@/components/AlgorithmPageShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/monotonic-stack.mdx";

export const metadata: Metadata = {
  title: "Monotonic Stack (Ngăn xếp đơn điệu) | Algoverse",
  description:
    "Học kỹ thuật Ngăn xếp đơn điệu (Monotonic Stack) giải bài toán Next Greater Element trong O(n) với mô phỏng trực quan.",
};

export default function MonotonicStackPage() {
  return (
    <AlgorithmPageShell
      meta={monotonicStack.meta}
      theory={
        <div className="max-w-3xl">
          <TheoryContent />
        </div>
      }
      simulation={<AlgorithmWorkbench slug={monotonicStack.meta.slug} />}
    />
  );
}
