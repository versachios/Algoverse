"use client";
import { useState, type ReactNode } from "react";
import clsx from "clsx";

const KEYWORDS = new Set([
  "int","long","void","bool","auto","const","return","if","else","for","while",
  "do","break","continue","struct","class","using","namespace","new","nullptr",
  "true","false","include",
]);
const STL_TYPES = new Set([
  "vector","pair","queue","priority_queue","stack","map","set","unordered_map",
  "unordered_set","string","swap","min","max","sort","memset","greater","PII","INF","Node",
]);

function highlightCppLine(line: string, isActive: boolean): ReactNode {
  if (!line) return " ";
  const commentIdx = line.indexOf("//");
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";
  const tokens = codePart.split(/(\b[A-Za-z_]\w*\b|\b\d+\b)/g);

  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (KEYWORDS.has(tok)) return <span key={i} className="text-[var(--color-signal-amber)] font-medium">{tok}</span>;
        if (STL_TYPES.has(tok)) return <span key={i} className="text-[var(--color-signal-gold)]">{tok}</span>;
        if (/^\d+$/.test(tok)) return <span key={i} className="text-[var(--color-signal-emerald)]">{tok}</span>;
        return <span key={i} className={isActive ? "text-[var(--color-text)]" : "text-[var(--color-text)]/80"}>{tok}</span>;
      })}
      {commentPart && <span className="text-[var(--color-muted)] italic">{commentPart}</span>}
    </>
  );
}

export function CodePanel({ code, activeLine }: { code: string; activeLine: number }) {
  const lines = code.split("\n");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <div className="blueprint-frame rounded-md overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--color-hairline)] text-xs font-mono-tech text-[var(--color-muted)] bg-[var(--color-panel-raised)]">
        <span className="font-medium text-[var(--color-text)]">src.cpp</span>
        <div className="flex items-center gap-3">
          <span className="text-[var(--color-signal-amber)] tabular-nums">
            Dòng {String(activeLine).padStart(2, "0")}
          </span>
          <button type="button" onClick={handleCopy} className="hover:text-[var(--color-signal-amber)] transition-colors cursor-pointer">
            {copied ? "Đã chép" : "Chép"}
          </button>
        </div>
      </div>
      <pre className="text-[12.5px] leading-6 font-mono-tech overflow-x-auto py-2 bg-[var(--color-panel)]">
        {lines.map((line, idx) => {
          const n = idx + 1;
          const isActive = n === activeLine;
          return (
            <div key={n} className={clsx("px-3 flex gap-3 transition-colors duration-100", isActive && "bg-[var(--color-signal-amber-dim)]")}>
              <span className={clsx("select-none w-5 shrink-0 text-right tabular-nums", isActive ? "text-[var(--color-signal-amber)] font-semibold" : "text-[var(--color-muted)]")}>
                {n}
              </span>
              <span>{highlightCppLine(line, isActive)}</span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}
