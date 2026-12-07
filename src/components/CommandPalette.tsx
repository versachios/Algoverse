"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { catalogue, groupLabel } from "@/algorithms/catalogue";
import { useAppStore } from "@/store/app-store";

interface SearchTarget {
  label: string;
  group: string;
  level: string;
  path: string;
  slug: string;
}

export function CommandPalette() {
  const router = useRouter();
  const open = useAppStore((s) => s.commandOpen);
  const setOpen = useAppStore((s) => s.setCommandOpen);
  const hydrate = useAppStore((s) => s.hydrate);
  const completedLessons = useAppStore((s) => s.completedLessons);
  const [query, setQuery] = useState("");

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const closePalette = () => {
    setQuery("");
    setOpen(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const nextOpen = !useAppStore.getState().commandOpen;
        if (!nextOpen) setQuery("");
        setOpen(nextOpen);
      } else if (e.key === "Escape" && useAppStore.getState().commandOpen) {
        setQuery("");
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const targets = useMemo<SearchTarget[]>(() => {
    const list: SearchTarget[] = [
      {
        label: "Đấu trường so sánh thuật toán Sort",
        group: "Công cụ",
        level: "Tương tác",
        path: "/compare",
        slug: "compare",
      },
    ];
    for (const c of catalogue) {
      list.push({
        label: c.name,
        group: groupLabel(c.group),
        level: c.level,
        path: `/algorithms/${c.slug}`,
        slug: c.slug,
      });
      if (c.subLessons) {
        for (const sl of c.subLessons) {
          list.push({
            label: `${c.name} → ${sl.name}`,
            group: groupLabel(c.group),
            level: c.level,
            path: `/algorithms/${c.slug}/${sl.slug}`,
            slug: sl.slug,
          });
        }
      }
    }
    return list;
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return targets.slice(0, 12);
    return targets.filter(
      (t) =>
        t.label.toLowerCase().includes(q) ||
        t.group.toLowerCase().includes(q) ||
        t.slug.toLowerCase().includes(q)
    );
  }, [query, targets]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 flex items-start justify-center pt-20 px-4"
      onClick={closePalette}
      role="dialog"
      aria-modal="true"
      aria-label="Tìm nhanh thuật toán"
    >
      <div
        className="w-full max-w-xl blueprint-frame rounded-lg bg-[var(--color-panel)] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--color-hairline)] bg-[var(--color-panel-raised)]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-muted)] shrink-0" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Gõ tên thuật toán, cấu trúc dữ liệu… (VD: dijkstra, stack, quick sort)"
            className="flex-1 bg-transparent text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            className="text-[var(--color-muted)] hover:text-[var(--color-text)] p-1 cursor-pointer"
            aria-label="Đóng hộp tìm kiếm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-[var(--color-hairline)]/50">
          {matches.map((item) => {
            const done = completedLessons.includes(item.slug);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  router.push(item.path);
                  closePalette();
                }}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[var(--color-panel-raised)] transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--color-text)] truncate flex items-center gap-2">
                    <span>{item.label}</span>
                    {done && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-signal-emerald)] shrink-0" aria-label="Đã học">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <path d="m9 11 3 3L22 4" />
                      </svg>
                    )}
                  </div>
                  <div className="text-xs font-mono-tech text-[var(--color-muted)] mt-0.5">
                    {item.group} · {item.level}
                  </div>
                </div>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-muted)] shrink-0" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            );
          })}
          {matches.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-[var(--color-muted)]">
              Không tìm thấy kết quả phù hợp.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
