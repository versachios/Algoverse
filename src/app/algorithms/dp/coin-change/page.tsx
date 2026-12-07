import type { Metadata } from "next";
import { catalogue } from "@/algorithms/catalogue";
import { coinChange } from "@/algorithms/coin-change";
import { LessonGroupShell } from "@/components/LessonGroupShell";
import { AlgorithmWorkbench } from "@/components/AlgorithmWorkbench";
import TheoryContent from "@/content/theory/coin-change.mdx";

const entry = catalogue.find((c) => c.slug === "dp")!;

export const metadata: Metadata = {
  title: "Coin Change (Đổi tiền tối thiểu) — DP | Algoverse",
  description:
    "Học bài toán Quy hoạch động Đổi tiền tối thiểu (Coin Change) qua lý thuyết và mô phỏng 3D mảng dp[s].",
};

export default function CoinChangePage() {
  return (
    <LessonGroupShell
      group={entry.group}
      title={entry.name}
      summary={entry.name}
      basePath="/algorithms/dp"
      subLessons={entry.subLessons ?? []}
      activeSlug={coinChange.meta.slug}
      theory={null}
      active={{
        meta: coinChange.meta,
        theory: (
          <div className="max-w-3xl">
            <TheoryContent />
          </div>
        ),
        simulation: <AlgorithmWorkbench slug={coinChange.meta.slug} />,
      }}
    />
  );
}
