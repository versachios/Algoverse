"use client";
import { useEffect, useMemo, useState } from "react";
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
  type AlgorithmStep,
} from "@/algorithms/types";

const PREVIEW_INPUTS: Record<string, number[]> = {
  "bubble-sort": [5, 2, 8, 3, 6],
  "selection-sort": [7, 1, 5, 4, 8],
  "insertion-sort": [5, 3, 8, 2, 6],
  "binary-search": [5, 1, 3, 5, 7, 9, 11],
  "linear-search": [7, 4, 9, 2, 7, 5],
  bst: [8, 3, 10, 1, 6],
  "avl-tree": [10, 20, 30, 15],
  "min-heap": [7, 3, 9, 1],
  knapsack: [6, 2, 3, 3, 4, 4, 5],
  dijkstra: [0, 5, 6, 0, 1, 2, 0, 2, 6, 1, 3, 1, 2, 3, 1, 1, 4, 3, 3, 4, 2],
  bfs: [0, 5, 6, 0, 1, 0, 0, 2, 0, 1, 3, 0, 2, 3, 0, 1, 4, 0, 3, 4, 0],
  dfs: [0, 5, 6, 0, 1, 0, 0, 2, 0, 1, 3, 0, 2, 3, 0, 1, 4, 0, 3, 4, 0],
  "union-find": [5, 4, 1, 0, 1, 1, 2, 3, 1, 1, 3, 1, 3, 4],
  "unordered-map": [4, 4, 1, 12, 5, 1, 25, 2, 1, 35, 9, 3, 35, 0],
  "unordered-set": [4, 4, 1, 12, 0, 1, 25, 0, 1, 35, 0, 3, 25, 0],
  "tree-map": [4, 1, 10, 5, 1, 20, 2, 1, 30, 9, 3, 20, 0],
  "tree-set": [4, 1, 10, 0, 1, 20, 0, 1, 30, 0, 3, 20, 0],
  "two-pointers-converging": [10, 1, 3, 4, 6, 8, 9],
  "sliding-window": [6, 3, 7, 2, 5, 1, 8, 4],
  kadane: [-2, 1, -3, 4, -1, 2, 1],
  "two-pointers-same-direction": [1, 1, 2, 3, 3, 4],
  "two-pointers-two-arrays": [3, 1, 4, 6, 2, 5, 7],
  "tower-of-hanoi": [3],
  "segment-tree": [5, 3, 1, 4, 2, 6, 1, 2, 9, 2, 2, 4],
  "fenwick-tree": [6, 5, 2, 7, 1, 8, 3, 1, 3, 4, 2, 2, 5],
  "prefix-sum": [1, 3, 3, 1, 4, 2, 5],
  "binary-search-on-answer": [3, 7, 2, 5, 10, 8],
  "recursion-backtracking": [4],
  stack: [1, 10, 1, 20, 1, 30, 2, 0, 1, 40],
  "big-o-playground": [20],
  "monotonic-stack": [2, 5, 3, 7, 1, 6],
  "topo-sort": [0, 5, 5, 0, 1, 0, 0, 2, 0, 1, 3, 0, 2, 3, 0, 3, 4, 0],
  kruskal: [0, 5, 6, 0, 1, 2, 0, 2, 4, 1, 2, 1, 1, 3, 3, 2, 4, 5, 3, 4, 2],
  kmp: [3, 1, 2, 1, 1, 2, 3, 1, 2, 1, 2],
  "subsets-backtracking": [1, 2, 3],
  "coin-change": [7, 1, 3, 4],
  prim: [0, 5, 6, 0, 1, 2, 0, 2, 4, 1, 2, 1, 1, 3, 3, 2, 4, 5, 3, 4, 2],
  "floyd-warshall": [4, 0, 1, 3, 0, 3, 7, 1, 0, 8, 1, 2, 2, 2, 0, 5, 2, 3, 1, 3, 0, 2],
};

function renderMiniStep(step: AlgorithmStep) {
  if (isHanoiStep(step)) {
    return (
      <svg viewBox="0 0 220 96" className="w-full h-full">
        <rect x="20" y="82" width="180" height="6" rx="2" fill="var(--color-hairline)" />
        {step.pegs.map((stack, p) => {
          const px = 50 + p * 60;
          return (
            <g key={p}>
              <rect x={px - 2} y="24" width="4" height="58" fill="var(--color-muted)" opacity="0.45" />
              {stack.map((size, lvl) => {
                const w = 14 + size * 9;
                const y = 72 - lvl * 12;
                const hot = step.moved === size;
                return (
                  <rect
                    key={size}
                    x={px - w / 2}
                    y={y}
                    width={w}
                    height="9"
                    rx="2"
                    fill={hot ? "var(--color-signal-amber)" : "var(--color-signal-gold)"}
                  />
                );
              })}
            </g>
          );
        })}
      </svg>
    );
  }
  if (isGraphStep(step)) {
    const ids = Object.keys(step.nodes);
    const count = ids.length;
    const pos: Record<string, { x: number; y: number }> = {};
    ids.forEach((id, idx) => {
      const a = (idx / Math.max(1, count)) * Math.PI * 2 - Math.PI / 2;
      pos[id] = { x: 110 + Math.cos(a) * 58, y: 48 + Math.sin(a) * 30 };
    });
    return (
      <svg viewBox="0 0 220 96" className="w-full h-full">
        {step.edges.map((e, i) => {
          const f = pos[e.from];
          const t = pos[e.to];
          if (!f || !t) return null;
          const active =
            step.edgeHighlight &&
            ((step.edgeHighlight[0] === e.from && step.edgeHighlight[1] === e.to) ||
              (step.edgeHighlight[0] === e.to && step.edgeHighlight[1] === e.from));
          return (
            <line
              key={i}
              x1={f.x}
              y1={f.y}
              x2={t.x}
              y2={t.y}
              stroke={active ? "var(--color-signal-amber)" : "var(--color-hairline)"}
              strokeWidth={active ? 2.4 : 1.4}
            />
          );
        })}
        {ids.map((id) => {
          const p = pos[id];
          const role = step.nodeStates[id] ?? "idle";
          const fill =
            role === "current" || role === "source"
              ? "var(--color-signal-amber)"
              : role === "frontier"
              ? "var(--color-signal-rose)"
              : role === "settled"
              ? "var(--color-signal-gold)"
              : "var(--color-panel-raised)";
          return (
            <g key={id}>
              <circle cx={p.x} cy={p.y} r="9" fill={fill} stroke="var(--color-hairline)" strokeWidth="1.2" />
              <text
                x={p.x}
                y={p.y + 3}
                textAnchor="middle"
                fontSize="8"
                fontFamily="monospace"
                fill={role === "idle" ? "var(--color-text)" : "#ffffff"}
              >
                {id}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }
  if (isTreeStep(step) || isRbtStep(step)) {
    const nodes = step.nodes;
    const pos: Record<string, { x: number; y: number }> = {};
    let c = 0;
    const visit = (id: string | null, d: number) => {
      if (!id || !nodes[id]) return;
      visit(nodes[id].left, d + 1);
      pos[id] = { x: c++, y: d };
      visit(nodes[id].right, d + 1);
    };
    visit(step.rootId, 0);
    const totalCols = Math.max(1, c - 1);
    const maxDepth = Math.max(1, ...Object.values(pos).map((p) => p.y));
    const mapX = (x: number) => 28 + (totalCols === 0 ? 82 : (x / totalCols) * 164);
    const mapY = (y: number) => 18 + (y / Math.max(1, maxDepth)) * 58;
    return (
      <svg viewBox="0 0 220 96" className="w-full h-full">
        {Object.values(nodes).map((n) =>
          [n.left, n.right].map((ch) => {
            if (!ch || !pos[ch] || !pos[n.id]) return null;
            return (
              <line
                key={`${n.id}-${ch}`}
                x1={mapX(pos[n.id].x)}
                y1={mapY(pos[n.id].y)}
                x2={mapX(pos[ch].x)}
                y2={mapY(pos[ch].y)}
                stroke="var(--color-hairline)"
                strokeWidth="1.4"
              />
            );
          })
        )}
        {Object.values(nodes).map((n) => {
          const p = pos[n.id];
          if (!p) return null;
          const role = (step.nodeStates as Record<string, string>)[n.id] ?? "idle";
          const fill = isRbtStep(step)
            ? n.red
              ? "var(--color-signal-rose)"
              : "#272420"
            : role !== "idle"
            ? "var(--color-signal-amber)"
            : "var(--color-panel-raised)";
          return (
            <circle key={n.id} cx={mapX(p.x)} cy={mapY(p.y)} r="7.5" fill={fill} stroke="var(--color-hairline)" strokeWidth="1.2" />
          );
        })}
      </svg>
    );
  }
  if (isGridStep(step)) {
    const rows = step.grid.length;
    const cols = step.grid[0]?.length ?? 1;
    const cellW = Math.min(20, 170 / cols);
    const cellH = Math.min(14, 72 / rows);
    const startX = (220 - cols * (cellW + 2)) / 2;
    const startY = (96 - rows * (cellH + 2)) / 2;
    return (
      <svg viewBox="0 0 220 96" className="w-full h-full">
        {step.grid.map((row, r) =>
          row.map((_, c) => {
            const role = step.cellStates[`${r}-${c}`] ?? "idle";
            const fill =
              role === "computing"
                ? "var(--color-signal-amber)"
                : role === "filled"
                ? "var(--color-signal-rose)"
                : role === "source"
                ? "var(--color-signal-gold)"
                : "var(--color-hairline)";
            return (
              <rect
                key={`${r}-${c}`}
                x={startX + c * (cellW + 2)}
                y={startY + r * (cellH + 2)}
                width={cellW}
                height={cellH}
                rx="2"
                fill={fill}
                opacity={role === "idle" ? 0.5 : 0.95}
              />
            );
          })
        )}
      </svg>
    );
  }
  if (isHashStep(step)) {
    const colW = 180 / Math.max(1, step.numBuckets);
    return (
      <svg viewBox="0 0 220 96" className="w-full h-full">
        <line x1="20" y1="16" x2="200" y2="16" stroke="var(--color-hairline)" strokeWidth="2" />
        {step.buckets.map((chain, b) => {
          const x = 20 + colW * (b + 0.5);
          return (
            <g key={b}>
              <line x1={x} y1="16" x2={x} y2="26" stroke="var(--color-hairline)" strokeWidth="1.4" />
              {chain.slice(0, 3).map((item, idx) => {
                const role = step.cellStates[`${b}:${idx}`] ?? "idle";
                const fill =
                  role === "current"
                    ? "var(--color-signal-amber)"
                    : role === "inserted"
                    ? "var(--color-signal-gold)"
                    : role === "found"
                    ? "var(--color-signal-rose)"
                    : "var(--color-panel-raised)";
                return <circle key={`${b}-${idx}-${item.key}`} cx={x} cy={36 + idx * 20} r="7" fill={fill} stroke="var(--color-hairline)" />;
              })}
            </g>
          );
        })}
      </svg>
    );
  }
  if (isFenwickStep(step)) {
    const w = 180 / Math.max(1, step.n);
    return (
      <svg viewBox="0 0 220 96" className="w-full h-full">
        {step.array.map((v, idx) => {
          const i = idx + 1;
          const covered = !!step.cover && i >= step.cover[0] && i <= step.cover[1];
          return <rect key={v + "-" + idx} x={20 + idx * w + 1} y={72} width={Math.max(4, w - 2)} height={12} rx="2" fill={covered ? "var(--color-signal-amber)" : "var(--color-hairline)"} />;
        })}
        {step.tree.map((_, idx) => {
          const i = idx + 1;
          const lb = i & -i;
          const lvl = Math.log2(lb);
          const role = step.nodeStates[i] ?? "idle";
          const fill = role === "active" ? "var(--color-signal-amber)" : role === "path" ? "var(--color-signal-gold)" : "var(--color-panel-raised)";
          return <rect key={i} x={20 + (i - lb) * w + 1} y={54 - lvl * 14} width={Math.max(4, lb * w - 2)} height={10} rx="2" fill={fill} stroke="var(--color-hairline)" />;
        })}
      </svg>
    );
  }
  if (isLinearStructStep(step)) {
    return (
      <svg viewBox="0 0 220 96" className="w-full h-full">
        {step.items.slice(0, 5).map((it, idx) => {
          const x = 22 + idx * 37;
          const fill = it.role === "inserted" ? "var(--color-signal-emerald)" : it.role === "removed" ? "var(--color-signal-rose)" : it.role === "active" ? "var(--color-signal-amber)" : "var(--color-panel-raised)";
          return (
            <g key={it.id}>
              <rect x={x} y={34} width={26} height={26} rx="4" fill={fill} stroke="var(--color-hairline)" strokeWidth="1.2" />
              <text x={x + 13} y={50} textAnchor="middle" fontSize="9" fontFamily="monospace" fill={it.role === "idle" ? "var(--color-text)" : "#ffffff"}>{it.value}</text>
            </g>
          );
        })}
      </svg>
    );
  }
  if (isBigOStep(step)) {
    return (
      <svg viewBox="0 0 220 96" className="w-full h-full">
        <path d="M 20 78 L 200 78" stroke="var(--color-signal-emerald)" strokeWidth="1.8" fill="none" />
        <path d="M 20 78 Q 90 60 200 54" stroke="#4ea8de" strokeWidth="1.8" fill="none" />
        <path d="M 20 78 L 200 32" stroke="var(--color-signal-gold)" strokeWidth="1.8" fill="none" />
        <path d="M 20 78 Q 110 72 175 14" stroke="var(--color-signal-amber)" strokeWidth="2.2" fill="none" />
        <path d="M 20 78 Q 95 75 125 12" stroke="var(--color-signal-rose)" strokeWidth="2.2" fill="none" />
        <line x1={20 + (step.n / step.maxN) * 180} y1="10" x2={20 + (step.n / step.maxN) * 180} y2="84" stroke="var(--color-signal-amber)" strokeDasharray="3 2" />
      </svg>
    );
  }
  if (isDualArrayStep(step)) {
    return (
      <svg viewBox="0 0 220 96" className="w-full h-full">
        {step.arrayA.slice(0, 5).map((_, i) => (
          <rect key={`a-${i}`} x={30 + i * 32} y={18} width={24} height={20} rx="3" fill={step.highlightsA.some((h) => h.index === i) ? "var(--color-signal-amber)" : "var(--color-panel-raised)"} stroke="var(--color-hairline)" />
        ))}
        {step.arrayB.slice(0, 5).map((_, i) => (
          <rect key={`b-${i}`} x={30 + i * 32} y={52} width={24} height={20} rx="3" fill={step.highlightsB.some((h) => h.index === i) ? "var(--color-signal-gold)" : "var(--color-panel-raised)"} stroke="var(--color-hairline)" />
        ))}
      </svg>
    );
  }
  const arr = step.array;
  const max = Math.max(1, ...arr.map((v) => Math.abs(v)));
  const w = Math.min(28, 170 / Math.max(1, arr.length));
  const startX = (220 - arr.length * (w + 4)) / 2;
  const roleMap = new Map(step.highlights.map((h) => [h.index, h.role]));
  return (
    <svg viewBox="0 0 220 96" className="w-full h-full">
      {arr.map((v, i) => {
        const role = roleMap.get(i) ?? "default";
        const h = Math.max(10, (Math.abs(v) / max) * 62);
        const fill = role === "comparing" || role === "pointer" ? "var(--color-signal-amber)" : role === "swapping" ? "var(--color-signal-rose)" : role === "sorted" ? "var(--color-signal-gold)" : "var(--color-hairline)";
        return <rect key={i} x={startX + i * (w + 4)} y={82 - h} width={w} height={h} rx="2" fill={fill} opacity={role === "eliminated" ? 0.25 : 0.92} />;
      })}
    </svg>
  );
}

export function MiniPreview({ slug }: { slug: string }) {
  const steps = useMemo(() => {
    try {
      const alg = getAlgorithm(slug);
      return [...alg.run(PREVIEW_INPUTS[slug] ?? [5, 2, 8, 3, 6])];
    } catch {
      return [];
    }
  }, [slug]);
  const [cursor, setCursor] = useState(0);
  useEffect(() => {
    if (steps.length <= 1) return;
    const id = window.setInterval(() => {
      setCursor((c) => (c + 1 >= steps.length ? 0 : c + 1));
    }, 650);
    return () => clearInterval(id);
  }, [steps.length]);
  const step = steps[cursor];
  if (!step) return null;
  return <div className="h-24 w-full bg-[var(--color-canvas-bg)] overflow-hidden">{renderMiniStep(step)}</div>;
}
