import type { AlgorithmModule, AlgorithmStep, LinearStructItem } from "./types";

export const code = `#include <stack>
stack<int> st;
st.push(x);        // đẩy x lên đỉnh stack: O(1)
int v = st.top();  // xem phần tử ở đỉnh: O(1)
st.pop();          // lấy phần tử ở đỉnh ra: O(1)`;

/**
 * Input packing: pairs of (op, val)
 *   op = 1 -> push(val)
 *   op = 2 -> pop()
 *   op = 3 -> top()
 */
export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const items: LinearStructItem[] = [];
  let seq = 0;
  let opsCount = 0;

  const snap = (
    operationLabel: string,
    codeLine: number,
    explanation: string
  ): AlgorithmStep => {
    const view = items.map((it, idx) => ({
      ...it,
      pointerLabel: idx === items.length - 1 ? "TOP" : undefined,
    }));
    return {
      kind: "linear-struct",
      variant: "stack",
      items: view,
      operationLabel,
      highlights: [],
      codeLine,
      explanation,
      stats: { "Kích thước": items.length, "Thao tác": opsCount },
    };
  };

  yield snap("Khởi tạo", 2, "Khởi tạo ngăn xếp (Stack) rỗng theo nguyên tắc LIFO (vào sau ra trước).");

  for (let i = 0; i + 1 < input.length; i += 2) {
    const op = Math.round(input[i]);
    const val = input[i + 1];
    opsCount++;

    if (op === 2) {
      if (items.length === 0) {
        yield snap("pop() [rỗng]", 5, "Stack đang rỗng, không thể pop().");
        continue;
      }
      const topIdx = items.length - 1;
      items[topIdx] = { ...items[topIdx], role: "removed" };
      yield snap(`pop() → ${items[topIdx].value}`, 5, `Chuẩn bị lấy phần tử đỉnh (${items[topIdx].value}) ra khỏi Stack.`);
      items.pop();
      yield snap("pop() xong", 5, `Đã xóa phần tử khỏi đỉnh. Kích thước còn ${items.length}.`);
    } else if (op === 3) {
      if (items.length === 0) {
        yield snap("top() [rỗng]", 4, "Stack đang rỗng, không có phần tử đỉnh.");
        continue;
      }
      const topIdx = items.length - 1;
      items[topIdx] = { ...items[topIdx], role: "active" };
      yield snap(`top() == ${items[topIdx].value}`, 4, `Xem phần tử ở đỉnh Stack: giá trị là ${items[topIdx].value} (không xóa).`);
      items[topIdx] = { ...items[topIdx], role: "idle" };
    } else {
      const node: LinearStructItem = { id: `st-${seq++}`, value: val, role: "inserted" };
      items.push(node);
      yield snap(`push(${val})`, 3, `Đẩy ${val} lên đỉnh Stack (TOP). Độ phức tạp O(1).`);
      items[items.length - 1] = { ...node, role: "idle" };
    }
  }

  yield snap("Hoàn tất", 5, `Hoàn tất mô phỏng Stack với ${items.length} phần tử còn lại.`);
}

export const stackAlg: AlgorithmModule = {
  meta: {
    slug: "stack",
    name: "Stack (Ngăn xếp)",
    group: "Data Structures",
    level: "Cơ bản",
    renderMode: "2.5d",
    summary: "Cấu trúc LIFO (Last In, First Out): mọi thao tác push, pop, top đều diễn ra tại đỉnh Stack trong O(1).",
  },
  code,
  run,
};
