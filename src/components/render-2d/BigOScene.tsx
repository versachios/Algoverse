"use client";
import type { BigOStep } from "@/algorithms/types";

const CURVES: {
  key: keyof BigOStep["ops"];
  label: string;
  color: string;
  fn: (n: number) => number;
}[] = [
  { key: "o1", label: "O(1)", color: "#54b589", fn: () => 1 },
  { key: "ologn", label: "O(log n)", color: "#4ea8de", fn: (n) => Math.max(1, Math.log2(n)) },
  { key: "on", label: "O(n)", color: "#c9b892", fn: (n) => n },
  { key: "onlogn", label: "O(n log n)", color: "#d97a4d", fn: (n) => n * Math.max(1, Math.log2(n)) },
  { key: "on2", label: "O(n²)", color: "#c75b49", fn: (n) => n * n },
  { key: "o2n", label: "O(2ⁿ)", color: "#9d4edd", fn: (n) => Math.pow(2, Math.min(n, 20)) },
];

export function BigOScene({ step }: { step: BigOStep }) {
  const { n, maxN, activeClass, ops } = step;
  const width = 560;
  const height = 270;
  const padL = 44;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const yCap = Math.max(20, maxN * maxN * 0.65);
  const toX = (valN: number) => padL + (valN / maxN) * plotW;
  const toY = (opsVal: number) => {
    const ratio = Math.min(1, Math.max(0, opsVal / yCap));
    return padT + plotH - ratio * plotH;
  };

  return (
    <div className="h-full w-full flex flex-col justify-between p-4 md:p-5 bg-[var(--color-canvas-bg)] select-none overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tech text-[var(--color-muted)]">
        <span>
          Đường cong tăng trưởng số phép tính · n ={" "}
          <strong className="text-[var(--color-text)] tabular-nums">{n}</strong>
        </span>
        <span className="text-[var(--color-signal-amber)] font-semibold">
          Trọng tâm: {activeClass}
        </span>
      </div>

      <div className="grid md:grid-cols-[1.4fr_1fr] gap-4 items-center flex-1 py-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full max-h-[260px]"
          role="img"
          aria-label="Biểu đồ so sánh độ phức tạp Big-O"
        >
          {/* Grid & Axes */}
          {[0.25, 0.5, 0.75, 1].map((t) => {
            const y = padT + plotH * (1 - t);
            return (
              <line
                key={t}
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                stroke="var(--color-hairline)"
                strokeDasharray="3 3"
                strokeWidth={1}
              />
            );
          })}
          <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="var(--color-hairline)" strokeWidth={1.5} />
          <line x1={padL} y1={padT + plotH} x2={width - padR} y2={padT + plotH} stroke="var(--color-hairline)" strokeWidth={1.5} />

          {/* Curves */}
          {CURVES.map((c) => {
            const samples = 24;
            const pts: string[] = [];
            for (let i = 0; i <= samples; i++) {
              const sampleN = Math.max(1, (i / samples) * maxN);
              pts.push(`${toX(sampleN).toFixed(1)},${toY(c.fn(sampleN)).toFixed(1)}`);
            }
            const isFocus = c.label === activeClass;
            return (
              <polyline
                key={c.key}
                fill="none"
                stroke={c.color}
                strokeWidth={isFocus ? 3.2 : 1.7}
                strokeOpacity={isFocus ? 1 : 0.6}
                points={pts.join(" ")}
              />
            );
          })}

          {/* Current n vertical cursor */}
          <line
            x1={toX(n)}
            y1={padT}
            x2={toX(n)}
            y2={padT + plotH}
            stroke="var(--color-signal-amber)"
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />
          <text
            x={toX(n)}
            y={height - 10}
            textAnchor="middle"
            fill="var(--color-signal-amber)"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            n={n}
          </text>
          <text
            x={padL - 6}
            y={padT + 8}
            textAnchor="end"
            fill="var(--color-muted)"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
          >
            ops
          </text>
        </svg>

        {/* Live operation count breakdown */}
        <div className="flex flex-col gap-1.5 font-mono-tech text-xs">
          {CURVES.map((c) => {
            const val = ops[c.key];
            const isFocus = c.label === activeClass;
            return (
              <div
                key={c.key}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded border ${
                  isFocus
                    ? "border-[var(--color-signal-amber)] bg-[var(--color-signal-amber-dim)]"
                    : "border-[var(--color-hairline)] bg-[var(--color-panel-raised)]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: c.color }}
                  />
                  <span className="font-medium text-[var(--color-text)]">{c.label}</span>
                </span>
                <span className="tabular-nums text-[var(--color-muted)]">
                  {val > 1_000_000 ? "> 10⁶" : val.toLocaleString("en-US")} ops
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
