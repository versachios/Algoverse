"use client";
import { motion, AnimatePresence } from "framer-motion";
import type { LinearNodeRole, LinearStructStep } from "@/algorithms/types";

const NODE_STYLE: Record<LinearNodeRole, string> = {
  idle: "bg-[var(--color-panel-raised)] border-[var(--color-hairline)] text-[var(--color-text)]",
  active: "bg-[var(--color-signal-amber-dim)] border-[var(--color-signal-amber)] text-[var(--color-signal-amber)] font-semibold",
  inserted: "bg-[var(--color-signal-emerald-dim)] border-[var(--color-signal-emerald)] text-[var(--color-signal-emerald)] font-semibold",
  removed: "bg-[var(--color-signal-rose-dim)] border-[var(--color-signal-rose)] text-[var(--color-signal-rose)] font-semibold",
  found: "bg-[var(--color-signal-gold-dim)] border-[var(--color-signal-gold)] text-[var(--color-signal-gold)] font-semibold",
};

export function LinearStructScene({ step }: { step: LinearStructStep }) {
  const { variant, items, operationLabel } = step;
  return (
    <div className="h-full w-full flex flex-col justify-between p-4 md:p-6 bg-[var(--color-canvas-bg)] select-none overflow-auto">
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech text-[var(--color-muted)]">
        <span>
          {variant === "stack"
            ? "Stack (LIFO — Vào sau ra trước)"
            : variant === "queue"
            ? "Queue (FIFO — Vào trước ra trước)"
            : "Singly Linked List (Danh sách liên kết đơn)"}
        </span>
        <span className="text-[var(--color-signal-amber)] font-semibold">{operationLabel}</span>
      </div>

      <div className="flex-1 flex items-center justify-center py-4">
        {variant === "stack" ? (
          <div className="flex flex-col-reverse items-center gap-1.5 min-w-[160px] px-5 pt-4 pb-3 border-x-2 border-b-2 border-[var(--color-hairline)] rounded-b-xl bg-[var(--color-panel)]/40">
            {items.length === 0 ? (
              <div className="py-10 text-xs font-mono-tech text-[var(--color-muted)]">Stack rỗng</div>
            ) : (
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: -14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.16 }}
                    className={`relative w-36 h-10 rounded-md border-2 flex items-center justify-center font-mono-tech text-sm tabular-nums ${NODE_STYLE[item.role]}`}
                  >
                    <span>{item.value}</span>
                    {item.pointerLabel && (
                      <span className="absolute -right-16 text-[11px] font-mono-tech text-[var(--color-signal-amber)]">
                        ← {item.pointerLabel}
                      </span>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {items.length === 0 ? (
              <div className="px-6 py-8 border border-dashed border-[var(--color-hairline)] rounded-md text-xs font-mono-tech text-[var(--color-muted)]">
                {variant === "queue" ? "Queue rỗng" : "HEAD → NULL"}
              </div>
            ) : (
              <>
                {items.map((item, idx) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <div className="relative flex flex-col items-center">
                      {item.pointerLabel && (
                        <span className="mb-1.5 text-[11px] font-mono-tech font-semibold text-[var(--color-signal-amber)]">
                          {item.pointerLabel}
                        </span>
                      )}
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`rounded-md border-2 flex items-center overflow-hidden font-mono-tech text-sm tabular-nums ${NODE_STYLE[item.role]}`}
                      >
                        <span className="px-3.5 py-2.5">{item.value}</span>
                        {variant === "linked-list" && (
                          <span className="px-2 py-2.5 text-[10px] border-l border-current/25 opacity-75">next</span>
                        )}
                      </motion.div>
                    </div>
                    {variant === "linked-list" ? (
                      <span className="text-sm font-mono-tech text-[var(--color-muted)]">→</span>
                    ) : (
                      idx < items.length - 1 && <span className="text-xs font-mono-tech text-[var(--color-muted)]">|</span>
                    )}
                  </div>
                ))}
                {variant === "linked-list" && (
                  <span className="text-xs font-mono-tech text-[var(--color-muted)] px-2 py-1 border border-[var(--color-hairline)] rounded">
                    NULL
                  </span>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono-tech text-[var(--color-muted)]">
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--color-signal-emerald)]" />Vừa thêm</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--color-signal-amber)]" />Đang duyệt / Đầu</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--color-signal-rose)]" />Chuẩn bị xóa / Pop</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--color-signal-gold)]" />Tìm thấy</span>
      </div>
    </div>
  );
}
