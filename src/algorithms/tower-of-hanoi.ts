import type { AlgorithmModule, AlgorithmStep } from "./types";

export const code = `void hanoi(int n, char from, char to, char via) {
    if (n == 0) return;
    hanoi(n - 1, from, via, to);   // dời n-1 đĩa trên cùng sang cột trung gian
    cout << "Dời đĩa " << n << ": " << from << " -> " << to << "\\n";
    hanoi(n - 1, via, to, from);   // dời n-1 đĩa đó về đè lên đĩa n
}

// gọi: hanoi(n, 'A', 'C', 'B');   // tổng số bước = 2^n - 1`;

const L_CALL = 8;
const L_MOVE = 4;
const L_DONE = 6;

const NAMES = ["A", "B", "C"];

/** Input packing: [n] — số đĩa, giới hạn 1..6 để mô phỏng không quá dài (2^6 - 1 = 63 bước). */
export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const n = Math.max(1, Math.min(6, Math.round(input[0] ?? 3)));
  const total = 2 ** n - 1;
  const pegs: number[][] = [Array.from({ length: n }, (_, i) => n - i), [], []];
  let count = 0;

  const snap = (
    moved: number | null,
    from: number | null,
    to: number | null,
    explanation: string,
    codeLine: number,
    depth = 0
  ): AlgorithmStep => ({
    kind: "hanoi",
    numDisks: n,
    pegs: pegs.map((p) => [...p]),
    moved,
    moveFrom: from,
    moveTo: to,
    highlights: [],
    codeLine,
    explanation,
    stats: { "bước": count, "tối thiểu": total, "độ sâu": depth },
  });

  function* hanoi(k: number, from: number, to: number, via: number, depth: number): Generator<AlgorithmStep, void, unknown> {
    if (k === 0) return;
    yield* hanoi(k - 1, from, via, to, depth + 1);
    const disk = pegs[from].pop()!;
    pegs[to].push(disk);
    count++;
    const ctx =
      k === 1
        ? `hanoi(1, ${NAMES[from]}→${NAMES[to]}): đĩa nhỏ nhất đi thẳng, không cần cột trung gian.`
        : `hanoi(${k}, ${NAMES[from]}→${NAMES[to]}): ${k - 1} đĩa nhỏ hơn đã nằm ở cột ${NAMES[via]}, giờ dời đĩa ${k} từ ${NAMES[from]} sang ${NAMES[to]}.`;
    yield snap(disk, from, to, `Bước ${count}/${total} — ${ctx}`, L_MOVE, depth);
    yield* hanoi(k - 1, via, to, from, depth + 1);
  }

  yield snap(
    null,
    null,
    null,
    `${n} đĩa đang xếp ở cột A. Mục tiêu: dời hết sang cột C, mỗi lần 1 đĩa, không bao giờ đặt đĩa to lên đĩa nhỏ. Cần đúng 2^${n} − 1 = ${total} bước.`,
    L_CALL
  );
  yield* hanoi(n, 0, 2, 1, 0);
  yield snap(null, null, null, `Hoàn tất: cả ${n} đĩa đã sang cột C sau ${count} bước = 2^${n} − 1 (mức tối thiểu).`, L_DONE);
}

export const towerOfHanoi: AlgorithmModule = {
  meta: {
    slug: "tower-of-hanoi",
    name: "Tháp Hà Nội (Tower of Hanoi)",
    group: "Sorting",
    level: "Cấp 2 - Cấp 3",
    renderMode: "3d",
    summary:
      "Bài toán đệ quy kinh điển: dời n đĩa từ cột A sang cột C qua cột B, mỗi lần một đĩa và không đặt đĩa to lên đĩa nhỏ. Chia thành 3 việc: dời n-1 đĩa đi, dời đĩa lớn nhất, dời n-1 đĩa về.",
  },
  code,
  run,
};
