import type { AlgorithmModule, AlgorithmStep, LinearStructItem } from "./types";

export const code = `#include <queue>
queue<int> q;
q.push(x);          // thêm x vào cuối hàng đợi (REAR): O(1)
int v = q.front();  // xem phần tử đầu hàng (FRONT): O(1)
q.pop();            // lấy phần tử đầu hàng ra: O(1)`;

/**
 * Input packing: pairs of (op, val)
 *   op = 1 -> push(val)
 *   op = 2 -> pop()
 *   op = 3 -> front()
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
      pointerLabel:
        items.length === 1
          ? "FRONT/REAR"
          : idx === 0
          ? "FRONT"
          : idx === items.length - 1
          ? "REAR"
          : undefined,
    }));
    return {
      kind: "linear-struct",
      variant: "queue",
      items: view,
      operationLabel,
      highlights: [],
      codeLine,
      explanation,
      stats: { "Kích thước": items.length, "Thao tác": opsCount },
    };
  };

  yield snap("Khởi tạo", 2, "Khởi tạo hàng đợi (Queue) rỗng theo nguyên tắc FIFO (vào trước ra trước).");

  for (let i = 0; i + 1 < input.length; i += 2) {
    const op = Math.round(input[i]);
    const val = input[i + 1];
    opsCount++;

    if (op === 2) {
      if (items.length === 0) {
        yield snap("pop() [rỗng]", 5, "Queue đang rỗng, không thể lấy phần tử ở đầu hàng.");
        continue;
      }
      items[0] = { ...items[0], role: "removed" };
      yield snap(`pop() → ${items[0].value}`, 5, `Lấy phần tử đầu hàng (${items[0].value}) ra khỏi Queue.`);
      items.shift();
      yield snap("pop() xong", 5, `Đã dịch FRONT sang phần tử kế tiếp. Kích thước còn ${items.length}.`);
    } else if (op === 3) {
      if (items.length === 0) {
        yield snap("front() [rỗng]", 4, "Queue đang rỗng.");
        continue;
      }
      items[0] = { ...items[0], role: "active" };
      yield snap(`front() == ${items[0].value}`, 4, `Phần tử đầu hàng (FRONT) hiện tại là ${items[0].value}.`);
      items[0] = { ...items[0], role: "idle" };
    } else {
      const node: LinearStructItem = { id: `q-${seq++}`, value: val, role: "inserted" };
      items.push(node);
      yield snap(`push(${val})`, 3, `Thêm ${val} vào cuối hàng đợi (REAR) trong O(1).`);
      items[items.length - 1] = { ...node, role: "idle" };
    }
  }

  yield snap("Hoàn tất", 5, `Hoàn tất mô phỏng Queue với ${items.length} phần tử.`);
}

export const queueAlg: AlgorithmModule = {
  meta: {
    slug: "queue",
    name: "Queue (Hàng đợi)",
    group: "Data Structures",
    level: "Cơ bản",
    renderMode: "2.5d",
    summary: "Cấu trúc FIFO (First In, First Out): thêm ở cuối (REAR) và lấy ra ở đầu (FRONT) đều đạt O(1).",
  },
  code,
  run,
};
