"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePlaybackStore } from "@/store/playback-store";
import { useAppStore } from "@/store/app-store";
import { CodePanel } from "@/components/CodePanel";
import { StepTrace } from "@/components/StepTrace";
import { getAlgorithm } from "@/algorithms";
import {
  isBigOStep,
  isDualArrayStep,
  isFenwickStep,
  isGraphStep,
  isGridStep,
  isHanoiStep,
  isHashStep,
  isLinearStructStep,
  isRbtStep,
  isTreeStep,
} from "@/algorithms/types";

const SCENE_LOADING = (
  <div className="h-full w-full animate-pulse bg-[var(--color-hairline)]/20" />
);

const BarsScene = dynamic(
  () => import("@/components/render-3d/BarsScene").then((m) => m.BarsScene),
  { ssr: false, loading: () => SCENE_LOADING }
);
const TreeScene = dynamic(
  () => import("@/components/render-3d/TreeScene").then((m) => m.TreeScene),
  { ssr: false, loading: () => SCENE_LOADING }
);
const GridScene = dynamic(
  () => import("@/components/render-3d/GridScene").then((m) => m.GridScene),
  { ssr: false, loading: () => SCENE_LOADING }
);
const GraphScene = dynamic(
  () => import("@/components/render-3d/GraphScene").then((m) => m.GraphScene),
  { ssr: false, loading: () => SCENE_LOADING }
);
const HashTableScene = dynamic(
  () => import("@/components/render-3d/HashTableScene").then((m) => m.HashTableScene),
  { ssr: false, loading: () => SCENE_LOADING }
);
const RbtScene = dynamic(
  () => import("@/components/render-3d/RbtScene").then((m) => m.RbtScene),
  { ssr: false, loading: () => SCENE_LOADING }
);
const HanoiScene = dynamic(
  () => import("@/components/render-3d/HanoiScene").then((m) => m.HanoiScene),
  { ssr: false, loading: () => SCENE_LOADING }
);
const FenwickScene = dynamic(
  () => import("@/components/render-3d/FenwickScene").then((m) => m.FenwickScene),
  { ssr: false, loading: () => SCENE_LOADING }
);
const ArrayRow2D = dynamic(
  () => import("@/components/render-2d/ArrayRow2D").then((m) => m.ArrayRow2D),
  { ssr: false, loading: () => SCENE_LOADING }
);
const DualArrayRow2D = dynamic(
  () => import("@/components/render-2d/DualArrayRow2D").then((m) => m.DualArrayRow2D),
  { ssr: false, loading: () => SCENE_LOADING }
);
const LinearStructScene = dynamic(
  () => import("@/components/render-2d/LinearStructScene").then((m) => m.LinearStructScene),
  { ssr: false, loading: () => SCENE_LOADING }
);
const BigOScene = dynamic(
  () => import("@/components/render-2d/BigOScene").then((m) => m.BigOScene),
  { ssr: false, loading: () => SCENE_LOADING }
);

const DEFAULT_INPUTS: Record<string, number[]> = {
  "bubble-sort": [6, 2, 9, 4, 1, 7, 3],
  "selection-sort": [6, 2, 9, 4, 1, 7, 3],
  "insertion-sort": [6, 2, 9, 4, 1, 7, 3],
  "binary-search": [9, 1, 3, 4, 6, 8, 9, 11, 14],
  "linear-search": [4, 6, 2, 9, 4, 1, 7, 3],
  bst: [50, 30, 70, 20, 40, 60, 80, 10],
  "avl-tree": [10, 20, 30, 40, 50, 25],
  "min-heap": [9, 4, 7, 1, 8, 3, 6],
  knapsack: [8, 2, 3, 3, 4, 4, 5, 5, 6],
  dijkstra: [0, 6, 8, 0, 1, 2, 0, 2, 6, 1, 3, 1, 2, 3, 1, 1, 4, 3, 3, 4, 2, 3, 5, 4, 4, 5, 1],
  bfs: [0, 6, 8, 0, 1, 0, 0, 2, 0, 1, 3, 0, 2, 3, 0, 1, 4, 0, 3, 4, 0, 3, 5, 0, 4, 5, 0],
  dfs: [0, 6, 8, 0, 1, 0, 0, 2, 0, 1, 3, 0, 2, 3, 0, 1, 4, 0, 3, 4, 0, 3, 5, 0, 4, 5, 0],
  "union-find": [7, 6, 1, 0, 1, 1, 2, 3, 1, 1, 3, 0, 5, 0, 1, 4, 5, 1, 0, 4],
  "unordered-map": [5, 6, 1, 12, 5, 1, 25, 2, 1, 35, 9, 1, 42, 1, 3, 35, 0, 3, 99, 0],
  "unordered-set": [5, 8, 1, 12, 0, 1, 25, 0, 1, 35, 0, 1, 42, 0, 1, 7, 0, 3, 25, 0, 0, 12, 0, 3, 12, 0],
  "tree-map": [7, 1, 10, 5, 1, 20, 2, 1, 30, 9, 1, 25, 4, 3, 30, 0, 0, 20, 0],
  "tree-set": [6, 1, 10, 0, 1, 20, 0, 1, 30, 0, 1, 25, 0, 3, 25, 0],
  "two-pointers-converging": [10, 1, 3, 4, 6, 8, 9, 11, 14],
  "sliding-window": [9, 3, 3, 7, 2, 5, 1, 8, 3, 6, 4],
  kadane: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
  "two-pointers-same-direction": [1, 1, 2, 2, 2, 3, 5, 5, 6],
  "two-pointers-two-arrays": [4, 1, 3, 5, 7, 2, 4, 6, 8, 9],
  "quick-sort": [6, 2, 9, 4, 1, 7, 3],
  "merge-sort": [6, 2, 9, 4, 1, 7, 3],
  "heap-sort": [6, 2, 9, 4, 1, 7, 3],
  lcs: [6, 3, 1, 4, 1, 5, 9, 3, 4, 5, 9, 2],
  lis: [3, 1, 4, 1, 5, 9, 2, 6],
  "bitmask-dp": [4, 9, 2, 7, 8, 6, 4, 3, 7, 5, 8, 1, 8, 7, 6, 9, 4],
  "tree-dp": [5, 3, 8, 2, 4, 1, 6, 9],
  "prefix-sum": [2, 6, 3, 1, 4, 1, 5, 9, 2, 6],
  "binary-search-on-answer": [3, 7, 2, 5, 10, 8],
  "recursion-backtracking": [4],
  "tower-of-hanoi": [3],
  "segment-tree": [8, 5, 2, 7, 1, 8, 3, 6, 4, 1, 3, 9, 2, 2, 7],
  "fenwick-tree": [8, 5, 2, 7, 1, 8, 3, 6, 4, 1, 3, 4, 2, 2, 7],
  stack: [1, 12, 1, 25, 1, 40, 3, 0, 2, 0, 1, 18],
  queue: [1, 10, 1, 22, 1, 35, 3, 0, 2, 0, 1, 48],
  "linked-list": [1, 10, 1, 25, 2, 5, 3, 25, 4, 10, 1, 40],
  "big-o-playground": [40],
  "monotonic-stack": [2, 5, 3, 7, 1, 6, 4],
  "topo-sort": [0, 6, 6, 0, 1, 0, 0, 2, 0, 1, 3, 0, 2, 3, 0, 3, 4, 0, 4, 5, 0],
  kruskal: [0, 6, 8, 0, 1, 4, 0, 2, 2, 1, 2, 1, 1, 3, 5, 2, 4, 6, 3, 4, 3, 3, 5, 2, 4, 5, 4],
  kmp: [3, 1, 2, 1, 1, 2, 3, 1, 2, 1, 2, 1],
  "subsets-backtracking": [1, 2, 3],
  "coin-change": [8, 1, 3, 4],
  prim: [0, 6, 8, 0, 1, 4, 0, 2, 2, 1, 2, 1, 1, 3, 5, 2, 4, 6, 3, 4, 3, 3, 5, 2, 4, 5, 4],
  "floyd-warshall": [4, 0, 1, 3, 0, 3, 7, 1, 0, 8, 1, 2, 2, 2, 0, 5, 2, 3, 1, 3, 0, 2],
};

type InputFieldSpec = {
  label: string;
  fixed: 1 | 0;
  checksArrayLength?: boolean;
  countFromPrevious?: boolean;
};

const INPUT_FIELDS: Record<string, InputFieldSpec[]> = {
  "bubble-sort": [{ label: "Mảng a", fixed: 0 }],
  "selection-sort": [{ label: "Mảng a", fixed: 0 }],
  "insertion-sort": [{ label: "Mảng a", fixed: 0 }],
  "binary-search": [
    { label: "target — số cần tìm", fixed: 1 },
    { label: "Mảng a (tự động sắp tăng)", fixed: 0 },
  ],
  "linear-search": [
    { label: "target — số cần tìm", fixed: 1 },
    { label: "Mảng a", fixed: 0 },
  ],
  bst: [{ label: "Dãy giá trị chèn", fixed: 0 }],
  "avl-tree": [{ label: "Dãy giá trị chèn", fixed: 0 }],
  "min-heap": [{ label: "Dãy giá trị chèn", fixed: 0 }],
  knapsack: [
    { label: "W — sức chứa (1..14)", fixed: 1 },
    { label: "Các cặp (trọng lượng, giá trị)", fixed: 0 },
  ],
  dijkstra: [
    { label: "S — đỉnh nguồn", fixed: 1 },
    { label: "N — số đỉnh (tối đa 12)", fixed: 1 },
    { label: "E — số cạnh", fixed: 1 },
    { label: "Các cạnh (u, v, trọng lượng)", fixed: 0 },
  ],
  bfs: [
    { label: "S — đỉnh nguồn", fixed: 1 },
    { label: "N — số đỉnh (tối đa 12)", fixed: 1 },
    { label: "E — số cạnh", fixed: 1 },
    { label: "Các cạnh (u, v, 0)", fixed: 0 },
  ],
  dfs: [
    { label: "S — đỉnh nguồn", fixed: 1 },
    { label: "N — số đỉnh (tối đa 12)", fixed: 1 },
    { label: "E — số cạnh", fixed: 1 },
    { label: "Các cạnh (u, v, 0)", fixed: 0 },
  ],
  "union-find": [
    { label: "N — số đỉnh", fixed: 1 },
    { label: "M — số thao tác", fixed: 1 },
    { label: "Thao tác (loại, a, b) — 1 = union, 0 = find", fixed: 0 },
  ],
  "unordered-map": [
    { label: "B — số bucket (2..12)", fixed: 1 },
    { label: "M — số thao tác", fixed: 1 },
    { label: "Thao tác (loại, khóa, giá trị) — 1=chèn, 2=xóa, 3=tìm", fixed: 0 },
  ],
  "unordered-set": [
    { label: "B — số bucket (2..12)", fixed: 1 },
    { label: "M — số thao tác", fixed: 1 },
    { label: "Thao tác (loại, khóa, 0) — 1=chèn, 2=xóa, 3=tìm", fixed: 0 },
  ],
  "tree-map": [
    { label: "M — số thao tác", fixed: 1 },
    { label: "Thao tác (loại, khóa, giá trị) — 1=chèn, 2=xóa, 3=tìm", fixed: 0 },
  ],
  "tree-set": [
    { label: "M — số thao tác", fixed: 1 },
    { label: "Thao tác (loại, khóa, 0) — 1=chèn, 2=xóa, 3=tìm", fixed: 0 },
  ],
  "two-pointers-converging": [
    { label: "X — tổng mục tiêu", fixed: 1 },
    { label: "Mảng a (đã sắp xếp tăng)", fixed: 0 },
  ],
  "two-pointers-same-direction": [{ label: "Mảng a (tăng dần)", fixed: 0 }],
  "two-pointers-two-arrays": [
    { label: "n1 — số phần tử mảng đầu", fixed: 1 },
    { label: "Mảng a (tăng dần)", fixed: 0, countFromPrevious: true },
    { label: "Mảng b (tăng dần)", fixed: 0 },
  ],
  "sliding-window": [
    { label: "n — số phần tử", fixed: 1, checksArrayLength: true },
    { label: "k — kích thước cửa sổ", fixed: 1 },
    { label: "Mảng a", fixed: 0 },
  ],
  kadane: [{ label: "Mảng a (cho phép số âm)", fixed: 0 }],
  "quick-sort": [{ label: "Mảng a", fixed: 0 }],
  "merge-sort": [{ label: "Mảng a", fixed: 0 }],
  "heap-sort": [{ label: "Mảng a", fixed: 0 }],
  lcs: [
    { label: "n1 — độ dài dãy A", fixed: 1 },
    { label: "Dãy A (dãy số)", fixed: 0, countFromPrevious: true },
    { label: "Dãy B (dãy số)", fixed: 0 },
  ],
  lis: [{ label: "Mảng a", fixed: 0 }],
  "bitmask-dp": [
    { label: "n — số thợ / số việc (1..5)", fixed: 1 },
    { label: "Ma trận chi phí n×n (theo hàng)", fixed: 0 },
  ],
  "tree-dp": [{ label: "Trọng số các nút (chỉ số 0 = gốc)", fixed: 0 }],
  "prefix-sum": [
    { label: "l — đầu đoạn (từ 0)", fixed: 1 },
    { label: "r — cuối đoạn (từ 0)", fixed: 1 },
    { label: "Mảng a", fixed: 0 },
  ],
  "binary-search-on-answer": [
    { label: "k — số đoạn tối đa", fixed: 1 },
    { label: "Mảng a (số dương)", fixed: 0 },
  ],
  "recursion-backtracking": [{ label: "n — cỡ bàn cờ N-Queens (4 đến 6)", fixed: 1 }],
  "tower-of-hanoi": [{ label: "n — số đĩa (1 đến 6)", fixed: 1 }],
  "segment-tree": [
    { label: "n — số phần tử (tối đa 10)", fixed: 1 },
    { label: "Mảng a", fixed: 0, countFromPrevious: true },
    { label: "Thao tác (loại, x, y) — 1=gán a[x]=y, 2=tổng [x..y]", fixed: 0 },
  ],
  "fenwick-tree": [
    { label: "n — số phần tử (tối đa 16)", fixed: 1 },
    { label: "Mảng a", fixed: 0, countFromPrevious: true },
    { label: "Thao tác (loại, x, y) — 1=a[x]+=y, 2=tổng [x..y]", fixed: 0 },
  ],
  stack: [{ label: "Cặp thao tác (loại, x) — 1=push, 2=pop, 3=top", fixed: 0 }],
  queue: [{ label: "Cặp thao tác (loại, x) — 1=push, 2=pop, 3=front", fixed: 0 }],
  "linked-list": [{ label: "Cặp thao tác (loại, x) — 1=cuối, 2=đầu, 3=tìm, 4=xóa", fixed: 0 }],
  "big-o-playground": [{ label: "n tối đa (8 đến 200)", fixed: 1 }],
  "monotonic-stack": [{ label: "Mảng a (tìm Next Greater Element)", fixed: 0 }],
  "topo-sort": [
    { label: "S — đỉnh tham chiếu", fixed: 1 },
    { label: "N — số đỉnh (2..10)", fixed: 1 },
    { label: "E — số cạnh có hướng", fixed: 1 },
    { label: "Các cạnh (u, v, 0)", fixed: 0 },
  ],
  kruskal: [
    { label: "S — đỉnh tham chiếu", fixed: 1 },
    { label: "N — số đỉnh (2..10)", fixed: 1 },
    { label: "E — số cạnh có trọng số", fixed: 1 },
    { label: "Các cạnh (u, v, w)", fixed: 0 },
  ],
  kmp: [
    { label: "m — độ dài mẫu P", fixed: 1 },
    { label: "Mẫu P", fixed: 0, countFromPrevious: true },
    { label: "Văn bản T", fixed: 0 },
  ],
  "subsets-backtracking": [{ label: "Mảng a (tối đa 4 số)", fixed: 0 }],
  "coin-change": [
    { label: "S — tổng cần đổi (2..12)", fixed: 1 },
    { label: "Mệnh giá các đồng xu", fixed: 0 },
  ],
  prim: [
    { label: "S — đỉnh nguồn", fixed: 1 },
    { label: "N — số đỉnh (2..10)", fixed: 1 },
    { label: "E — số cạnh", fixed: 1 },
    { label: "Các cạnh (u, v, w)", fixed: 0 },
  ],
  "floyd-warshall": [
    { label: "N — số đỉnh (3..5)", fixed: 1 },
    { label: "Các cạnh có hướng (u, v, w)", fixed: 0 },
  ],
};

const FALLBACK_FIELDS: InputFieldSpec[] = [{ label: "Mảng a", fixed: 0 }];

function splitPacked(packed: number[], fields: InputFieldSpec[]): string[] {
  let cursor = 0;
  let lastFixedValue = 0;
  return fields.map((f) => {
    let count: number;
    if (f.fixed === 1) {
      count = 1;
    } else if (f.countFromPrevious) {
      count = Math.max(0, lastFixedValue);
    } else {
      count = Math.max(0, packed.length - cursor);
    }
    const text = packed.slice(cursor, cursor + count).join(", ");
    if (f.fixed === 1) lastFixedValue = packed[cursor] ?? 0;
    cursor += count;
    return text;
  });
}

function generateRandomInput(slug: string, fallback: number[]): number[] {
  const randInt = (lo: number, hi: number) =>
    Math.floor(Math.random() * (hi - lo + 1)) + lo;

  const simpleArraySlugs = new Set([
    "bubble-sort",
    "selection-sort",
    "insertion-sort",
    "quick-sort",
    "merge-sort",
    "heap-sort",
    "bst",
    "avl-tree",
    "min-heap",
    "lis",
    "tree-dp",
  ]);
  if (simpleArraySlugs.has(slug)) {
    const len = 7;
    const set = new Set<number>();
    while (set.size < len) set.add(randInt(1, 25));
    return Array.from(set);
  }
  if (slug === "kadane") {
    return Array.from({ length: 8 }, () => randInt(-6, 9));
  }
  if (slug === "binary-search") {
    const arr = Array.from({ length: 7 }, () => randInt(1, 30)).sort((a, b) => a - b);
    const target = arr[randInt(0, arr.length - 1)];
    return [target, ...arr];
  }
  if (slug === "linear-search") {
    const arr = Array.from({ length: 7 }, () => randInt(1, 20));
    const target = arr[randInt(0, arr.length - 1)];
    return [target, ...arr];
  }
  if (slug === "two-pointers-converging") {
    const arr = Array.from({ length: 7 }, (_, i) => (i + 1) * 2 + randInt(0, 2));
    const i = randInt(0, 2);
    const j = randInt(4, 6);
    return [arr[i] + arr[j], ...arr];
  }
  if (slug === "sliding-window") {
    const arr = Array.from({ length: 7 }, () => randInt(1, 12));
    return [7, randInt(2, 4), ...arr];
  }
  if (slug === "prefix-sum") {
    const arr = Array.from({ length: 7 }, () => randInt(1, 12));
    const l = randInt(0, 3);
    const r = randInt(l + 1, 6);
    return [l, r, ...arr];
  }
  if (slug === "stack" || slug === "queue") {
    return [1, randInt(5, 30), 1, randInt(5, 30), 1, randInt(5, 30), 3, 0, 2, 0, 1, randInt(5, 30)];
  }
  if (slug === "linked-list") {
    const a = randInt(5, 25);
    const b = randInt(5, 25);
    return [1, a, 1, b, 2, randInt(1, 9), 3, b, 4, a];
  }
  if (slug === "monotonic-stack") {
    return Array.from({ length: 7 }, () => randInt(1, 15));
  }
  if (slug === "subsets-backtracking") {
    const set = new Set<number>();
    while (set.size < 3) set.add(randInt(1, 9));
    return Array.from(set).sort((a, b) => a - b);
  }
  if (slug === "coin-change") {
    const s = randInt(7, 11);
    const c2 = randInt(2, 3);
    const c3 = randInt(4, 5);
    return [s, 1, c2, c3];
  }
  if (slug === "big-o-playground") {
    return [randInt(16, 120)];
  }
  return fallback;
}

type ParseResult = { packed: number[] } | { error: string };

function parseFields(
  texts: string[],
  fields: InputFieldSpec[],
  maxArray: number
): ParseResult {
  const packed: number[] = [];
  let lastFixedValue = 0;

  for (let i = 0; i < fields.length; i++) {
    const f = fields[i];
    const raw = texts[i] ?? "";
    const vals = raw
      .split(/[\s,]+/)
      .filter((s) => s.length > 0)
      .map(Number);

    if (f.fixed === 0) {
      if (vals.length === 0) return { error: "Dòng mảng rỗng — hãy nhập dãy số." };
      if (vals.length > maxArray) return { error: `Mảng quá dài — tối đa ${maxArray} số.` };
      if (vals.some((v) => !Number.isFinite(v)))
        return { error: `Dòng "${f.label}" chứa giá trị không phải số.` };
      if (f.countFromPrevious && vals.length !== lastFixedValue)
        return {
          error: `"${f.label}" phải có đúng ${lastFixedValue} phần tử (theo trường phía trên).`,
        };
      packed.push(...vals);
    } else {
      if (vals.length !== 1 || !Number.isFinite(vals[0]))
        return { error: `Trường "${f.label}" cần đúng 1 số.` };
      lastFixedValue = vals[0];
      packed.push(vals[0]);
    }
  }

  const fixedTotal = fields.reduce((s, f) => s + f.fixed, 0);
  const arrayLen = packed.length - fixedTotal;
  for (let i = 0; i < fields.length; i++) {
    if (fields[i].checksArrayLength) {
      if (packed[i] !== arrayLen)
        return {
          error: `"${fields[i].label}" phải bằng số phần tử mảng (hiện tại ${arrayLen}).`,
        };
      if (arrayLen < 2)
        return { error: `"${fields[i].label}" phải từ 2 trở lên.` };
    }
  }
  if (fixedTotal === 0 && arrayLen < 2) return { error: "Mảng cần ít nhất 2 số." };
  return { packed };
}

export function AlgorithmWorkbench({
  slug,
  progressSlug,
}: {
  slug: string;
  progressSlug?: string;
}) {
  const algorithm = getAlgorithm(slug);
  const defaultInput = DEFAULT_INPUTS[slug] ?? [6, 2, 9, 4, 1, 7, 3];
  const fields = INPUT_FIELDS[slug] ?? FALLBACK_FIELDS;
  const { load, steps, cursor } = usePlaybackStore();
  const markCompleted = useAppStore((s) => s.markCompleted);

  const [prevSlug, setPrevSlug] = useState(slug);
  const [fieldTexts, setFieldTexts] = useState<string[]>(() =>
    splitPacked(defaultInput, fields)
  );
  const [error, setError] = useState<string | null>(null);

  if (prevSlug !== slug) {
    setPrevSlug(slug);
    setFieldTexts(splitPacked(defaultInput, fields));
    setError(null);
  }

  const fixedTotal = fields.reduce((s, f) => s + f.fixed, 0);

  useEffect(() => {
    const def = DEFAULT_INPUTS[slug] ?? [6, 2, 9, 4, 1, 7, 3];
    load(getAlgorithm(slug), def);
  }, [slug, load]);

  const step = steps[cursor];

  const handleFinish = useCallback(() => {
    markCompleted(progressSlug ?? slug);
  }, [markCompleted, progressSlug, slug]);

  function applyInput() {
    const maxArray = fixedTotal > 0 || slug === "kadane" ? 60 : 12;
    const result = parseFields(fieldTexts, fields, maxArray);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    setError(null);
    load(algorithm, result.packed);
  }

  function applyRandom() {
    const nextPacked = generateRandomInput(slug, defaultInput);
    setFieldTexts(splitPacked(nextPacked, fields));
    setError(null);
    load(algorithm, nextPacked);
  }

  function resetDefault() {
    setFieldTexts(splitPacked(defaultInput, fields));
    setError(null);
    load(algorithm, defaultInput);
  }

  return (
    <div className="grid lg:grid-cols-[1.45fr_1fr] gap-5 items-start">
      <div className="flex flex-col gap-3.5 min-w-0">
        <div className="blueprint-frame rounded-md h-[420px] md:h-[460px] overflow-hidden">
          {step ? (
            isBigOStep(step) ? (
              <BigOScene step={step} />
            ) : isLinearStructStep(step) ? (
              <LinearStructScene step={step} />
            ) : isHanoiStep(step) ? (
              <HanoiScene step={step} />
            ) : isFenwickStep(step) ? (
              <FenwickScene step={step} />
            ) : isTreeStep(step) ? (
              <TreeScene step={step} />
            ) : isRbtStep(step) ? (
              <RbtScene step={step} />
            ) : isHashStep(step) ? (
              <HashTableScene step={step} />
            ) : isGridStep(step) ? (
              <GridScene step={step} />
            ) : isGraphStep(step) ? (
              <GraphScene step={step} />
            ) : isDualArrayStep(step) ? (
              <DualArrayRow2D step={step} />
            ) : algorithm.meta.renderMode === "3d" ? (
              <BarsScene step={step} />
            ) : (
              <ArrayRow2D step={step} />
            )
          ) : (
            <div className="h-full grid place-items-center text-[var(--color-muted)] font-mono-tech text-sm">
              Đang khởi tạo mô phỏng…
            </div>
          )}
        </div>
        <StepTrace onFinish={handleFinish} />
      </div>

      <div className="flex flex-col gap-3.5 min-w-0">
        <div className="blueprint-frame rounded-md p-3.5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono-tech font-medium text-[var(--color-text)]">
              Dữ liệu mô phỏng
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={applyRandom}
                className="control-btn !min-h-[30px] !px-2.5 !py-1 text-[11px]"
                title="Sinh dữ liệu ngẫu nhiên"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22" />
                  <path d="m18 2 4 4-4 4" />
                  <path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2" />
                  <path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8" />
                  <path d="m18 14 4 4-4 4" />
                </svg>
                <span>Ngẫu nhiên</span>
              </button>
              <button
                type="button"
                onClick={resetDefault}
                className="control-btn !min-h-[30px] !px-2.5 !py-1 text-[11px]"
                title="Khôi phục dữ liệu mẫu"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                <span>Mẫu</span>
              </button>
            </div>
          </div>

          {fields.map((f, i) =>
            f.fixed === 1 ? (
              <label
                key={f.label}
                className="flex items-center gap-2 text-xs text-[var(--color-muted)] font-mono-tech"
              >
                <span className="w-36 shrink-0">{f.label}</span>
                <input
                  value={fieldTexts[i] ?? ""}
                  onChange={(e) => {
                    const next = [...fieldTexts];
                    next[i] = e.target.value;
                    setFieldTexts(next);
                  }}
                  className="flex-1 min-w-0 bg-[var(--color-panel-raised)] border border-[var(--color-hairline)] rounded px-2.5 py-1.5 font-mono-tech text-sm text-[var(--color-text)] focus:outline-none focus:border-[var(--color-signal-amber)]"
                />
              </label>
            ) : (
              <label
                key={f.label}
                className="flex flex-col gap-1.5 text-xs text-[var(--color-muted)] font-mono-tech"
              >
                <span>{f.label}</span>
                <textarea
                  rows={2}
                  value={fieldTexts[i] ?? ""}
                  onChange={(e) => {
                    const next = [...fieldTexts];
                    next[i] = e.target.value;
                    setFieldTexts(next);
                  }}
                  className="w-full resize-y bg-[var(--color-panel-raised)] border border-[var(--color-hairline)] rounded px-2.5 py-1.5 font-mono-tech text-sm text-[var(--color-text)] focus:outline-none focus:border-[var(--color-signal-amber)]"
                />
              </label>
            )
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={applyInput}
              className="control-btn !border-[var(--color-signal-amber)] !text-[var(--color-signal-amber)]"
            >
              Áp dụng dữ liệu
            </button>
            {error && (
              <span className="text-xs text-[var(--color-signal-rose)]">{error}</span>
            )}
          </div>
        </div>

        {step && <CodePanel code={algorithm.code} activeLine={step.codeLine} />}
      </div>
    </div>
  );
}
