import type { AlgorithmModule, AlgorithmStep, GraphNodeRole } from "./types";

export const code = `#include <algorithm>
#include <vector>
// Thuật toán Kruskal tìm Cây khung nhỏ nhất (MST)
int kruskal(int n, vector<Edge>& edges) {
    sort(edges.begin(), edges.end()); // sắp xếp cạnh theo trọng số tăng dần
    DSU dsu(n);
    int mstWeight = 0, used = 0;
    for (auto& e : edges) {
        if (dsu.unite(e.u, e.v)) {    // chưa liên thông -> không tạo chu trình
            mstWeight += e.w;
            if (++used == n - 1) break;
        }
    }
    return mstWeight;
}`;

interface WeightedEdge {
  from: number;
  to: number;
  weight: number;
}

export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const numNodes = Math.min(10, Math.max(2, Math.round(input[1] ?? 6)));
  const rest = input.slice(3);
  const edges: WeightedEdge[] = [];
  for (let i = 0; i + 2 < rest.length; i += 3) {
    const u = Math.round(rest[i]);
    const v = Math.round(rest[i + 1]);
    const w = Math.max(1, Math.round(rest[i + 2]));
    if (u < 0 || v < 0 || u >= numNodes || v >= numNodes || u === v) continue;
    edges.push({ from: u, to: v, weight: w });
  }

  const nodes: Record<string, { id: string; label: string }> = {};
  for (let i = 0; i < numNodes; i++) {
    nodes[String(i)] = { id: String(i), label: String(i) };
  }

  const parent = Array.from({ length: numNodes }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  const accepted: WeightedEdge[] = [];
  const nodeStates: Record<string, GraphNodeRole> = {};
  for (let i = 0; i < numNodes; i++) nodeStates[String(i)] = "idle";

  const makeEdgesData = (list: WeightedEdge[]) =>
    list.map((e) => ({ from: String(e.from), to: String(e.to), weight: e.weight }));

  const snap = (
    shownEdges: WeightedEdge[],
    codeLine: number,
    explanation: string,
    totalWeight: number,
    edgeHighlight: [string, string] | null = null
  ): AlgorithmStep => ({
    kind: "graph",
    nodes,
    edges: makeEdgesData(shownEdges),
    dist: {},
    nodeStates: { ...nodeStates },
    edgeHighlight,
    showWeights: true,
    showDist: false,
    highlights: [],
    codeLine,
    explanation,
    stats: { "Tổng trọng số": totalWeight, "Cạnh MST": accepted.length },
  });

  yield snap(
    edges,
    4,
    `Khởi tạo Kruskal trên ${numNodes} đỉnh, ${edges.length} cạnh. Sắp xếp các cạnh theo trọng số tăng dần.`,
    0
  );

  const sorted = [...edges].sort((a, b) => a.weight - b.weight);
  let totalWeight = 0;

  for (const e of sorted) {
    const ru = find(e.from);
    const rv = find(e.to);

    yield snap(
      [...accepted, e],
      8,
      `Xét cạnh (${e.from} — ${e.to}) trọng số ${e.weight}. Kiểm tra DSU: find(${e.from})=${ru}, find(${e.to})=${rv}.`,
      totalWeight,
      [String(e.from), String(e.to)]
    );

    if (ru !== rv) {
      parent[ru] = rv;
      accepted.push(e);
      totalWeight += e.weight;
      nodeStates[String(e.from)] = "settled";
      nodeStates[String(e.to)] = "settled";

      yield snap(
        accepted,
        9,
        `Chấp nhận cạnh (${e.from} — ${e.to}, w=${e.weight}) vào Cây khung nhỏ nhất! Tổng mới = ${totalWeight}.`,
        totalWeight,
        [String(e.from), String(e.to)]
      );

      if (accepted.length === numNodes - 1) break;
    } else {
      yield snap(
        accepted,
        8,
        `Bỏ qua cạnh (${e.from} — ${e.to}, w=${e.weight}) vì hai đỉnh đã cùng thành phần liên thông (tránh chu trình).`,
        totalWeight
      );
    }
  }

  yield snap(
    accepted,
    13,
    `Hoàn tất Kruskal! Cây khung nhỏ nhất gồm ${accepted.length} cạnh với tổng trọng số = ${totalWeight}.`,
    totalWeight
  );
}

export const kruskal: AlgorithmModule = {
  meta: {
    slug: "kruskal",
    name: "Kruskal — Cây khung nhỏ nhất (MST)",
    group: "Graph",
    level: "Olympiad",
    renderMode: "3d",
    summary:
      "Tìm cây khung nhỏ nhất trên đồ thị vô hướng có trọng số bằng cách sắp xếp cạnh tăng dần và gộp DSU.",
  },
  code,
  run,
};
