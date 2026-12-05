import type { AlgorithmModule, AlgorithmStep, TreeNodeRole } from "./types";

export const code = `int t[4 * N];   // t[node] = tổng đoạn [l, r] mà node phụ trách

void build(int node, int l, int r) {
    if (l == r) { t[node] = a[l]; return; }
    int mid = (l + r) / 2;
    build(2 * node, l, mid);
    build(2 * node + 1, mid + 1, r);
    t[node] = t[2 * node] + t[2 * node + 1];
}

void update(int node, int l, int r, int pos, int val) {
    if (l == r) { t[node] = val; return; }
    int mid = (l + r) / 2;
    if (pos <= mid) update(2 * node, l, mid, pos, val);
    else            update(2 * node + 1, mid + 1, r, pos, val);
    t[node] = t[2 * node] + t[2 * node + 1];
}

int query(int node, int l, int r, int ql, int qr) {
    if (qr < l || r < ql) return 0;          // rời nhau: bỏ cả nhánh
    if (ql <= l && r <= qr) return t[node];  // nằm trọn: lấy luôn
    int mid = (l + r) / 2;
    return query(2 * node, l, mid, ql, qr)
         + query(2 * node + 1, mid + 1, r, ql, qr);
}`;

const L = {
  intro: 1,
  buildLeaf: 4,
  buildMerge: 8,
  updLeaf: 12,
  updLeft: 14,
  updRight: 15,
  updMerge: 16,
  qDisjoint: 20,
  qInside: 21,
  qSplit: 23,
};

const MAX_N = 10;

interface Seg {
  id: string;
  l: number;
  r: number;
  left: string | null;
  right: string | null;
}

/**
 * Input packing: [n, a1..an, (type, x, y)...] — vị trí đánh số từ 1.
 *   type 1: cập nhật a[x] = y     type 2: truy vấn tổng a[x..y]
 * n bị giới hạn tối đa 10 để cây vừa khung hình.
 */
export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const rawN = Math.max(1, Math.round(input[0] ?? 1));
  const n = Math.min(rawN, MAX_N);
  const arr = input.slice(1, 1 + n);
  while (arr.length < n) arr.push(0);
  const ops = input.slice(1 + rawN);

  const struct: Record<string, Seg> = {};
  (function make(node: number, l: number, r: number) {
    const seg: Seg = { id: String(node), l, r, left: null, right: null };
    struct[seg.id] = seg;
    if (l < r) {
      const mid = (l + r) >> 1;
      seg.left = String(2 * node);
      seg.right = String(2 * node + 1);
      make(2 * node, l, mid);
      make(2 * node + 1, mid + 1, r);
    }
  })(1, 1, n);

  const t: Record<string, number | null> = {};
  for (const id in struct) t[id] = null;
  const val = (id: string) => t[id] ?? 0;

  let visited = 0;
  function snap(
    states: Record<string, TreeNodeRole>,
    edge: [string, string] | null,
    explanation: string,
    codeLine: number,
    extra: Record<string, number> = {}
  ): AlgorithmStep {
    const nodes: Record<string, import("./types").TreeNodeData> = {};
    for (const id in struct) {
      const s = struct[id];
      nodes[id] = {
        id,
        value: val(id),
        text: t[id] == null ? "?" : undefined,
        label: s.l === s.r ? `a[${s.l}]` : `[${s.l},${s.r}]`,
        left: s.left,
        right: s.right,
      };
    }
    return {
      kind: "tree",
      nodes,
      rootId: "1",
      nodeStates: { ...states },
      edgeHighlight: edge,
      highlights: [],
      codeLine,
      explanation,
      stats: extra,
    };
  }

  function* build(node: number, l: number, r: number): Generator<AlgorithmStep, void, unknown> {
    const id = String(node);
    if (l === r) {
      t[id] = arr[l - 1];
      yield snap({ [id]: "inserted" }, null, `Lá [${l}]: t[${node}] = a[${l}] = ${arr[l - 1]}.`, L.buildLeaf);
      return;
    }
    const mid = (l + r) >> 1;
    yield* build(2 * node, l, mid);
    yield* build(2 * node + 1, mid + 1, r);
    const li = String(2 * node);
    const ri = String(2 * node + 1);
    t[id] = val(li) + val(ri);
    yield snap(
      { [id]: "inserted", [li]: "path", [ri]: "path" },
      null,
      `Gộp 2 con: t[${node}] = ${val(li)} + ${val(ri)} = ${t[id]} (tổng đoạn [${l},${r}]).`,
      L.buildMerge
    );
  }

  function* update(
    node: number,
    l: number,
    r: number,
    pos: number,
    v: number,
    states: Record<string, TreeNodeRole>
  ): Generator<AlgorithmStep, void, unknown> {
    const id = String(node);
    if (l === r) {
      t[id] = v;
      arr[pos - 1] = v;
      states[id] = "inserted";
      yield snap(states, null, `Tới lá [${pos}]: gán t[${node}] = ${v}.`, L.updLeaf);
      return;
    }
    const mid = (l + r) >> 1;
    const goLeft = pos <= mid;
    const child = String(goLeft ? 2 * node : 2 * node + 1);
    states[id] = "comparing";
    yield snap(
      states,
      [id, child],
      `Node [${l},${r}]: vị trí ${pos} ${goLeft ? "≤" : ">"} mid = ${mid} → đi xuống con ${goLeft ? "trái" : "phải"}.`,
      goLeft ? L.updLeft : L.updRight
    );
    states[id] = "path";
    yield* update(goLeft ? 2 * node : 2 * node + 1, goLeft ? l : mid + 1, goLeft ? mid : r, pos, v, states);
    const li = String(2 * node);
    const ri = String(2 * node + 1);
    t[id] = val(li) + val(ri);
    states[id] = "highlight";
    yield snap(states, null, `Quay lên, tính lại: t[${node}] = ${val(li)} + ${val(ri)} = ${t[id]}.`, L.updMerge);
  }

  function* query(
    node: number,
    l: number,
    r: number,
    ql: number,
    qr: number,
    states: Record<string, TreeNodeRole>,
    acc: { sum: number }
  ): Generator<AlgorithmStep, void, unknown> {
    const id = String(node);
    visited++;
    if (qr < l || r < ql) {
      states[id] = "flagged";
      yield snap(states, null, `Node [${l},${r}] rời đoạn [${ql},${qr}] → trả 0, bỏ cả nhánh.`, L.qDisjoint, { "tổng": acc.sum, "nút thăm": visited });
      return;
    }
    if (ql <= l && r <= qr) {
      states[id] = "found";
      acc.sum += val(id);
      yield snap(
        states,
        null,
        `Node [${l},${r}] nằm trọn trong [${ql},${qr}] → lấy luôn t[${node}] = ${val(id)}. Tổng tạm: ${acc.sum}.`,
        L.qInside,
        { "tổng": acc.sum, "nút thăm": visited }
      );
      return;
    }
    const mid = (l + r) >> 1;
    states[id] = "comparing";
    yield snap(states, null, `Node [${l},${r}] chỉ giao một phần với [${ql},${qr}] → chia xuống 2 con.`, L.qSplit, { "tổng": acc.sum, "nút thăm": visited });
    states[id] = "path";
    yield* query(2 * node, l, mid, ql, qr, states, acc);
    yield* query(2 * node + 1, mid + 1, r, ql, qr, states, acc);
  }

  yield snap({}, null, `Mảng a có ${n} phần tử → Segment Tree có ${2 * n - 1} node. Mỗi node giữ tổng một đoạn; dấu ? là node chưa tính.`, L.intro);
  yield* build(1, 1, n);
  yield snap({}, null, `Dựng xong: gốc t[1] = ${val("1")} là tổng cả mảng.`, L.buildMerge);

  for (let i = 0; i + 2 < ops.length; i += 3) {
    const type = Math.round(ops[i]);
    if (type === 1) {
      const pos = Math.min(n, Math.max(1, Math.round(ops[i + 1])));
      const v = ops[i + 2];
      yield snap({}, null, `Cập nhật: a[${pos}] = ${v}. Đi từ gốc xuống lá ${pos}, rồi tính lại các tổ tiên.`, L.updLeaf - 1);
      yield* update(1, 1, n, pos, v, {});
      yield snap({}, null, `Xong cập nhật: chỉ ${Math.floor(Math.log2(n)) + 1} node trên đường đi bị đổi, gốc t[1] = ${val("1")}.`, L.updMerge);
    } else {
      let ql = Math.min(n, Math.max(1, Math.round(ops[i + 1])));
      let qr = Math.min(n, Math.max(1, Math.round(ops[i + 2])));
      if (ql > qr) [ql, qr] = [qr, ql];
      visited = 0;
      const acc = { sum: 0 };
      const states: Record<string, TreeNodeRole> = {};
      yield snap({}, null, `Truy vấn: tổng a[${ql}..${qr}]. Duyệt từ gốc, chỉ lấy các node nằm trọn trong đoạn.`, 19);
      yield* query(1, 1, n, ql, qr, states, acc);
      yield snap(
        states,
        null,
        `Kết quả: tổng a[${ql}..${qr}] = ${acc.sum}, ghép từ các node "found" sau khi thăm ${visited} node.`,
        L.qInside,
        { "tổng": acc.sum, "nút thăm": visited }
      );
    }
  }
}

export const segmentTree: AlgorithmModule = {
  meta: {
    slug: "segment-tree",
    name: "Segment Tree",
    group: "Tree",
    level: "Olympiad",
    renderMode: "3d",
    summary:
      "Cây nhị phân mà mỗi node giữ thông tin (ở đây là tổng) của một đoạn mảng: cập nhật một phần tử và truy vấn tổng một đoạn đều chỉ tốn O(log n).",
  },
  code,
  run,
};
