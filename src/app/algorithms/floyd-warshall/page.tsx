import type { Metadata } from "next";
import { floydWarshall } from "@/algorithms/floyd-warshall";
import { AlgorithmPageShell } from "@/components/AlgorithmPageShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/floyd-warshall.mdx";

export const metadata: Metadata = {
  title: "Floyd-Warshall (Mọi cặp đỉnh) | Algoverse",
  description:
    "Học thuật toán Floyd-Warshall tìm đường đi ngắn nhất giữa mọi cặp đỉnh với mô phỏng ma trận 3D.",
};

export default function FloydWarshallPage() {
  return (
    <AlgorithmPageShell
      meta={floydWarshall.meta}
      theory={
        <div className="max-w-3xl">
          <TheoryContent />
        </div>
      }
      simulation={<AlgorithmWorkbench slug={floydWarshall.meta.slug} />}
    />
  );
}
