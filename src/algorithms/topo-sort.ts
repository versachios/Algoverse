import type { AlgorithmModule, AlgorithmStep, GraphNodeRole } from "./types";

export const code = `#include <queue>
#include <vector>
// Sắp xếp Topo bằng thuật toán Kahn (BFS theo bậc vào)
vector<int> topoSort(int n, vector<vector<int>>& adj) {
    vector<int> indeg(n, 0), order;
    for (int u = 0; u < n; u++)
        for (int v : adj[u]) indeg[v]++;
    queue<int> q;
    for (int i = 0; i < n; i++)
        if (indeg[i] == 0) q.push(i);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indeg[v] == 0) q.push(v);
        }
    }
    return order;
}`;

interface DirectedGraph {
  numNodes: number;
  adj: number[][];
  edges: { from: number; to: number }[];
  indegree: number[];
}

function parseDirectedGraph(input: number[]): DirectedGraph {
  const numNodes = Math.min(10, Math.max(2, Math.round(input[1] ?? 6)));
  const rest = input.slice(3);
  const adj: number[][] = Array.from({ length: numNodes }, () => []);
  const edges: { from: number; to: number }[] = [];
  const indegree = new Array<number>(numNodes).fill(0);

  for (let i = 0; i + 2 < rest.length; i += 3) {
    const u = Math.round(rest[i]);
    const v = Math.round(rest[i + 1]);
    if (u < 0 || v < 0 || u >= numNodes || v >= numNodes || u === v) continue;
    adj[u].push(v);
    edges.push({ from: u, to: v });
    indegree[v]++;
  }
  return { numNodes, adj, edges, indegree };
}

export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const g = parseDirectedGraph(input);
  const nodes: Record<string, { id: string; label: string }> = {};
  for (let i = 0; i < g.numNodes; i++) {
    nodes[String(i)] = { id: String(i), label: String(i) };
  }
  const edgesData = g.edges.map((e) => ({
    from: String(e.from),
    to: String(e.to),
    weight: 0,
  }));

  const indeg = [...g.indegree];
  const distMap: Record<string, number> = {};
  const nodeStates: Record<string, GraphNodeRole> = {};
  for (let i = 0; i < g.numNodes; i++) {
    distMap[String(i)] = indeg[i];
    nodeStates[String(i)] = "idle";
  }

  const snap = (
    codeLine: number,
    explanation: string,
    orderCount: number,
    edgeHighlight: [string, string] | null = null
  ): AlgorithmStep => ({
    kind: "graph",
    nodes,
    edges: edgesData,
    dist: { ...distMap },
    nodeStates: { ...nodeStates },
    edgeHighlight,
    showWeights: false,
    showDist: true,
    highlights: [],
    codeLine,
    explanation,
    stats: { "Đã xếp": orderCount, "Tổng đỉnh": g.numNodes },
  });

  yield snap(
    5,
    "Tính bậc vào (indegree) cho mọi đỉnh. Giá trị hiển thị trên mỗi đỉnh là bậc vào hiện tại.",
    0
  );

  const q: number[] = [];
  for (let i = 0; i < g.numNodes; i++) {
    if (indeg[i] === 0) {
      q.push(i);
      nodeStates[String(i)] = "frontier";
    }
  }

  yield snap(
    9,
    `Các đỉnh bậc vào = 0 [${q.join(", ")}] không có điều kiện tiên quyết, đưa vào hàng đợi.`,
    0
  );

  const order: number[] = [];
  while (q.length > 0) {
    const u = q.shift()!;
    nodeStates[String(u)] = "current";
    order.push(u);

    yield snap(
      12,
      `Lấy đỉnh ${u} ra khỏi Queue → thêm vào thứ tự Topo: [${order.join(" → ")}].`,
      order.length
    );

    for (const v of g.adj[u]) {
      indeg[v]--;
      distMap[String(v)] = indeg[v];
      if (indeg[v] === 0) {
        q.push(v);
        nodeStates[String(v)] = "frontier";
      }
      yield snap(
        14,
        `Xóa cạnh (${u} → ${v}): giảm bậc vào của ${v} xuống ${indeg[v]}${
          indeg[v] === 0 ? ` → đẩy ${v} vào Queue!` : "."
        }`,
        order.length,
        [String(u), String(v)]
      );
    }

    nodeStates[String(u)] = "settled";
  }

  if (order.length < g.numNodes) {
    yield snap(
      17,
      `Đồ thị có chu trình! Chỉ xếp được ${order.length}/${g.numNodes} đỉnh: [${order.join(" → ")}].`,
      order.length
    );
  } else {
    yield snap(
      17,
      `Hoàn tất sắp xếp Topo hợp lệ: [${order.join(" → ")}].`,
      order.length
    );
  }
}

export const topoSort: AlgorithmModule = {
  meta: {
    slug: "topo-sort",
    name: "Topological Sort (Kahn BFS)",
    group: "Graph",
    level: "Olympiad",
    renderMode: "3d",
    summary:
      "Sắp xếp thứ tự tuyến tính các đỉnh trên đồ thị có hướng không chu trình (DAG) bằng thuật toán Kahn.",
  },
  code,
  run,
};
