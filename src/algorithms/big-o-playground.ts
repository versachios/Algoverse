import type { AlgorithmModule, AlgorithmStep, BigOStep } from "./types";

export const code = `// So sánh tốc độ tăng trưởng số phép tính theo n:
int o1(int n)     { return 1; }                   // O(1) — Hằng số
int ologn(int n)  { /* chia đôi liên tiếp */ }    // O(log n) — Binary Search
int on(int n)     { /* 1 vòng lặp 1..n */ }       // O(n) — Duyệt tuyến tính
int onlogn(int n) { /* Merge / Quick Sort */ }    // O(n log n) — Chia để trị
int on2(int n)    { /* 2 vòng lặp lồng nhau */ }  // O(n²) — Bubble Sort
int o2n(int n)    { /* thử mọi tập con */ }       // O(2ⁿ) — Quay lui mũ`;

function computeOps(n: number) {
  return {
    o1: 1,
    ologn: Math.max(1, Math.ceil(Math.log2(Math.max(2, n)))),
    on: n,
    onlogn: Math.round(n * Math.max(1, Math.log2(Math.max(2, n)))),
    on2: n * n,
    o2n: n > 24 ? 1_000_000_000 : Math.pow(2, n),
  };
}

export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const maxN = Math.min(200, Math.max(8, Math.round(input[0] ?? 32)));
  const checkpoints = [
    2,
    Math.max(4, Math.round(maxN * 0.15)),
    Math.max(6, Math.round(maxN * 0.3)),
    Math.max(8, Math.round(maxN * 0.5)),
    Math.max(10, Math.round(maxN * 0.75)),
    maxN,
  ];
  const uniqueN = Array.from(new Set(checkpoints)).sort((a, b) => a - b);

  const focusClasses: {
    cls: BigOStep["activeClass"];
    line: number;
    desc: string;
  }[] = [
    { cls: "O(1)", line: 2, desc: "O(1): Dù n tăng bao nhiêu, số bước vẫn không đổi (ví dụ: truy cập a[i])." },
    { cls: "O(log n)", line: 3, desc: "O(log n): Mỗi bước giảm một nửa dữ liệu (Binary Search). Với n = 10⁶ chỉ mất ~20 bước!" },
    { cls: "O(n)", line: 4, desc: "O(n): Số phép tính tăng tỉ lệ thuận với n (duyệt mảng 1 lượt)." },
    { cls: "O(n log n)", line: 5, desc: "O(n log n): Ngưỡng chuẩn của Merge Sort / Quick Sort — chạy mượt tới n = 10⁵." },
    { cls: "O(n²)", line: 6, desc: "O(n²): Vòng lặp lồng nhau (Bubble Sort). Tăng gấp đôi n → số phép tính tăng 4 lần!" },
    { cls: "O(2ⁿ)", line: 7, desc: "O(2ⁿ): Bùng nổ hàm mũ — chỉ với n = 20 đã vượt 1 triệu phép tính." },
  ];

  for (let i = 0; i < uniqueN.length; i++) {
    const n = uniqueN[i];
    const focus = focusClasses[Math.min(i, focusClasses.length - 1)];
    const ops = computeOps(n);
    yield {
      kind: "big-o",
      n,
      maxN,
      activeClass: focus.cls,
      ops,
      highlights: [],
      codeLine: focus.line,
      explanation: `Với n = ${n}: ${focus.desc}`,
      stats: { n, "O(n log n)": ops.onlogn, "O(n²)": ops.on2 },
    };
  }
}

export const bigOPlayground: AlgorithmModule = {
  meta: {
    slug: "big-o-playground",
    name: "Big-O Playground",
    group: "DP",
    level: "Cơ bản",
    renderMode: "2.5d",
    summary: "So sánh trực quan tốc độ tăng trưởng của O(1), O(log n), O(n), O(n log n), O(n²) và O(2ⁿ) khi kích thước n tăng dần.",
  },
  code,
  run,
};
