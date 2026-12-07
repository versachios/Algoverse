import type { AlgorithmModule, AlgorithmStep, LinearStructItem } from "./types";

export const code = `struct Node { int val; Node* next; };
void pushFront(Node*& head, int x) {
    head = new Node{x, head};               // O(1)
}
void pushBack(Node*& head, int x) {
    Node* cur = head;
    while (cur->next) cur = cur->next;      // O(n) duyệt tới cuối
    cur->next = new Node{x, nullptr};
}
bool eraseVal(Node*& head, int x) {         // tìm và ngắt con trỏ O(n)
    // cập nhật prev->next = cur->next
}`;

/**
 * Input packing: pairs of (op, val)
 *   op = 1 -> pushBack(val)
 *   op = 2 -> pushFront(val)
 *   op = 3 -> find(val)
 *   op = 4 -> erase(val)
 */
export function* run(input: number[]): Generator<AlgorithmStep, void, unknown> {
  const items: LinearStructItem[] = [];
  let seq = 0;
  let opsCount = 0;

  const snap = (
    operationLabel: string,
    codeLine: number,
    explanation: string,
    activeIndex = -1
  ): AlgorithmStep => {
    const view = items.map((it, idx) => {
      const tags: string[] = [];
      if (idx === 0) tags.push("HEAD");
      if (idx === activeIndex) tags.push("CUR");
      return {
        ...it,
        pointerLabel: tags.length > 0 ? tags.join("·") : undefined,
      };
    });
    return {
      kind: "linear-struct",
      variant: "linked-list",
      items: view,
      operationLabel,
      highlights: [],
      codeLine,
      explanation,
      stats: { "Số nút": items.length, "Thao tác": opsCount },
    };
  };

  yield snap("HEAD → NULL", 1, "Khởi tạo danh sách liên kết đơn rỗng.");

  for (let i = 0; i + 1 < input.length; i += 2) {
    const op = Math.round(input[i]);
    const val = input[i + 1];
    opsCount++;

    if (op === 2) {
      const node: LinearStructItem = { id: `ll-${seq++}`, value: val, role: "inserted" };
      items.unshift(node);
      yield snap(`pushFront(${val})`, 3, `Chèn nút ${val} vào đầu danh sách, trỏ next tới HEAD cũ — O(1).`);
      items[0] = { ...items[0], role: "idle" };
    } else if (op === 3 || op === 4) {
      let foundIdx = -1;
      for (let j = 0; j < items.length; j++) {
        items[j] = { ...items[j], role: "active" };
        yield snap(
          `${op === 3 ? "find" : "erase"}(${val}) · tại ${items[j].value}`,
          10,
          `Duyệt từ HEAD: kiểm tra nút có giá trị ${items[j].value}.`,
          j
        );
        if (items[j].value === val) {
          foundIdx = j;
          break;
        }
        items[j] = { ...items[j], role: "idle" };
      }
      if (foundIdx === -1) {
        yield snap(`Không thấy ${val}`, 10, `Đã duyệt hết tới NULL, không tìm thấy giá trị ${val}.`);
      } else if (op === 3) {
        items[foundIdx] = { ...items[foundIdx], role: "found" };
        yield snap(`Tìm thấy ${val}`, 10, `Tìm thấy nút mang giá trị ${val} tại vị trí thứ ${foundIdx + 1}.`, foundIdx);
        items[foundIdx] = { ...items[foundIdx], role: "idle" };
      } else {
        items[foundIdx] = { ...items[foundIdx], role: "removed" };
        yield snap(`Xóa ${val}`, 11, `Nối lại con trỏ prev->next = cur->next để gỡ nút ${val}.`, foundIdx);
        items.splice(foundIdx, 1);
        yield snap(`Đã xóa ${val}`, 11, `Hoàn tất xóa nút ${val}. Còn lại ${items.length} nút.`);
      }
    } else {
      for (let j = 0; j < items.length; j++) {
        items[j] = { ...items[j], role: "active" };
        yield snap(`pushBack(${val}) · duyệt`, 7, `Đi theo con trỏ next đến nút ${items[j].value}.`, j);
        items[j] = { ...items[j], role: "idle" };
      }
      const node: LinearStructItem = { id: `ll-${seq++}`, value: val, role: "inserted" };
      items.push(node);
      yield snap(`pushBack(${val})`, 8, `Gắn nút mới ${val} vào cuối danh sách (next = NULL).`);
      items[items.length - 1] = { ...items[items.length - 1], role: "idle" };
    }
  }

  yield snap("Hoàn tất", 12, `Danh sách hiện có ${items.length} nút.`);
}

export const linkedListAlg: AlgorithmModule = {
  meta: {
    slug: "linked-list",
    name: "Linked List (Danh sách liên kết)",
    group: "Data Structures",
    level: "Cơ bản",
    renderMode: "2.5d",
    summary: "Chuỗi nút liên kết bằng con trỏ next: chèn đầu O(1), tìm kiếm và chèn/xóa giữa mất O(n) duyệt tuyến tính.",
  },
  code,
  run,
};
