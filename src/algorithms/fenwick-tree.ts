import type { AlgorithmModule, AlgorithmStep, FenwickRole } from "./types";

export const code = `int bit[N];   // bit[i] = tổng đoạn (i - lowbit(i), i]

void build() {                       // O(n)
    for (int i = 1; i <= n; i++) {
        bit[i] += a[i];
        int j = i + (i & -i);        // cha của i
        if (j <= n) bit[j] += bit[i];
    }
}

void update(int i, int delta) {      // a[i] += delta
    for (; i <= n; i += i & -i)
        bit[i] += delta;
}

int prefix(int i) {                  // tổng a[1..i]
    int s = 0;
    for (; i > 0; i -= i & -i)
        s += bit[i];
    return s;
}

int query(int l, int r) {
    return prefix(r) - prefix(l - 1);
}`;

const L = { intro: 1, buildAdd: 5, buildPush: 7, updStart: 11, updAdd: 13, preInit: 17, preAdd: 19, qDiff: 24 };

const MAX_N = 16;
const lowbit = (i: number) => i & -i;

/**
 * Input packing: [n, a1..an, (type, x, y)...] — vị trí đánh số từ 1.
 *   type 1: a[x] += y (cộng thêm)    type 2: truy vấn tổng a[x..y]
 * n bị giới hạn tối đa 16.
 */
export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const rawN = Math.max(1, Math.round(input[0] ?? 1));
  const n = Math.min(rawN, MAX_N);
  const a = input.slice(1, 1 + n);
  while (a.length < n) a.push(0);
  const ops = input.slice(1 + rawN);

  const bit: number[] = Array(n + 1).fill(0);
  const touched: boolean[] = Array(n + 1).fill(false);

  const snap = (
    states: Record<number, FenwickRole>,
    cover: [number, number] | null,
    explanation: string,
    codeLine: number,
    stats?: Record<string, number>
  ): AlgorithmStep => ({
    kind: "fenwick",
    n,
    array: [...a],
    tree: Array.from({ length: n }, (_, k) => (touched[k + 1] ? bit[k + 1] : null)),
    nodeStates: { ...states },
    cover,
    highlights: [],
    codeLine,
    explanation,
    stats,
  });
  const range = (i: number): [number, number] => [i - lowbit(i) + 1, i];

  function* prefix(i0: number): Generator<AlgorithmStep, number, unknown> {
    let s = 0;
    let i = i0;
    const states: Record<number, FenwickRole> = {};
    if (i === 0) {
      yield snap({}, null, `prefix(0) = 0 — không có phần tử nào.`, L.preInit, { S: 0 });
      return 0;
    }
    yield snap({}, null, `prefix(${i0}): bắt đầu s = 0, i = ${i0}.`, L.preInit, { S: 0 });
    while (i > 0) {
      s += bit[i];
      states[i] = "active";
      const [lo, hi] = range(i);
      yield snap(
        states,
        [lo, hi],
        `s += bit[${i}] = ${bit[i]} (đoạn [${lo}..${hi}]) → s = ${s}. Kế: i -= lowbit(${i}) = ${lowbit(i)} → i = ${i - lowbit(i)}.`,
        L.preAdd,
        { S: s }
      );
      states[i] = "path";
      i -= lowbit(i);
    }
    return s;
  }

  yield snap({}, null, `Mảng a có ${n} phần tử. bit[i] giữ tổng đoạn gồm lowbit(i) phần tử kết thúc tại i. Dấu · là ô chưa tính.`, L.intro);

  for (let i = 1; i <= n; i++) {
    bit[i] += a[i - 1];
    touched[i] = true;
    const [lo, hi] = range(i);
    yield snap({ [i]: "active" }, [lo, hi], `bit[${i}] += a[${i}] → ${bit[i]} = tổng a[${lo}..${hi}] (lowbit(${i}) = ${lowbit(i)}).`, L.buildAdd);
    const j = i + lowbit(i);
    if (j <= n) {
      bit[j] += bit[i];
      touched[j] = true;
      yield snap({ [i]: "path", [j]: "active" }, [lo, hi], `Đẩy bit[${i}] lên cha j = ${i} + ${lowbit(i)} = ${j}: bit[${j}] += ${bit[i]} → ${bit[j]}.`, L.buildPush);
    }
  }
  yield snap({}, null, `Dựng xong trong O(n): mỗi phần tử chỉ được đẩy lên đúng một cha.`, L.buildPush);

  for (let k = 0; k + 2 < ops.length; k += 3) {
    const type = Math.round(ops[k]);
    if (type === 1) {
      const x = Math.min(n, Math.max(1, Math.round(ops[k + 1])));
      const delta = ops[k + 2];
      a[x - 1] += delta;
      yield snap({}, null, `update(${x}, ${delta}): a[${x}] += ${delta} → ${a[x - 1]}. Mọi bit[i] có đoạn chứa vị trí ${x} cũng phải cộng ${delta}.`, L.updStart);
      const states: Record<number, FenwickRole> = {};
      let i = x;
      while (i <= n) {
        bit[i] += delta;
        states[i] = "active";
        const [lo, hi] = range(i);
        const next = i + lowbit(i);
        yield snap(
          states,
          [lo, hi],
          `bit[${i}] phụ trách [${lo}..${hi}] chứa vị trí ${x} → bit[${i}] += ${delta} = ${bit[i]}. Kế: i += lowbit(${i}) = ${lowbit(i)} → ${next}${next > n ? " (vượt n, dừng)" : ""}.`,
          L.updAdd
        );
        states[i] = "path";
        i = next;
      }
      yield snap(states, null, `Xong cập nhật: chỉ ${Object.keys(states).length} ô bị đổi, số bước tối đa ~ log₂ n.`, L.updAdd);
    } else {
      let l = Math.min(n, Math.max(1, Math.round(ops[k + 1])));
      let r = Math.min(n, Math.max(1, Math.round(ops[k + 2])));
      if (l > r) [l, r] = [r, l];
      yield snap({}, null, `query(${l}, ${r}) = prefix(${r}) − prefix(${l - 1}).`, L.qDiff);
      const sr = yield* prefix(r);
      const sl = yield* prefix(l - 1);
      yield snap({}, null, `Kết quả: tổng a[${l}..${r}] = prefix(${r}) − prefix(${l - 1}) = ${sr} − ${sl} = ${sr - sl}.`, L.qDiff, { "kết quả": sr - sl });
    }
  }
}

export const fenwickTree: AlgorithmModule = {
  meta: {
    slug: "fenwick-tree",
    name: "Fenwick Tree (BIT)",
    group: "Tree",
    level: "Olympiad",
    renderMode: "3d",
    summary:
      "Binary Indexed Tree: một mảng duy nhất, mỗi ô bit[i] giữ tổng lowbit(i) phần tử kết thúc tại i. Cập nhật và tính tổng tiền tố đều O(log n) với code ngắn hơn Segment Tree.",
  },
  code,
  run,
};
