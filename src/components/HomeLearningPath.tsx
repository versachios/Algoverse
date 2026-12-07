"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { useAppStore } from "@/store/app-store";

interface StageLesson {
  label: string;
  href: string;
  slug: string;
  tag: string;
}

interface RoadmapStage {
  step: number;
  code: string;
  levelLabel: "Cơ bản" | "Cấp 2 - Cấp 3" | "Olympiad";
  title: string;
  description: string;
  accentColor: string;
  x: number;
  y: number;
  labelPos: "top" | "bottom";
  highlights: string[];
  lessons: StageLesson[];
}

const VIEWBOX_W = 1120;
const VIEWBOX_H = 440;

// Organic double-wave transit boulevard connecting 6 suggested learning stages
const ROAD_PATH =
  "M 110 235 C 185 115, 290 115, 345 190 C 415 285, 495 305, 565 215 C 635 125, 725 125, 795 210 C 865 295, 955 295, 1015 195";

const ROAD_SEGMENTS = [
  "M 110 235 C 185 115, 290 115, 345 190",
  "M 345 190 C 415 285, 495 305, 565 215",
  "M 565 215 C 635 125, 725 125, 795 210",
  "M 795 210 C 865 295, 955 295, 1015 195",
];

const ROADMAP_STAGES: RoadmapStage[] = [
  {
    step: 1,
    code: "01",
    levelLabel: "Cơ bản",
    title: "Khởi động & Big-O",
    description:
      "Làm quen cách đo tốc độ tăng trưởng thuật toán, tìm kiếm cơ bản và các thao tác so sánh trên mảng.",
    accentColor: "#1f7a53",
    x: 110,
    y: 235,
    labelPos: "bottom",
    highlights: ["Big-O Playground", "Linear Search", "Bubble / Selection / Insertion"],
    lessons: [
      {
        label: "Big-O Playground — Quan sát tốc độ tăng trưởng",
        href: "/algorithms/big-o-playground",
        slug: "big-o-playground",
        tag: "2.5D",
      },
      {
        label: "Linear Search — Tìm kiếm tuần tự",
        href: "/algorithms/linear-search",
        slug: "linear-search",
        tag: "2.5D",
      },
      {
        label: "Bubble Sort — So sánh từng cặp kề",
        href: "/algorithms/sorting/bubble-sort",
        slug: "bubble-sort",
        tag: "3D",
      },
      {
        label: "Selection Sort & Insertion Sort",
        href: "/algorithms/sorting/insertion-sort",
        slug: "insertion-sort",
        tag: "3D",
      },
    ],
  },
  {
    step: 2,
    code: "02",
    levelLabel: "Cơ bản",
    title: "Cấu trúc tuyến tính & Đệ quy",
    description:
      "Hiểu cách tổ chức dữ liệu theo thứ tự LIFO/FIFO, liên kết con trỏ và tư duy gọi đệ quy.",
    accentColor: "#c25627",
    x: 268,
    y: 138,
    labelPos: "top",
    highlights: ["Stack & Queue", "Linked List", "Tháp Hà Nội", "Sinh tập con & N-Queens"],
    lessons: [
      {
        label: "Stack (Ngăn xếp — LIFO) & Queue (FIFO)",
        href: "/algorithms/stack-queue-linked-list/stack",
        slug: "stack",
        tag: "2.5D",
      },
      {
        label: "Linked List (Danh sách liên kết)",
        href: "/algorithms/stack-queue-linked-list/linked-list",
        slug: "linked-list",
        tag: "2.5D",
      },
      {
        label: "Tháp Hà Nội — Tư duy Đệ quy cơ bản",
        href: "/algorithms/recursion/tower-of-hanoi",
        slug: "tower-of-hanoi",
        tag: "3D",
      },
      {
        label: "Sinh tập con & N-Queens (Đệ quy Quay lui)",
        href: "/algorithms/recursion/subsets-backtracking",
        slug: "subsets-backtracking",
        tag: "2.5D",
      },
    ],
  },
  {
    step: 3,
    code: "03",
    levelLabel: "Cấp 2 - Cấp 3",
    title: "Kỹ thuật Mảng & Tìm kiếm nhanh",
    description:
      "Tăng tốc xử lý dãy số từ O(n²) xuống O(n) hoặc O(log n) bằng Binary Search, hai con trỏ và Monotonic Stack.",
    accentColor: "#7d6b42",
    x: 455,
    y: 268,
    labelPos: "bottom",
    highlights: ["Binary Search", "Two Pointers", "Sliding Window", "Monotonic Stack"],
    lessons: [
      {
        label: "Binary Search & Binary Search trên đáp án",
        href: "/algorithms/binary-search",
        slug: "binary-search",
        tag: "2.5D",
      },
      {
        label: "Two Pointers & Sliding Window",
        href: "/algorithms/two-pointers/two-pointers-converging",
        slug: "two-pointers-converging",
        tag: "2.5D",
      },
      {
        label: "Prefix Sum & Kadane's Algorithm",
        href: "/algorithms/kadane",
        slug: "kadane",
        tag: "2.5D",
      },
      {
        label: "Monotonic Stack — Ngăn xếp đơn điệu",
        href: "/algorithms/monotonic-stack",
        slug: "monotonic-stack",
        tag: "2.5D",
      },
    ],
  },
  {
    step: 4,
    code: "04",
    levelLabel: "Cấp 2 - Cấp 3",
    title: "Sort O(n log n) & Set / Map",
    description:
      "Làm chủ nhóm thuật toán chia để trị hiệu năng cao cùng cấu trúc tra cứu Hash Table và cây thứ tự.",
    accentColor: "#c25627",
    x: 655,
    y: 148,
    labelPos: "top",
    highlights: ["Quick / Merge / Heap Sort", "Hash Map & Set", "Tree Map & Set"],
    lessons: [
      {
        label: "Quick Sort — Phân hoạch quanh Pivot",
        href: "/algorithms/sorting/quick-sort",
        slug: "quick-sort",
        tag: "3D",
      },
      {
        label: "Merge Sort & Heap Sort",
        href: "/algorithms/sorting/merge-sort",
        slug: "merge-sort",
        tag: "3D",
      },
      {
        label: "Hash Map & Hash Set (unordered_map / set)",
        href: "/algorithms/unordered-map",
        slug: "unordered-map",
        tag: "3D",
      },
      {
        label: "Tree Map & Tree Set (std::map / std::set)",
        href: "/algorithms/tree-map",
        slug: "tree-map",
        tag: "3D",
      },
    ],
  },
  {
    step: 5,
    code: "05",
    levelLabel: "Olympiad",
    title: "Quy hoạch động & Xử lý chuỗi",
    description:
      "Xây dựng bảng trạng thái chuyển tiếp để giải bài toán tối ưu con gối nhau và khớp mẫu chuỗi tuyến tính.",
    accentColor: "#a5372a",
    x: 845,
    y: 265,
    labelPos: "bottom",
    highlights: ["Coin Change", "LIS / LCS / Knapsack", "Bitmask & Tree DP", "KMP"],
    lessons: [
      {
        label: "Coin Change — Đổi tiền tối thiểu (DP 1D)",
        href: "/algorithms/dp/coin-change",
        slug: "coin-change",
        tag: "3D",
      },
      {
        label: "LIS, LCS & 0/1 Knapsack",
        href: "/algorithms/dp/knapsack",
        slug: "knapsack",
        tag: "3D",
      },
      {
        label: "Bitmask DP & DP trên cây",
        href: "/algorithms/dp/bitmask-dp",
        slug: "bitmask-dp",
        tag: "3D",
      },
      {
        label: "KMP — Khớp mẫu chuỗi O(n + m)",
        href: "/algorithms/kmp",
        slug: "kmp",
        tag: "2.5D",
      },
    ],
  },
  {
    step: 6,
    code: "06",
    levelLabel: "Olympiad",
    title: "Cây nâng cao & Đồ thị",
    description:
      "Mô hình hóa mạng lưới với BFS/DFS, đường đi ngắn nhất (Dijkstra, Floyd), cây khung nhỏ nhất (Kruskal, Prim) và Segment Tree.",
    accentColor: "#1f7a53",
    x: 1015,
    y: 195,
    labelPos: "top",
    highlights: ["BFS / DFS / Topo", "Dijkstra & Floyd", "Kruskal & Prim", "Segment Tree"],
    lessons: [
      {
        label: "BFS, DFS & Topological Sort (Kahn)",
        href: "/algorithms/topo-sort",
        slug: "topo-sort",
        tag: "3D",
      },
      {
        label: "Dijkstra & Floyd-Warshall (Mọi cặp đỉnh)",
        href: "/algorithms/floyd-warshall",
        slug: "floyd-warshall",
        tag: "3D",
      },
      {
        label: "Prim & Kruskal MST + Union-Find",
        href: "/algorithms/prim",
        slug: "prim",
        tag: "3D",
      },
      {
        label: "BST, AVL Tree & Segment Tree / BIT",
        href: "/algorithms/segment-fenwick-tree/segment-tree",
        slug: "segment-tree",
        tag: "3D",
      },
    ],
  },
];

export function HomeLearningPath() {
  const completedLessons = useAppStore((s) => s.completedLessons);
  const completedSet = useMemo(() => new Set(completedLessons), [completedLessons]);

  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [selectedStep, setSelectedStep] = useState<number>(1);

  const stageProgress = useMemo(() => {
    return ROADMAP_STAGES.map((stage) => {
      const done = stage.lessons.filter((l) => completedSet.has(l.slug)).length;
      return {
        step: stage.step,
        done,
        total: stage.lessons.length,
        hasAny: done > 0,
      };
    });
  }, [completedSet]);

  const activeStage =
    ROADMAP_STAGES.find((s) => s.step === selectedStep) ?? ROADMAP_STAGES[0];
  const hoveredStage =
    hoveredStep !== null
      ? ROADMAP_STAGES.find((s) => s.step === hoveredStep) ?? null
      : null;

  const getHoverCardStyle = (stage: RoadmapStage): React.CSSProperties => {
    const xPct = (stage.x / VIEWBOX_W) * 100;
    const placeLeft = xPct > 56;
    const placeAbove = stage.y > 220;

    return {
      left: placeLeft ? undefined : `calc(${xPct}% + 28px)`,
      right: placeLeft ? `calc(${100 - xPct}% + 28px)` : undefined,
      top: placeAbove ? undefined : "18px",
      bottom: placeAbove ? "18px" : undefined,
    };
  };

  return (
    <div className="flex flex-col gap-5">
      {/* DESKTOP WINDING WAVE ROAD / TRANSIT TRAIL */}
      <div className="hidden md:block blueprint-frame rounded-md relative overflow-hidden bg-[var(--color-panel)]/40">
        <div className="relative w-full">
          <svg
            viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Lộ trình gợi ý dạng đường lượn qua 6 chặng trên Algoverse"
          >
            <defs>
              <filter id="trail-shadow" x="-10%" y="-15%" width="120%" height="140%">
                <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#000000" floodOpacity="0.2" />
              </filter>
            </defs>

            {/* Outer Road Shoulder */}
            <path
              d={ROAD_PATH}
              fill="none"
              stroke="var(--color-hairline)"
              strokeWidth="36"
              strokeLinecap="round"
              filter="url(#trail-shadow)"
            />

            {/* Main Road / Rail Bed */}
            <path
              d={ROAD_PATH}
              fill="none"
              stroke="#242220"
              strokeWidth="28"
              strokeLinecap="round"
            />

            {/* Active / Hovered Trail Progress Highlight */}
            {ROAD_SEGMENTS.map((seg, idx) => {
              const targetStep = hoveredStep ?? selectedStep;
              if (idx >= targetStep - 1) return null;
              return (
                <path
                  key={idx}
                  d={seg}
                  fill="none"
                  stroke="#c25627"
                  strokeOpacity={hoveredStep !== null ? 0.52 : 0.32}
                  strokeWidth="28"
                  strokeLinecap="round"
                  style={{ transition: "stroke-opacity 180ms ease" }}
                />
              );
            })}

            {/* Crisp Dashed Lane Centerline */}
            <path
              d={ROAD_PATH}
              fill="none"
              stroke="#f6f3ec"
              strokeOpacity="0.82"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="8 10"
            />

            {/* Station Nodes along the curve */}
            {ROADMAP_STAGES.map((stage) => {
              const prog = stageProgress[stage.step - 1];
              const isHovered = hoveredStep === stage.step;
              const isSelected = selectedStep === stage.step;

              const cardW = 188;
              const cardH = 58;
              const cardX = Math.max(14, Math.min(VIEWBOX_W - cardW - 14, stage.x - cardW / 2));
              const cardY = stage.labelPos === "bottom" ? stage.y + 34 : stage.y - 34 - cardH;
              const stemY1 = stage.labelPos === "bottom" ? stage.y + 20 : stage.y - 20;
              const stemY2 = stage.labelPos === "bottom" ? cardY : cardY + cardH;

              return (
                <g
                  key={stage.step}
                  tabIndex={0}
                  role="button"
                  aria-label={`Chặng ${stage.code}: ${stage.title}`}
                  onMouseEnter={() => setHoveredStep(stage.step)}
                  onMouseLeave={() => setHoveredStep(null)}
                  onFocus={() => setHoveredStep(stage.step)}
                  onBlur={() => setHoveredStep(null)}
                  onClick={() => setSelectedStep(stage.step)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedStep(stage.step);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  {/* Large hit area */}
                  <circle cx={stage.x} cy={stage.y} r={34} fill="transparent" />

                  {/* Connector stem to station card */}
                  <line
                    x1={stage.x}
                    y1={stemY1}
                    x2={stage.x}
                    y2={stemY2}
                    stroke={
                      isHovered || isSelected
                        ? "var(--color-signal-amber)"
                        : "var(--color-hairline)"
                    }
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />

                  {/* Outer hover halo */}
                  <circle
                    cx={stage.x}
                    cy={stage.y}
                    r={isHovered ? 26 : 21}
                    fill={stage.accentColor}
                    fillOpacity={isHovered ? 0.2 : isSelected ? 0.12 : 0}
                    style={{ transition: "all 160ms ease" }}
                  />

                  {/* Station Medallion */}
                  <circle
                    cx={stage.x}
                    cy={stage.y}
                    r={18}
                    fill="var(--color-panel-raised)"
                    stroke={
                      isHovered || isSelected
                        ? "var(--color-signal-amber)"
                        : stage.accentColor
                    }
                    strokeWidth={isHovered || isSelected ? 3.5 : 3}
                    style={{
                      transformOrigin: `${stage.x}px ${stage.y}px`,
                      transform: isHovered ? "scale(1.14)" : "scale(1)",
                      transition: "transform 160ms cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />

                  <text
                    x={stage.x}
                    y={stage.y + 4.5}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--color-text)"
                  >
                    {stage.code}
                  </text>

                  {/* Compact Station Signpost */}
                  <g transform={`translate(${cardX}, ${cardY})`}>
                    <rect
                      x="0"
                      y="0"
                      width={cardW}
                      height={cardH}
                      rx="6"
                      fill="var(--color-panel-raised)"
                      stroke={
                        isHovered || isSelected
                          ? "var(--color-signal-amber)"
                          : "var(--color-hairline)"
                      }
                      strokeWidth={isHovered || isSelected ? "1.6" : "1"}
                    />
                    <text
                      x="11"
                      y="18"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="var(--font-mono)"
                      fill="var(--color-signal-amber)"
                    >
                      Chặng {stage.code} · {stage.levelLabel}
                    </text>
                    <text
                      x="11"
                      y="36"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="var(--font-display)"
                      fill="var(--color-text)"
                    >
                      {stage.title}
                    </text>
                    <text
                      x="11"
                      y="50"
                      fontSize="10"
                      fontFamily="var(--font-mono)"
                      fill={
                        prog.hasAny
                          ? "var(--color-signal-emerald)"
                          : "var(--color-muted)"
                      }
                    >
                      {prog.done}/{prog.total} bài đã học
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>

          {/* FLOATING HOVER CARD */}
          {hoveredStage && (
            <div
              role="status"
              aria-live="polite"
              style={getHoverCardStyle(hoveredStage)}
              className="pointer-events-none absolute z-30 w-[315px] rounded-md border border-[var(--color-hairline)] bg-[var(--color-panel-raised)]/98 p-4 shadow-xl backdrop-blur-md transition-opacity duration-150"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech text-[var(--color-muted)]">
                <span className="font-semibold text-[var(--color-signal-amber)]">
                  Chặng {hoveredStage.code} · {hoveredStage.levelLabel}
                </span>
                <span className="tabular-nums text-[var(--color-signal-emerald)]">
                  {stageProgress[hoveredStage.step - 1].done}/
                  {stageProgress[hoveredStage.step - 1].total} bài
                </span>
              </div>

              <h3 className="mt-1 font-display font-bold text-base text-[var(--color-text)]">
                {hoveredStage.title}
              </h3>

              <p className="mt-1 text-xs text-[var(--color-muted)] leading-relaxed">
                {hoveredStage.description}
              </p>

              <div className="mt-3 pt-2.5 border-t border-[var(--color-hairline)]/60 flex flex-wrap gap-x-2 gap-y-1 text-xs text-[var(--color-text)]">
                {hoveredStage.highlights.map((h, i) => (
                  <span key={h} className="inline-flex items-center gap-2">
                    <span>{h}</span>
                    {i < hoveredStage.highlights.length - 1 && (
                      <span aria-hidden="true" className="text-[var(--color-muted)]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="mt-3 pt-2 border-t border-[var(--color-hairline)]/60 text-[11px] font-mono-tech text-[var(--color-signal-amber)]">
                Nhấp để xem danh sách bài học gợi ý bên dưới →
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE VERTICAL WINDING PATH */}
      <div className="md:hidden blueprint-frame rounded-md p-4">
        <div className="relative pl-8 space-y-3.5">
          <div
            aria-hidden="true"
            className="absolute left-3.5 top-3 bottom-3 w-2 rounded-full bg-[#242220] border border-[var(--color-hairline)]"
          />
          <div
            aria-hidden="true"
            className="absolute left-[17px] top-4 bottom-4 w-0 border-l-2 border-dashed border-[#f6f3ec]/75"
          />

          {ROADMAP_STAGES.map((stage) => {
            const prog = stageProgress[stage.step - 1];
            const isSelected = selectedStep === stage.step;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setSelectedStep(stage.step)}
                className={clsx(
                  "relative w-full text-left rounded-md border p-3.5 transition-colors cursor-pointer",
                  isSelected
                    ? "border-[var(--color-signal-amber)] bg-[var(--color-panel-raised)]"
                    : "border-[var(--color-hairline)] bg-[var(--color-panel)]/40"
                )}
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-4 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--color-panel-raised)] text-[10px] font-mono-tech font-bold text-white"
                  style={{ backgroundColor: stage.accentColor }}
                >
                  {stage.code}
                </span>

                <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech">
                  <span className="text-[var(--color-signal-amber)] font-semibold">
                    Chặng {stage.code} · {stage.levelLabel}
                  </span>
                  <span className="text-[var(--color-muted)] tabular-nums">
                    {prog.done}/{prog.total} bài
                  </span>
                </div>
                <div className="mt-1 font-display font-bold text-sm text-[var(--color-text)]">
                  {stage.title}
                </div>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  {stage.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* SUGGESTED LESSONS PANEL FOR SELECTED STAGE */}
      <div className="blueprint-frame rounded-md bg-[var(--color-panel-raised)] p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-[var(--color-hairline)]/70">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[var(--color-muted)]">
              <span className="font-semibold text-[var(--color-signal-amber)]">
                Chặng {activeStage.code}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeStage.levelLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--color-signal-emerald)] tabular-nums">
                Đã học {stageProgress[activeStage.step - 1].done}/
                {stageProgress[activeStage.step - 1].total} bài
              </span>
            </div>
            <h3 className="mt-1 font-display font-bold text-lg md:text-xl text-[var(--color-text)]">
              {activeStage.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--color-muted)] max-w-2xl">
              {activeStage.description}
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-md bg-[var(--color-panel)] border border-[var(--color-hairline)] self-start md:self-auto">
            {ROADMAP_STAGES.map((s) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setSelectedStep(s.step)}
                className={clsx(
                  "px-2.5 py-1 text-xs font-mono-tech font-semibold rounded transition-colors cursor-pointer",
                  selectedStep === s.step
                    ? "bg-[var(--color-panel-raised)] text-[var(--color-signal-amber)] shadow-xs"
                    : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                )}
              >
                {s.code}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeStage.lessons.map((lesson) => {
            const isDone = completedSet.has(lesson.slug);
            return (
              <li key={lesson.slug}>
                <Link
                  href={lesson.href}
                  className="h-full px-4 py-3 rounded-md border border-[var(--color-hairline)]/80 bg-[var(--color-panel)]/35 hover:bg-[var(--color-panel)] hover:border-[var(--color-signal-amber)] transition-colors flex items-center justify-between gap-3 group"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[var(--color-text)] group-hover:text-[var(--color-signal-amber)] transition-colors">
                      {lesson.label}
                    </div>
                    <div className="mt-0.5 text-[11px] font-mono-tech text-[var(--color-muted)]">
                      Chế độ {lesson.tag}
                      {isDone ? " · Đã hoàn thành" : ""}
                    </div>
                  </div>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[var(--color-muted)] group-hover:text-[var(--color-signal-amber)] transition-colors shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
