import type { AlgorithmModule, AlgorithmStep, IndexHighlight } from "./types";

export const code = `// Knuth-Morris-Pratt (KMP): tìm chuỗi mẫu P trong văn bản T
vector<int> kmpSearch(const vector<int>& T, const vector<int>& P) {
    int m = P.size(), n = T.size();
    vector<int> pi(m, 0), matches;
    for (int i = 1, j = 0; i < m; i++) {
        while (j > 0 && P[i] != P[j]) j = pi[j - 1];
        if (P[i] == P[j]) j++;
        pi[i] = j;
    }
    for (int i = 0, j = 0; i < n; i++) {
        while (j > 0 && T[i] != P[j]) j = pi[j - 1]; // lùi j nhờ bảng pi
        if (T[i] == P[j]) j++;
        if (j == m) { matches.push_back(i - m + 1); j = pi[j - 1]; }
    }
    return matches;
}`;

function parseInput(input: number[]): { pat: number[]; text: number[] } {
  const m = Math.min(6, Math.max(2, Math.round(input[0] ?? 3)));
  const rest = input.slice(1);
  const pat = rest.slice(0, m);
  const text = rest.slice(m);
  return {
    pat: pat.length > 0 ? pat : [1, 2, 1],
    text: text.length > 0 ? text : [1, 2, 3, 1, 2, 1, 2, 1],
  };
}

export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const { pat, text } = parseInput(input);
  const m = pat.length;
  const n = text.length;

  // Build LPS / pi table
  const pi = new Array<number>(m).fill(0);
  for (let i = 1, len = 0; i < m; i++) {
    while (len > 0 && pat[i] !== pat[len]) len = pi[len - 1];
    if (pat[i] === pat[len]) len++;
    pi[i] = len;
  }

  const matches: number[] = [];

  const snap = (
    i: number,
    j: number,
    codeLine: number,
    explanation: string,
    roleA: "comparing" | "sorted" | "swapping" = "comparing"
  ): AlgorithmStep => {
    const hlA: IndexHighlight[] =
      i >= 0 && i < n ? [{ index: i, role: roleA, label: `i=${i}` }] : [];
    const hlB: IndexHighlight[] =
      j >= 0 && j < m ? [{ index: j, role: roleA, label: `j=${j}` }] : [];

    return {
      kind: "dual-array",
      arrayA: text,
      arrayB: pat,
      highlightsA: hlA,
      highlightsB: hlB,
      labelA: "Văn bản T",
      labelB: "Mẫu P",
      result: [...pi],
      resultLabel: `Bảng prefix π[] (đã khớp: ${matches.length} vị trí)`,
      highlights: [],
      codeLine,
      explanation,
      stats: { "Số lần khớp": matches.length, "Độ dài P": m },
    };
  };

  yield snap(
    0,
    0,
    4,
    `Tính sẵn bảng prefix π = [${pi.join(", ")}] cho mẫu P. Bắt đầu đối chiếu từ i=0, j=0.`
  );

  let j = 0;
  for (let i = 0; i < n; i++) {
    yield snap(
      i,
      j,
      10,
      `So sánh T[${i}] = ${text[i]} với P[${j}] = ${pat[j]}.`
    );

    while (j > 0 && text[i] !== pat[j]) {
      const nextJ = pi[j - 1];
      yield snap(
        i,
        j,
        10,
        `Không khớp (${text[i]} ≠ ${pat[j]}): thay vì quay lại đầu, KMP nhảy j từ ${j} về π[${j - 1}] = ${nextJ}.`,
        "swapping"
      );
      j = nextJ;
    }

    if (text[i] === pat[j]) {
      j++;
      yield snap(
        i,
        Math.min(j - 1, m - 1),
        11,
        `Khớp ký tự ${text[i]}! Tăng j lên ${j}.`,
        "sorted"
      );
    }

    if (j === m) {
      const startPos = i - m + 1;
      matches.push(startPos);
      const nextJ = pi[j - 1];
      yield snap(
        i,
        m - 1,
        12,
        `Tìm thấy mẫu P xuất hiện tại vị trí bắt đầu ${startPos}! Tiếp tục đặt j = π[${j - 1}] = ${nextJ}.`,
        "sorted"
      );
      j = nextJ;
    }
  }

  yield snap(
    -1,
    -1,
    14,
    `Hoàn tất KMP trong O(n + m): tìm thấy ${matches.length} vị trí khớp${
      matches.length > 0 ? ` tại [${matches.join(", ")}]` : ""
    }.`
  );
}

export const kmp: AlgorithmModule = {
  meta: {
    slug: "kmp",
    name: "KMP — Khớp mẫu chuỗi (Prefix Function)",
    group: "Two Pointers",
    level: "Olympiad",
    renderMode: "2.5d",
    summary:
      "Tìm mọi vị trí xuất hiện của chuỗi mẫu P trong văn bản T trong thời gian tuyến tính O(n + m) nhờ bảng π[].",
  },
  code,
  run,
};
