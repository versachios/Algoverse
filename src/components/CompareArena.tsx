"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getAlgorithm } from "@/algorithms";
import type { ArrayStep, IndexRole } from "@/algorithms/types";

const SORT_OPTIONS = [
  { slug: "bubble-sort", label: "Bubble Sort — O(n²)" },
  { slug: "selection-sort", label: "Selection Sort — O(n²)" },
  { slug: "insertion-sort", label: "Insertion Sort — O(n²)" },
  { slug: "quick-sort", label: "Quick Sort — O(n log n)" },
  { slug: "merge-sort", label: "Merge Sort — O(n log n)" },
  { slug: "heap-sort", label: "Heap Sort — O(n log n)" },
];

type PresetKind = "random" | "reversed" | "nearly";

function buildArray(kind: PresetKind, size = 14): number[] {
  if (kind === "reversed") {
    return Array.from({ length: size }, (_, i) => size - i);
  }
  if (kind === "nearly") {
    const arr = Array.from({ length: size }, (_, i) => i + 1);
    [arr[2], arr[5]] = [arr[5], arr[2]];
    [arr[8], arr[11]] = [arr[11], arr[8]];
    return arr;
  }
  return Array.from({ length: size }, () => Math.floor(Math.random() * 24) + 2);
}

function RaceLane({
  title,
  steps,
  cursor,
  finished,
  winner,
}: {
  title: string;
  steps: ArrayStep[];
  cursor: number;
  finished: boolean;
  winner: boolean;
}) {
  const safeIdx = Math.min(cursor, Math.max(0, steps.length - 1));
  const step = steps[safeIdx];
  if (!step) return null;

  const max = Math.max(1, ...step.array.map((v) => Math.abs(v)));
  const roleMap = new Map<number, IndexRole>();
  for (const h of step.highlights) roleMap.set(h.index, h.role);
  const progressPct = Math.round(((safeIdx + 1) / Math.max(1, steps.length)) * 100);

  return (
    <div className="blueprint-frame rounded-md p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display font-semibold text-base text-[var(--color-text)]">
          {title}
        </h3>
        {winner ? (
          <span className="inline-flex items-center gap-1 text-xs font-mono-tech text-[var(--color-signal-emerald)] font-semibold">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
              <path d="M4 22h16" />
              <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
              <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
              <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
            <span>Về đích trước!</span>
          </span>
        ) : finished ? (
          <span className="text-xs font-mono-tech text-[var(--color-signal-gold)]">
            Hoàn tất
          </span>
        ) : (
          <span className="text-xs font-mono-tech text-[var(--color-muted)] tabular-nums">
            {progressPct}%
          </span>
        )}
      </div>

      <div className="h-52 rounded border border-[var(--color-hairline)] bg-[var(--color-canvas-bg)] p-3 flex items-end gap-1.5">
        {step.array.map((v, i) => {
          const role = roleMap.get(i) ?? "default";
          const hPct = Math.max(10, Math.round((v / max) * 100));
          const barColor =
            role === "comparing"
              ? "bg-[var(--color-signal-amber)]"
              : role === "swapping"
              ? "bg-[var(--color-signal-rose)]"
              : role === "sorted"
              ? "bg-[var(--color-signal-gold)]"
              : "bg-[var(--color-hairline)]";

          return (
            <div key={i} className="flex-1 h-full flex flex-col justify-end items-center gap-1">
              <div
                className={`w-full rounded-t transition-[height,background-color] duration-100 ${barColor}`}
                style={{ height: `${hPct}%` }}
              />
              <span className="text-[10px] font-mono-tech text-[var(--color-muted)] tabular-nums">
                {v}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech text-[var(--color-muted)] tabular-nums">
        <span>
          Bước: <strong className="text-[var(--color-text)]">{safeIdx + 1}</strong> / {steps.length}
        </span>
        <div className="flex items-center gap-3">
          {step.stats &&
            Object.entries(step.stats).map(([k, v]) => (
              <span key={k}>
                {k}: <strong className="text-[var(--color-text)]">{v}</strong>
              </span>
            ))}
        </div>
      </div>

      <p className="text-xs text-[var(--color-muted)] min-h-[2.25rem]">
        {step.explanation}
      </p>
    </div>
  );
}

export function CompareArena() {
  const [leftSlug, setLeftSlug] = useState("bubble-sort");
  const [rightSlug, setRightSlug] = useState("quick-sort");
  const [inputArr, setInputArr] = useState<number[]>(() => buildArray("reversed", 14));
  const [cursor, setCursor] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(140);

  const leftSteps = useMemo(
    () => [...getAlgorithm(leftSlug).run(inputArr)] as ArrayStep[],
    [leftSlug, inputArr]
  );
  const rightSteps = useMemo(
    () => [...getAlgorithm(rightSlug).run(inputArr)] as ArrayStep[],
    [rightSlug, inputArr]
  );

  const maxSteps = Math.max(leftSteps.length, rightSteps.length);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setCursor((c) => {
        if (c + 1 >= maxSteps - 1) {
          setPlaying(false);
          return maxSteps - 1;
        }
        return c + 1;
      });
    }, speedMs);
    return () => clearInterval(id);
  }, [playing, speedMs, maxSteps]);

  const applyPreset = (kind: PresetKind) => {
    setPlaying(false);
    setCursor(0);
    setInputArr(buildArray(kind, 14));
  };

  const leftFinished = cursor >= leftSteps.length - 1;
  const rightFinished = cursor >= rightSteps.length - 1;
  const leftWinner = leftFinished && leftSteps.length <= rightSteps.length;
  const rightWinner = rightFinished && rightSteps.length < leftSteps.length;

  return (
    <div className="mx-auto max-w-6xl w-full px-4 md:px-6 py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Link href="/" className="control-btn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          <span>Về trang chủ</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => applyPreset("random")} className="control-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22" />
              <path d="m18 2 4 4-4 4" />
              <path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2" />
              <path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8" />
              <path d="m18 14 4 4-4 4" />
            </svg>
            <span>Mảng ngẫu nhiên</span>
          </button>
          <button type="button" onClick={() => applyPreset("reversed")} className="control-btn">
            <span>Mảng đảo ngược</span>
          </button>
          <button type="button" onClick={() => applyPreset("nearly")} className="control-btn">
            <span>Gần sắp xếp</span>
          </button>
        </div>
      </div>

      <header className="flex flex-col gap-2">
        <div className="text-xs font-mono-tech text-[var(--color-signal-amber)]">
          Công cụ tương tác · So sánh song song
        </div>
        <h1 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-[var(--color-text)]">
          Đấu trường Thuật toán Sort
        </h1>
        <p className="text-[var(--color-muted)] max-w-2xl text-sm md:text-base">
          Chạy song song hai thuật toán trên cùng một mảng đầu vào để thấy sự khác biệt trực tiếp về số bước, số phép so sánh và số lần hoán đổi.
        </p>
      </header>

      <div className="blueprint-frame rounded-md p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-mono-tech text-[var(--color-muted)]">
            <span>Bên A:</span>
            <select
              value={leftSlug}
              onChange={(e) => {
                setPlaying(false);
                setCursor(0);
                setLeftSlug(e.target.value);
              }}
              className="bg-[var(--color-panel-raised)] border border-[var(--color-hairline)] rounded px-2.5 py-1.5 text-sm text-[var(--color-text)]"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.slug} value={o.slug}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>

          <span className="text-xs font-mono-tech text-[var(--color-signal-amber)] font-semibold">
            VS
          </span>

          <label className="flex items-center gap-2 text-xs font-mono-tech text-[var(--color-muted)]">
            <span>Bên B:</span>
            <select
              value={rightSlug}
              onChange={(e) => {
                setPlaying(false);
                setCursor(0);
                setRightSlug(e.target.value);
              }}
              className="bg-[var(--color-panel-raised)] border border-[var(--color-hairline)] rounded px-2.5 py-1.5 text-sm text-[var(--color-text)]"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.slug} value={o.slug}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setCursor(0);
            }}
            className="control-btn"
            aria-label="Đặt lại cuộc đua"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>Đặt lại</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (cursor >= maxSteps - 1) setCursor(0);
              setPlaying((p) => !p);
            }}
            className="control-btn !border-[var(--color-signal-amber)] !text-[var(--color-signal-amber)] min-w-[126px]"
          >
            {playing ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="4" height="16" x="6" y="4" />
                  <rect width="4" height="16" x="14" y="4" />
                </svg>
                <span>Tạm dừng</span>
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="6 3 20 12 6 21 6 3" />
                </svg>
                <span>Bắt đầu đua</span>
              </>
            )}
          </button>

          <label className="flex items-center gap-2 text-xs font-mono-tech text-[var(--color-muted)] pl-1">
            <span>Tốc độ: {speedMs}ms</span>
            <input
              type="range"
              min={40}
              max={500}
              step={20}
              value={540 - speedMs}
              onChange={(e) => setSpeedMs(540 - Number(e.target.value))}
              className="accent-[color:var(--color-signal-amber)] w-24 cursor-pointer"
            />
          </label>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <RaceLane
          title={getAlgorithm(leftSlug).meta.name}
          steps={leftSteps}
          cursor={cursor}
          finished={leftFinished}
          winner={leftWinner}
        />
        <RaceLane
          title={getAlgorithm(rightSlug).meta.name}
          steps={rightSteps}
          cursor={cursor}
          finished={rightFinished}
          winner={rightWinner}
        />
      </div>
    </div>
  );
}
