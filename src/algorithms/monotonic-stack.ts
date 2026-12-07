import type { AlgorithmModule, AlgorithmStep, LinearStructItem } from "./types";

export const code = `#include <stack>
#include <vector>
// Tìm phần tử lớn hơn gần nhất bên phải (Next Greater Element)
vector<int> nextGreater(const vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1);
    stack<int> st; // lưu chỉ số, giữ a[st] giảm dần
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.top()] < a[i]) {
            ans[st.top()] = a[i];
            st.pop(); // loại phần tử nhỏ hơn a[i]
        }
        st.push(i);   // đẩy i vào stack đơn điệu
    }
    return ans;
}`;

export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const arr = input.slice(0, 12);
  const stack: { idx: number; val: number }[] = [];
  const ans = new Array<number>(arr.length).fill(-1);
  let pops = 0;

  const snap = (
    operationLabel: string,
    codeLine: number,
    explanation: string,
    activeIdx = -1,
    removingTop = false
  ): AlgorithmStep => {
    const items: LinearStructItem[] = stack.map((entry, pos) => ({
      id: `ms-${entry.idx}`,
      value: entry.val,
      role:
        removingTop && pos === stack.length - 1
          ? "removed"
          : pos === stack.length - 1
          ? "active"
          : "idle",
      pointerLabel:
        pos === stack.length - 1 ? `TOP (i=${entry.idx})` : `i=${entry.idx}`,
    }));
    return {
      kind: "linear-struct",
      variant: "stack",
      items,
      operationLabel,
      highlights: [],
      codeLine,
      explanation,
      stats: {
        "Kích thước": stack.length,
        "Lần pop": pops,
        ...(activeIdx >= 0 ? { "Đang xét": arr[activeIdx] } : {}),
      },
    };
  };

  yield snap(
    "Khởi tạo",
    6,
    `Khởi tạo Monotonic Stack rỗng để tìm phần tử lớn hơn bên phải cho ${arr.length} số [${arr.join(", ")}].`
  );

  for (let i = 0; i < arr.length; i++) {
    const cur = arr[i];
    yield snap(
      `Xét a[${i}] = ${cur}`,
      7,
      `Duyệt tới a[${i}] = ${cur}. Kiểm tra đỉnh stack xem có phần tử nào nhỏ hơn ${cur} không.`,
      i
    );

    while (stack.length > 0 && stack[stack.length - 1].val < cur) {
      const top = stack[stack.length - 1];
      yield snap(
        `NGE(${top.val}) = ${cur}`,
        9,
        `Đỉnh stack ${top.val} < ${cur} → phần tử lớn hơn bên phải của a[${top.idx}] = ${top.val} là ${cur}.`,
        i,
        true
      );
      ans[top.idx] = cur;
      stack.pop();
      pops++;
      yield snap(
        `Pop ${top.val}`,
        10,
        `Đã pop ${top.val} khỏi stack để duy trì tính đơn điệu giảm từ đáy lên đỉnh.`,
        i
      );
    }

    stack.push({ idx: i, val: cur });
    yield snap(
      `Push ${cur}`,
      12,
      `Đẩy a[${i}] = ${cur} vào stack. Tổng độ phức tạp vẫn là O(n) vì mỗi phần tử vào/ra tối đa 1 lần.`,
      i
    );
  }

  yield snap(
    `Xong: [${ans.join(", ")}]`,
    14,
    `Hoàn tất! Mảng Next Greater Element là [${ans.join(", ")}] (các phần tử còn lại trong stack có kết quả -1).`
  );
}

export const monotonicStack: AlgorithmModule = {
  meta: {
    slug: "monotonic-stack",
    name: "Monotonic Stack (Ngăn xếp đơn điệu)",
    group: "Data Structures",
    level: "Cấp 2 - Cấp 3",
    renderMode: "2.5d",
    summary:
      "Duy trì thứ tự tăng hoặc giảm đơn điệu trong Stack để tìm phần tử lớn/nhỏ hơn gần nhất trong O(n).",
  },
  code,
  run,
};
