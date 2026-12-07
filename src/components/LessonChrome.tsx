"use client";

import { useState, type ReactNode } from "react";
import clsx from "clsx";
import Link from "next/link";
import { useAppStore } from "@/store/app-store";

export function BackButton({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      aria-label="Quay lại trang chủ"
      className="control-btn text-xs"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5" />
        <path d="M12 19l-7-7 7-7" />
      </svg>
      <span>Trang chủ</span>
    </Link>
  );
}

export function LessonUtilityButtons({
  slug,
  groupHref,
}: {
  slug?: string;
  groupHref?: string;
}) {
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const completedLessons = useAppStore((s) => s.completedLessons);
  const toggleCompleted = useAppStore((s) => s.toggleCompleted);
  const setCommandOpen = useAppStore((s) => s.setCommandOpen);

  const isCompleted = slug ? completedLessons.includes(slug) : false;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <BackButton />
        {groupHref && (
          <Link href={groupHref} className="control-btn text-xs">
            Tổng quan nhóm
          </Link>
        )}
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
          <span className="hidden sm:inline">Tìm nhanh</span>
          <span className="text-[10px] opacity-65 font-mono-tech">Ctrl+K</span>
        </button>

        {slug && (
          <button
            type="button"
            onClick={() => toggleCompleted(slug)}
            className={clsx(
              "control-btn text-xs",
              isCompleted &&
                "!border-[var(--color-signal-emerald)] !text-[var(--color-signal-emerald)]"
            )}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {isCompleted ? (
                <>
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <path d="m9 11 3 3L22 4" />
                </>
              ) : (
                <circle cx="12" cy="12" r="10" />
              )}
            </svg>
            <span>{isCompleted ? "Đã hoàn thành" : "Đánh dấu đã học"}</span>
          </button>
        )}

        <button
          type="button"
          onClick={toggleTheme}
          className="control-btn !px-2.5"
          aria-label={theme === "dark" ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
          title={theme === "dark" ? "Chế độ giấy sáng" : "Chế độ mực tối"}
        >
          {theme === "dark" ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}

export function TheorySimTabs({
  theory,
  simulation,
}: {
  theory: ReactNode;
  simulation: ReactNode;
}) {
  const [tab, setTab] = useState<"sim" | "theory">("sim");
  return (
    <div className="flex flex-col gap-6">
      <nav className="flex gap-1 border-b border-[var(--color-hairline)]">
        {(
          [
            ["sim", "Mô phỏng trực quan"],
            ["theory", "Lý thuyết & Kiểm tra"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={clsx(
              "px-4 py-2.5 text-sm font-mono-tech border-b-2 -mb-px transition-colors cursor-pointer whitespace-nowrap",
              tab === key
                ? "border-[var(--color-signal-amber)] text-[var(--color-signal-amber)] font-medium"
                : "border-transparent text-[var(--color-muted)] hover:text-[var(--color-text)]"
            )}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className={clsx(tab === "sim" ? "block" : "hidden")}>{simulation}</div>
      <div className={clsx(tab === "theory" ? "block" : "hidden")}>{theory}</div>
    </div>
  );
}
