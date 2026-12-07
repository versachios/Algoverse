"use client";
import { useState } from "react";
import clsx from "clsx";
import { useAppStore } from "@/store/app-store";

export function Quiz({
  slug,
  question,
  options,
  answer,
  correctNote,
  incorrectNote,
}: {
  slug?: string;
  question: string;
  options: string[];
  answer: number;
  correctNote?: string;
  incorrectNote?: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const markQuizPassed = useAppStore((s) => s.markQuizPassed);

  const handlePick = (i: number) => {
    setPicked(i);
    if (i === answer && slug) markQuizPassed(slug);
  };

  return (
    <div className="blueprint-frame rounded-md p-4 md:p-5 not-prose mt-5">
      <p className="text-xs font-mono-tech text-[var(--color-signal-amber)] mb-1.5 font-medium">Kiểm tra nhanh</p>
      <p className="text-sm md:text-[15px] font-medium text-[var(--color-text)] mb-3.5">{question}</p>
      <div className="grid sm:grid-cols-2 gap-2.5">
        {options.map((opt, i) => {
          const isPicked = picked === i;
          const isCorrect = i === answer;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handlePick(i)}
              className={clsx(
                "control-btn !justify-start !text-left !whitespace-normal !py-2.5 !px-3.5",
                isPicked && isCorrect && "!border-[var(--color-signal-emerald)] !bg-[var(--color-signal-emerald-dim)] !text-[var(--color-signal-emerald)]",
                isPicked && !isCorrect && "!border-[var(--color-signal-rose)] !bg-[var(--color-signal-rose-dim)] !text-[var(--color-signal-rose)]"
              )}
            >
              <span className="font-mono-tech opacity-65 mr-1.5">{String.fromCharCode(65 + i)}.</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <p className={clsx("text-xs md:text-sm mt-3", picked === answer ? "text-[var(--color-signal-emerald)]" : "text-[var(--color-signal-rose)]")}>
          {picked === answer ? (correctNote ?? "✓ Chính xác!") : (incorrectNote ?? "✗ Chưa đúng, thử lại nhé.")}
        </p>
      )}
    </div>
  );
}
