import type { Metadata } from "next";
import { kruskal } from "@/algorithms/kruskal";
import { AlgorithmPageShell } from "@/components/AlgorithmPageShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/kruskal.mdx";

export const metadata: Metadata = {
  title: "Kruskal — Cây khung nhỏ nhất (MST) | Algoverse",
  description:
    "Học thuật toán Kruskal tìm Cây khung nhỏ nhất kết hợp DSU với lý thuyết và mô phỏng 3D từng bước.",
};

export default function KruskalPage() {
  return (
    <AlgorithmPageShell
      meta={kruskal.meta}
      theory={
        <div className="max-w-3xl">
          <TheoryContent />
        </div>
      }
      simulation={<AlgorithmWorkbench slug={kruskal.meta.slug} />}
    />
  );
}
