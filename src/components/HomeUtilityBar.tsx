"use client";

import Link from "next/link";
import { catalogue } from "@/algorithms/catalogue";
import { useAppStore } from "@/store/app-store";

export function HomeUtilityBar() {
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const completedLessons = useAppStore((s) => s.completedLessons);
  const setCommandOpen = useAppStore((s) => s.setCommandOpen);

  const totalTopics = catalogue.length;
  const completedCount = catalogue.filter(
    (c) =>
      completedLessons.includes(c.slug) ||
      (c.subLessons?.some((s) => completedLessons.includes(s.slug)) ?? false)
  ).length;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/algorithms/sorting/bubble-sort"
            className="control-btn !border-[var(--color-signal-amber)] !text-[var(--color-signal-amber)] !px-4 !py-2.5"
          >
            <span>Xem Bubble Sort chạy</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
          <Link href="/compare" className="control-btn !px-4 !py-2.5">
            Đấu trường Sort
          </Link>
          <a href="#chu-de" className="control-btn !px-4 !py-2.5">
            Duyệt toàn bộ chủ đề
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="control-btn text-xs"
            aria-label="Tìm nhanh bài học (Ctrl+K)"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span>Tìm nhanh (Ctrl+K)</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="control-btn text-xs"
            aria-label={theme === "dark" ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
          >
            {theme === "dark" ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
                <span>Nền sáng</span>
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
                <span>Nền tối</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="blueprint-frame rounded-md px-4 py-3">
          <div className="text-xs font-mono-tech text-[var(--color-muted)]">
            Mô phỏng tương tác
          </div>
          <div className="font-display font-bold text-2xl text-[var(--color-text)] tabular-nums mt-0.5">
            39 bài học
          </div>
        </div>
        <div className="blueprint-frame rounded-md px-4 py-3">
          <div className="text-xs font-mono-tech text-[var(--color-muted)]">
            Độ phủ chủ đề
          </div>
          <div className="font-display font-bold text-2xl text-[var(--color-signal-amber)] tabular-nums mt-0.5">
            100% sẵn sàng
          </div>
        </div>
        <div className="blueprint-frame rounded-md px-4 py-3">
          <div className="text-xs font-mono-tech text-[var(--color-muted)]">
            Trình dựng trực quan
          </div>
          <div className="font-display font-bold text-2xl text-[var(--color-text)] tabular-nums mt-0.5">
            2.5D & 3D
          </div>
        </div>
        <div className="blueprint-frame rounded-md px-4 py-3">
          <div className="text-xs font-mono-tech text-[var(--color-muted)]">
            Tiến độ của bạn
          </div>
          <div className="font-display font-bold text-2xl text-[var(--color-signal-emerald)] tabular-nums mt-0.5">
            {completedCount}/{totalTopics} chủ đề
          </div>
        </div>
      </div>
    </div>
  );
}
