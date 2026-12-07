import type { Metadata } from "next";
import { topoSort } from "@/algorithms/topo-sort";
import { AlgorithmPageShell } from "@/components/AlgorithmPageShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/topo-sort.mdx";

export const metadata: Metadata = {
  title: "Topological Sort (Kahn BFS) | Algoverse",
  description:
    "Học sắp xếp Topo trên đồ thị có hướng không chu trình (DAG) bằng thuật toán Kahn và mô phỏng 3D.",
};

export default function TopoSortPage() {
  return (
    <AlgorithmPageShell
      meta={topoSort.meta}
      theory={
        <div className="max-w-3xl">
          <TheoryContent />
        </div>
      }
      simulation={<AlgorithmWorkbench slug={topoSort.meta.slug} />}
    />
  );
}
