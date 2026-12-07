import type { Metadata } from "next";
import { prim } from "@/algorithms/prim";
import { AlgorithmPageShell } from "@/components/AlgorithmPageShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/prim.mdx";

export const metadata: Metadata = {
  title: "Prim — Cây khung nhỏ nhất (MST) | Algoverse",
  description:
    "Học thuật toán Prim mở rộng Cây khung nhỏ nhất từ đỉnh nguồn với Min-Heap và mô phỏng đồ thị 3D.",
};

export default function PrimPage() {
  return (
    <AlgorithmPageShell
      meta={prim.meta}
      theory={
        <div className="max-w-3xl">
          <TheoryContent />
        </div>
      }
      simulation={<AlgorithmWorkbench slug={prim.meta.slug} />}
    />
  );
}
