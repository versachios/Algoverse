"use client";

import Link from "next/link";
import { useAppStore } from "@/store/app-store";

const LEARNING_PATH: {
  title: string;
  desc: string;
  targetPath: string;
  checkSlugs: string[];
}[] = [
  {
    title: "Sorting cơ bản (Bubble → Selection → Insertion)",
    desc: "Làm quen thao tác so sánh và đổi chỗ trên mảng",
    targetPath: "/algorithms/sorting/bubble-sort",
    checkSlugs: ["bubble-sort", "selection-sort", "insertion-sort"],
  },
  {
    title: "Searching (Linear → Binary Search)",
    desc: "Tìm kiếm tuyến tính và chia đôi không gian tìm kiếm O(log n)",
    targetPath: "/algorithms/binary-search",
    checkSlugs: ["linear-search", "binary-search"],
  },
  {
    title: "Cấu trúc dữ liệu tuyến tính (Stack, Queue, Linked List)",
    desc: "Nguyên tắc LIFO, FIFO và con trỏ danh sách liên kết",
    targetPath: "/algorithms/stack-queue-linked-list/stack",
    checkSlugs: ["stack", "queue", "linked-list"],
  },
  {
    title: "Two Pointers / Sliding Window / Prefix Sum / Kadane",
    desc: "Kỹ thuật tối ưu mảng từ O(n²) xuống O(n)",
    targetPath: "/algorithms/two-pointers/two-pointers-converging",
    checkSlugs: ["two-pointers-converging", "sliding-window", "kadane", "prefix-sum"],
  },
  {
    title: "Sorting O(n log n) + Đệ quy & Quay lui",
    desc: "Quick Sort, Merge Sort, Heap Sort, N-Queens và Tháp Hà Nội",
    targetPath: "/algorithms/sorting/quick-sort",
    checkSlugs: ["quick-sort", "merge-sort", "heap-sort", "recursion-backtracking", "tower-of-hanoi"],
  },
  {
    title: "Dynamic Programming (Knapsack, LCS, LIS, Bitmask)",
    desc: "Quy hoạch động 1D/2D và tối ưu trạng thái",
    targetPath: "/algorithms/dp/knapsack",
    checkSlugs: ["knapsack", "lcs", "lis", "bitmask-dp", "tree-dp"],
  },
  {
    title: "Graph (BFS / DFS → Dijkstra → Union-Find)",
    desc: "Duyệt đồ thị, đường đi ngắn nhất và tập hợp rời nhau",
    targetPath: "/algorithms/dijkstra",
    checkSlugs: ["bfs", "dfs", "dijkstra", "union-find"],
  },
  {
    title: "Tree (BST / AVL → Segment & Fenwick Tree)",
    desc: "Cấu trúc cây cân bằng và truy vấn đoạn O(log n)",
    targetPath: "/algorithms/segment-fenwick-tree/segment-tree",
    checkSlugs: ["bst", "avl-tree", "segment-tree", "fenwick-tree"],
  },
];

export function HomeLearningPath() {
  const completedLessons = useAppStore((s) => s.completedLessons);

  return (
    <ol className="blueprint-frame rounded-md divide-y divide-[var(--color-hairline)]/60">
      {LEARNING_PATH.map((step, i) => {
        const done = step.checkSlugs.some((s) => completedLessons.includes(s));
        return (
          <li key={step.title}>
            <Link
              href={step.targetPath}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-4 hover:bg-[var(--color-panel-raised)] transition-colors group"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="font-mono-tech font-semibold text-sm highlight-amber w-7 shrink-0 tabular-nums pt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="font-medium text-sm md:text-base text-[var(--color-text)] group-hover:text-[var(--color-signal-amber)] transition-colors">
                    {step.title}
                  </div>
                  <div className="text-xs text-[var(--color-muted)] mt-0.5">
                    {step.desc}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {done && (
                  <span className="inline-flex items-center gap-1 text-xs font-mono-tech text-[var(--color-signal-emerald)]">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                    <span className="hidden sm:inline">Đã học</span>
                  </span>
                )}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-muted)] group-hover:text-[var(--color-signal-amber)] transition-colors" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
