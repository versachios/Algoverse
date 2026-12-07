import type { AlgorithmModule, AlgorithmStep, LinearStructItem } from "./types";

export const code = `#include <vector>
// Sinh mọi tập con của mảng a bằng Đệ quy Quay lui
void backtrack(int idx, const vector<int>& a, vector<int>& cur) {
    recordSubset(cur); // ghi nhận cấu hình hiện tại
    for (int i = idx; i < (int)a.size(); i++) {
        cur.push_back(a[i]);      // 1. Chọn a[i]
        backtrack(i + 1, a, cur); // 2. Đi sâu nhánh con
        cur.pop_back();           // 3. Hoàn tác (Unchoose)
    }
}`;

export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const nums = input.slice(0, 4); // max 4 items -> 16 subsets, concise playback
  const cur: { idx: number; val: number }[] = [];
  let subsetCount = 0;

  const snap = (
    operationLabel: string,
    codeLine: number,
    explanation: string,
    roleOverride: "idle" | "inserted" | "removed" | "active" = "idle"
  ): AlgorithmStep => {
    const items: LinearStructItem[] = cur.map((item, pos) => ({
      id: `sub-${item.idx}-${pos}`,
      value: item.val,
      role:
        pos === cur.length - 1
          ? roleOverride
          : roleOverride === "active"
          ? "active"
          : "idle",
      pointerLabel: pos === cur.length - 1 ? "TOP" : undefined,
    }));
    return {
      kind: "linear-struct",
      variant: "stack",
      items,
      operationLabel,
      highlights: [],
      codeLine,
      explanation,
      stats: { "Tập con": subsetCount, "Độ sâu": cur.length },
    };
  };

  yield snap(
    "Bắt đầu",
    3,
    `Sinh toàn bộ ${1 << nums.length} tập con của [${nums.join(", ")}] theo thứ tự từ điển.`
  );

  function* dfs(idx: number): Generator<AlgorithmStep, void, unknown> {
    subsetCount++;
    const label = cur.length === 0 ? "∅" : `{${cur.map((x) => x.val).join(", ")}}`;
    yield snap(
      `Ghi nhận ${label}`,
      4,
      `Ghi nhận tập con thứ ${subsetCount}: ${label}.`,
      "active"
    );

    for (let i = idx; i < nums.length; i++) {
      cur.push({ idx: i, val: nums[i] });
      yield snap(
        `Chọn ${nums[i]}`,
        6,
        `Chọn phần tử a[${i}] = ${nums[i]} vào nhánh hiện tại, chuẩn bị gọi đệ quy từ i = ${i + 1}.`,
        "inserted"
      );

      yield* dfs(i + 1);

      const popped = cur[cur.length - 1];
      yield snap(
        `Hoàn tác ${popped.val}`,
        8,
        `Thoát nhánh con — rút ${popped.val} ra khỏi cur[] (Unchoose) để thử lựa chọn tiếp theo.`,
        "removed"
      );
      cur.pop();
    }
  }

  yield* dfs(0);

  yield snap(
    `Xong (${subsetCount} tập)`,
    10,
    `Hoàn tất sinh đủ ${subsetCount} tập con của [${nums.join(", ")}].`
  );
}

export const subsetsBacktracking: AlgorithmModule = {
  meta: {
    slug: "subsets-backtracking",
    name: "Sinh tập con (Quay lui)",
    group: "Sorting",
    level: "Cơ bản",
    renderMode: "2.5d",
    summary:
      "Minh họa trực quan 3 bước cốt lõi của Quay lui: Chọn — Đi sâu — Hoàn tác trên ngăn xếp trạng thái.",
  },
  code,
  run,
};
