import type { AlgorithmModule, AlgorithmStep, GridCellRole } from "./types";

export const code = `#include <vector>
// Đổi tiền tối thiểu: dp[s] = số đồng xu ít nhất để tạo tổng s
int coinChange(int S, const vector<int>& coins) {
    const int INF = 1e9;
    vector<int> dp(S + 1, INF);
    dp[0] = 0;
    for (int s = 1; s <= S; s++) {
        for (int c : coins) {
            if (s - c >= 0 && dp[s - c] + 1 < dp[s])
                dp[s] = dp[s - c] + 1;
        }
    }
    return dp[S] >= INF ? -1 : dp[S];
}`;

const INF_DISPLAY = 99;

function snap(
  row: number[],
  explanation: string,
  codeLine: number,
  cellStates: Record<string, GridCellRole> = {},
  stats?: Record<string, number>
): AlgorithmStep {
  return {
    kind: "grid",
    grid: [[...row]],
    cellStates,
    highlights: [],
    codeLine,
    explanation,
    stats,
  };
}

export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const S = Math.min(12, Math.max(2, Math.round(input[0] ?? 8)));
  const coins = input
    .slice(1)
    .map((x) => Math.round(x))
    .filter((x) => x > 0 && x <= S);
  const usedCoins = coins.length > 0 ? coins : [1, 3, 4];

  const dp = new Array<number>(S + 1).fill(INF_DISPLAY);
  dp[0] = 0;
  const key = (c: number) => `0-${c}`;

  yield snap(
    dp,
    `Khởi tạo dp[0] = 0, các tổng s = 1..${S} đặt = 99 (vô cùng). Mệnh giá xu: [${usedCoins.join(", ")}].`,
    5,
    { [key(0)]: "filled" },
    { "Mục tiêu S": S }
  );

  for (let s = 1; s <= S; s++) {
    yield snap(
      dp,
      `Tính số xu ít nhất để đổi tổng s = ${s}.`,
      7,
      { [key(s)]: "computing" },
      { "Tổng đang xét": s }
    );

    for (const c of usedCoins) {
      if (s - c >= 0) {
        const cand = dp[s - c] + 1;
        const improved = cand < dp[s];
        yield snap(
          dp,
          `Thử dùng xu ${c}: từ dp[${s - c}] = ${dp[s - c]} → cần ${cand} xu${
            improved ? ` (tốt hơn ${dp[s]} → cập nhật!)` : " (không tối ưu hơn)"
          }.`,
          9,
          { [key(s)]: "computing", [key(s - c)]: "source" },
          { "Tổng đang xét": s, "Xu thử": c }
        );
        if (improved) dp[s] = cand;
      }
    }

    yield snap(
      dp,
      `Chốt dp[${s}] = ${dp[s] >= INF_DISPLAY ? "không đổi được" : dp[s]}.`,
      10,
      { [key(s)]: "filled" },
      { "Tổng đang xét": s }
    );
  }

  yield snap(
    dp,
    dp[S] >= INF_DISPLAY
      ? `Hoàn tất: Không thể đổi được tổng ${S} từ các xu [${usedCoins.join(", ")}].`
      : `Hoàn tất! Số xu ít nhất để tạo tổng ${S} là dp[${S}] = ${dp[S]}.`,
    13,
    { [key(S)]: "filled" },
    { "Đáp án dp[S]": dp[S] >= INF_DISPLAY ? -1 : dp[S] }
  );
}

export const coinChange: AlgorithmModule = {
  meta: {
    slug: "coin-change",
    name: "Coin Change (Đổi tiền tối thiểu)",
    group: "DP",
    level: "Cấp 2 - Cấp 3",
    renderMode: "3d",
    summary:
      "Quy hoạch động 1D kinh điển: tìm số đồng xu ít nhất để ghép thành tổng S bằng công thức dp[s] = min(dp[s - c] + 1).",
  },
  code,
  run,
};
