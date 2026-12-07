import type { Metadata } from "next";
import { kmp } from "@/algorithms/kmp";
import { AlgorithmPageShell } from "@/components/AlgorithmPageShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/kmp.mdx";

export const metadata: Metadata = {
  title: "KMP — Khớp mẫu chuỗi (Prefix Function) | Algoverse",
  description:
    "Học thuật toán Knuth-Morris-Pratt (KMP) khớp chuỗi trong O(n + m) với bảng prefix π[] và mô phỏng từng bước.",
};

export default function KmpPage() {
  return (
    <AlgorithmPageShell
      meta={kmp.meta}
      theory={
        <div className="max-w-3xl">
          <TheoryContent />
        </div>
      }
      simulation={<AlgorithmWorkbench slug={kmp.meta.slug} />}
    />
  );
}
