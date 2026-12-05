import type { Metadata } from "next";
import { towerOfHanoi } from "@/algorithms/tower-of-hanoi";
import { AlgorithmPageShell } from "@/components/AlgorithmPageShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/tower-of-hanoi.mdx";

export const metadata: Metadata = {
  title: "Tháp Hà Nội (Tower of Hanoi) — Lý thuyết & Mô phỏng 3D | Algoverse",
  description:
    "Hiểu đệ quy qua bài Tháp Hà Nội: công thức 2^n − 1 bước và mô phỏng 3D từng lần nhấc, dời, thả đĩa.",
};

export default function TowerOfHanoiPage() {
  return (
    <AlgorithmPageShell
      meta={towerOfHanoi.meta}
      theory={
        <div className="max-w-3xl">
          <TheoryContent />
        </div>
      }
      simulation={<AlgorithmWorkbench slug={towerOfHanoi.meta.slug} />}
    />
  );
}
