"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import clsx from "clsx";
import {
  catalogue,
  categories,
  groupLabel,
  levels,
  type CatalogueEntry,
  type Category,
} from "@/algorithms/catalogue";
import { MiniPreview } from "@/components/MiniPreview";
import { useAppStore } from "@/store/app-store";

export function TopicBrowser() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const initialCategory: Category | "Tất cả" =
    categoryParam === "Cấu trúc dữ liệu" || categoryParam === "Giải thuật"
      ? categoryParam
      : "Tất cả";

  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<CatalogueEntry["level"] | "Tất cả">("Tất cả");
  const [prevCategoryParam, setPrevCategoryParam] = useState(categoryParam);
  const [category, setCategory] = useState<Category | "Tất cả">(initialCategory);
  const completedLessons = useAppStore((s) => s.completedLessons);

  if (prevCategoryParam !== categoryParam) {
    setPrevCategoryParam(categoryParam);
    if (categoryParam === "Cấu trúc dữ liệu" || categoryParam === "Giải thuật") {
      setCategory(categoryParam);
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalogue.filter((c) => {
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        groupLabel(c.group).toLowerCase().includes(q) ||
        (c.subLessons?.some((s) => s.name.toLowerCase().includes(q)) ?? false);
      const matchesLevel = level === "Tất cả" || c.level === level;
      const matchesCategory = category === "Tất cả" || c.category === category;
      return matchesQuery && matchesLevel && matchesCategory;
    });
  }, [query, level, category]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--color-panel)] border border-[var(--color-hairline)]">
            {(["Tất cả", ...categories] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={clsx(
                  "px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer",
                  category === cat
                    ? "bg-[var(--color-panel-raised)] text-[var(--color-signal-amber)] shadow-xs"
                    : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative flex-1 sm:flex-initial">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Lọc chủ đề… (VD: sort, cây, đồ thị)"
              className="w-full sm:w-72 bg-[var(--color-panel-raised)] border border-[var(--color-hairline)] rounded-md pl-9 pr-3 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-signal-amber)]"
            />
          </div>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--color-panel)] border border-[var(--color-hairline)] self-start lg:self-auto flex-wrap">
          {(["Tất cả", ...levels] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLevel(l)}
              className={clsx(
                "px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer",
                level === l
                  ? "bg-[var(--color-panel-raised)] text-[var(--color-signal-amber)] shadow-xs"
                  : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => {
          const isDone =
            completedLessons.includes(c.slug) ||
            (c.subLessons?.some((s) => completedLessons.includes(s.slug)) ?? false);

          const targetHref =
            c.subLessons && c.subLessons.length > 0
              ? `/algorithms/${c.slug}/${c.subLessons[0].slug}`
              : `/algorithms/${c.slug}`;

          return (
            <Link
              key={c.slug}
              href={targetHref}
              className="blueprint-frame rounded-md p-4 h-full flex flex-col gap-3 hover:border-[var(--color-signal-amber)] transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono-tech text-[var(--color-muted)]">
                <span>
                  {groupLabel(c.group)} <span aria-hidden="true">·</span> {c.renderMode}
                </span>
                {isDone && (
                  <span className="inline-flex items-center gap-1 text-[var(--color-signal-emerald)]">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                    <span>Đã học</span>
                  </span>
                )}
              </div>

              <h3 className="font-display font-semibold text-lg text-[var(--color-text)] group-hover:text-[var(--color-signal-amber)] transition-colors">
                {c.name}
              </h3>

              <div className="rounded border border-[var(--color-hairline)] overflow-hidden">
                <MiniPreview slug={c.previewSlug ?? c.slug} />
              </div>

              <div className="mt-auto flex items-center justify-between text-xs text-[var(--color-muted)] pt-1">
                <span>{c.level}</span>
                <span className="font-mono-tech text-[var(--color-signal-amber)]">
                  {c.subLessons ? `${c.subLessons.length} dạng con →` : "Mở mô phỏng →"}
                </span>
              </div>
            </Link>
          );
        })}

        {filtered.length === 0 && (
          <div className="col-span-full blueprint-frame rounded-md p-8 text-center text-sm text-[var(--color-muted)]">
            Không tìm thấy thuật toán phù hợp với bộ lọc hiện tại.
          </div>
        )}
      </div>
    </div>
  );
}
