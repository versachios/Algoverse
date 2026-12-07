import type { AlgorithmModule, AlgorithmStep, GridCellRole } from "./types";

export const code = `// Floyd-Warshall: đường đi ngắn nhất giữa MỌI cặp đỉnh (i, j)
for (int k = 0; k < n; k++) {          // đỉnh trung gian k
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (dist[i][k] + dist[k][j] < dist[i][j])
                dist[i][j] = dist[i][k] + dist[k][j];
        }
    }
}`;

const INF_DIST = 99;

function snap(
  grid: number[][],
  explanation: string,
  codeLine: number,
  cellStates: Record<string, GridCellRole>,
  stats: Record<string, number>
): AlgorithmStep {
  return {
    kind: "grid",
    grid: grid.map((r) => [...r]),
    cellStates,
    highlights: [],
    codeLine,
    explanation,
    stats,
  };
}

export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const n = Math.min(5, Math.max(3, Math.round(input[0] ?? 4)));
  const rest = input.slice(1);
  const dist: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF_DIST))
  );

  for (let idx = 0; idx + 2 < rest.length; idx += 3) {
    const u = Math.round(rest[idx]);
    const v = Math.round(rest[idx + 1]);
    const w = Math.max(1, Math.round(rest[idx + 2]));
    if (u >= 0 && v >= 0 && u < n && v < n) {
      dist[u][v] = Math.min(dist[u][v], w);
    }
  }

  let updates = 0;
  yield snap(
    dist,
    `Khởi tạo ma trận khoảng cách ${n}×${n} (99 biểu diễn chưa có đường đi trực tiếp).`,
    1,
    {},
    { "Số đỉnh": n, "Số lần tối ưu": updates }
  );

  for (let k = 0; k < n; k++) {
    yield snap(
      dist,
      `Xét đỉnh trung gian k = ${k}: kiểm tra xem đi vòng qua ${k} có ngắn hơn đường hiện tại không.`,
      2,
      { [`${k}-${k}`]: "source" },
      { "Trung gian k": k, "Số lần tối ưu": updates }
    );

    for (let i = 0; i < n; i++) {
      if (i === k || dist[i][k] >= INF_DIST) continue;
      for (let j = 0; j < n; j++) {
        if (j === k || i === j || dist[k][j] >= INF_DIST) continue;
        const viaK = dist[i][k] + dist[k][j];
        if (viaK < dist[i][j]) {
          const old = dist[i][j];
          dist[i][j] = viaK;
          updates++;
          yield snap(
            dist,
            `Cập nhật dist[${i}][${j}] qua k=${k}: ${dist[i][k]} + ${dist[k][j]} = ${viaK} (tốt hơn ${old}).`,
            6,
            {
              [`${i}-${j}`]: "computing",
              [`${i}-${k}`]: "source",
              [`${k}-${j}`]: "source",
            },
            { "Trung gian k": k, "Số lần tối ưu": updates }
          );
        }
      }
    }
  }

  const filled: Record<string, GridCellRole> = {};
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) filled[`${i}-${j}`] = "filled";
  }

  yield snap(
    dist,
    `Hoàn tất Floyd-Warshall O(V³): đã tính xong khoảng cách ngắn nhất cho mọi cặp đỉnh.`,
    8,
    filled,
    { "Số đỉnh": n, "Số lần tối ưu": updates }
  );
}

export const floydWarshall: AlgorithmModule = {
  meta: {
    slug: "floyd-warshall",
    name: "Floyd-Warshall (Mọi cặp đỉnh)",
    group: "Graph",
    level: "Olympiad",
    renderMode: "3d",
    summary:
      "Tìm đường đi ngắn nhất giữa mọi cặp đỉnh (All-Pairs Shortest Path) trong O(V³) bằng Quy hoạch động trên ma trận.",
  },
  code,
  run,
};
