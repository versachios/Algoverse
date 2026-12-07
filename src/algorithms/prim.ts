import type { AlgorithmModule, AlgorithmStep, GraphNodeRole } from "./types";

export const code = `#include <queue>
#include <vector>
// Thuật toán Prim mở rộng Cây khung nhỏ nhất từ đỉnh nguồn S
int prim(int n, int S, const vector<vector<pair<int,int>>>& adj) {
    vector<bool> inMST(n, false);
    priority_queue<tuple<int,int,int>, vector<tuple<int,int,int>>, greater<>> pq;
    pq.push({0, S, -1}); // (trọng số, đỉnh, cha)
    int total = 0;
    while (!pq.empty()) {
        auto [w, u, p] = pq.top(); pq.pop();
        if (inMST[u]) continue;
        inMST[u] = true;
        total += w;
        for (auto [v, cost] : adj[u])
            if (!inMST[v]) pq.push({cost, v, u});
    }
    return total;
}`;

interface WeightedAdjEdge {
  to: number;
  w: number;
}

export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const rawSource = Math.round(input[0] ?? 0);
  const numNodes = Math.min(10, Math.max(2, Math.round(input[1] ?? 6)));
  const source = Math.min(numNodes - 1, Math.max(0, rawSource));
  const rest = input.slice(3);

  const adj: WeightedAdjEdge[][] = Array.from({ length: numNodes }, () => []);
  const allEdges: { from: number; to: number; w: number }[] = [];
  for (let i = 0; i + 2 < rest.length; i += 3) {
    const u = Math.round(rest[i]);
    const v = Math.round(rest[i + 1]);
    const w = Math.max(1, Math.round(rest[i + 2]));
    if (u < 0 || v < 0 || u >= numNodes || v >= numNodes || u === v) continue;
    adj[u].push({ to: v, w });
    adj[v].push({ to: u, w });
    allEdges.push({ from: u, to: v, w });
  }

  const nodes: Record<string, { id: string; label: string }> = {};
  for (let i = 0; i < numNodes; i++) nodes[String(i)] = { id: String(i), label: String(i) };

  const inMST = new Array<boolean>(numNodes).fill(false);
  const nodeStates: Record<string, GraphNodeRole> = {};
  for (let i = 0; i < numNodes; i++) nodeStates[String(i)] = "idle";

  const mstEdges: { from: string; to: string; weight: number }[] = [];
  let totalWeight = 0;

  const snap = (
    shownEdges: { from: string; to: string; weight: number }[],
    codeLine: number,
    explanation: string,
    edgeHighlight: [string, string] | null = null
  ): AlgorithmStep => ({
    kind: "graph",
    nodes,
    edges: shownEdges,
    dist: {},
    nodeStates: { ...nodeStates },
    edgeHighlight,
    showWeights: true,
    showDist: false,
    highlights: [],
    codeLine,
    explanation,
    stats: { "Tổng trọng số": totalWeight, "Cạnh MST": mstEdges.length },
  });

  yield snap(
    allEdges.map((e) => ({ from: String(e.from), to: String(e.to), weight: e.w })),
    7,
    `Khởi tạo thuật toán Prim từ đỉnh nguồn ${source}.`,
    null
  );

  const pq: { w: number; u: number; p: number }[] = [{ w: 0, u: source, p: -1 }];
  nodeStates[String(source)] = "frontier";

  while (pq.length > 0) {
    pq.sort((a, b) => a.w - b.w);
    const { w, u, p } = pq.shift()!;
    if (inMST[u]) continue;

    inMST[u] = true;
    totalWeight += w;
    if (p !== -1) {
      mstEdges.push({ from: String(p), to: String(u), weight: w });
    }
    nodeStates[String(u)] = "current";

    yield snap(
      mstEdges,
      12,
      p === -1
        ? `Thêm đỉnh nguồn ${u} vào cây khung.`
        : `Lấy cạnh rẻ nhất (${p} — ${u}, w = ${w}) nối đỉnh ${u} vào cây khung! Tổng = ${totalWeight}.`,
      p === -1 ? null : [String(p), String(u)]
    );

    for (const edge of adj[u]) {
      if (!inMST[edge.to]) {
        pq.push({ w: edge.w, u: edge.to, p: u });
        if (nodeStates[String(edge.to)] === "idle") {
          nodeStates[String(edge.to)] = "frontier";
        }
        yield snap(
          mstEdges,
          15,
          `Đẩy ứng viên cạnh (${u} — ${edge.to}, w = ${edge.w}) vào Min-Heap.`,
          [String(u), String(edge.to)]
        );
      }
    }

    nodeStates[String(u)] = u === source ? "source" : "settled";
  }

  yield snap(
    mstEdges,
    17,
    `Hoàn tất Prim! Tổng trọng số Cây khung nhỏ nhất là ${totalWeight} (${mstEdges.length} cạnh).`
  );
}

export const prim: AlgorithmModule = {
  meta: {
    slug: "prim",
    name: "Prim — Cây khung nhỏ nhất (MST)",
    group: "Graph",
    level: "Olympiad",
    renderMode: "3d",
    summary:
      "Mở rộng cây khung nhỏ nhất từ một đỉnh xuất phát bằng cách luôn chọn cạnh nhỏ nhất nối cây hiện tại ra đỉnh ngoài.",
  },
  code,
  run,
};
