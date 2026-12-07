"use client";
import { useEffect, useRef } from "react";
import { usePlaybackStore } from "@/store/playback-store";

function tickColorFor(step: { highlights: { role: string }[] }) {
  if (step.highlights.some((h) => h.role === "swapping")) return "var(--color-signal-rose)";
  if (step.highlights.some((h) => h.role === "comparing")) return "var(--color-signal-amber)";
  if (step.highlights.some((h) => h.role === "sorted")) return "var(--color-signal-gold)";
  return "var(--color-hairline)";
}

export function StepTrace({ onFinish }: { onFinish?: () => void }) {
  const { steps, cursor, playing, speedMs, toggle, next, prev, reset, seek, setSpeed } = usePlaybackStore();
  const step = steps[cursor];
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (playing) {
      intervalRef.current = window.setInterval(() => {
        usePlaybackStore.getState().next();
      }, speedMs);
    }
    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current);
    };
  }, [playing, speedMs]);

  useEffect(() => {
    if (steps.length > 1 && cursor === steps.length - 1 && onFinish) onFinish();
  }, [cursor, steps.length, onFinish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Space") {
        e.preventDefault();
        usePlaybackStore.getState().toggle();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        usePlaybackStore.getState().next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        usePlaybackStore.getState().prev();
      } else if (e.key === "r" || e.key === "R") {
        usePlaybackStore.getState().reset();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!step) return null;

  return (
    <div className="blueprint-frame rounded-md p-3.5 flex flex-col gap-3">
      <div className="relative h-9 flex items-end gap-[2px] overflow-x-auto pb-1">
        {steps.map((s, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Bước ${i + 1}`}
            onClick={() => seek(i)}
            className="shrink-0 min-w-[4px] flex-1 max-w-[10px] rounded-t-sm transition-[height,opacity] duration-150 cursor-pointer"
            style={{
              height: i === cursor ? "100%" : "55%",
              background: i === cursor ? "var(--color-signal-amber)" : tickColorFor(s),
              opacity: i <= cursor ? 1 : 0.35,
            }}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={reset} className="control-btn !px-2.5" aria-label="Về đầu (R)" title="Về đầu (R)">⏮</button>
          <button type="button" onClick={prev} disabled={cursor === 0} className="control-btn !px-2.5" aria-label="Lùi 1 bước (←)" title="Lùi 1 bước (←)">‹</button>
          <button
            type="button"
            onClick={toggle}
            className="control-btn min-w-[92px] !border-[var(--color-signal-amber)] !text-[var(--color-signal-amber)]"
            aria-label={playing ? "Tạm dừng (Space)" : "Chạy (Space)"}
          >
            {playing ? "⏸ Dừng" : "▶ Chạy"}
          </button>
          <button type="button" onClick={next} disabled={cursor >= steps.length - 1} className="control-btn !px-2.5" aria-label="Tiến 1 bước (→)" title="Tiến 1 bước (→)">›</button>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-[var(--color-muted)]">
          <span className="tabular-nums text-[var(--color-text)]">
            Bước {String(cursor + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")}
          </span>
          {step.stats && Object.entries(step.stats).map(([k, v]) => (
            <span key={k} className="px-2 py-1 rounded bg-[var(--color-panel-raised)] border border-[var(--color-hairline)] tabular-nums">
              {k}: <strong className="text-[var(--color-text)]">{v}</strong>
            </span>
          ))}
          <label className="flex items-center gap-2">
            <span>Tốc độ: {speedMs}ms</span>
            <input
              type="range"
              min={120}
              max={1200}
              step={20}
              value={1320 - speedMs}
              onChange={(e) => setSpeed(1320 - Number(e.target.value))}
              className="accent-[color:var(--color-signal-amber)] w-24 cursor-pointer"
            />
          </label>
        </div>
      </div>

      <div className="pt-2 border-t border-[var(--color-hairline)]/60 flex items-start justify-between gap-4">
        <p className="text-sm text-[var(--color-text)] leading-relaxed">{step.explanation}</p>
        <span className="hidden md:inline text-[11px] font-mono-tech text-[var(--color-muted)] shrink-0">
          Space: chạy/dừng · ←/→: từng bước
        </span>
      </div>
    </div>
  );
}
