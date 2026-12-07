import Link from "next/link";
import { Suspense } from "react";
import { TopicGraph3DLazy as TopicGraph3D } from "@/components/TopicGraph3DLazy";
import { TopicBrowser } from "@/components/TopicBrowser";
import { HomeUtilityBar } from "@/components/HomeUtilityBar";
import { HomeLearningPath } from "@/components/HomeLearningPath";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-30 border-b border-[var(--color-hairline)]/80 bg-[var(--color-bg)]/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl w-full px-4 md:px-6 h-14 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display font-bold text-lg tracking-tight flex items-center gap-2.5 text-[var(--color-text)]"
          >
            <span className="label-dot" />
            <span>Algoverse</span>
          </Link>

          <nav
            className="hidden md:flex items-center gap-6 text-sm text-[var(--color-muted)]"
            aria-label="Điều hướng chính"
          >
            <Link href="/?category=Cấu trúc dữ liệu#chu-de" className="hover:text-[var(--color-text)] transition-colors">
              Cấu trúc dữ liệu
            </Link>
            <Link href="/?category=Giải thuật#chu-de" className="hover:text-[var(--color-text)] transition-colors">
              Giải thuật
            </Link>
            <Link href="/compare" className="hover:text-[var(--color-text)] transition-colors">
              So sánh Sort
            </Link>
            <Link href="/algorithms/big-o-playground" className="hover:text-[var(--color-text)] transition-colors">
              Big-O Playground
            </Link>
            <a href="#lo-trinh" className="hover:text-[var(--color-text)] transition-colors">
              Lộ trình
            </a>
          </nav>

          <Link
            href="/algorithms/sorting/bubble-sort"
            className="control-btn !border-[var(--color-signal-amber)] !text-[var(--color-signal-amber)] !px-3.5 !py-1.5 text-xs"
          >
            <span>Xem mô phỏng</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl w-full px-4 md:px-6 pt-10 pb-6 flex flex-col gap-5">
        <p className="text-xs font-mono-tech text-[var(--color-signal-amber)]">
          Field Guide · Học lập trình bằng cách nhìn thấy thuật toán chạy
        </p>

        <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.06] max-w-3xl tracking-tight text-[var(--color-text)]">
          Thuật toán không còn là{" "}
          <span className="highlight-amber">hộp đen</span>.
        </h1>

        <p className="font-serif-quote text-lg md:text-xl text-[var(--color-muted)] max-w-2xl leading-relaxed">
          “Nhìn thấy một thuật toán chạy, một lần, còn đọng lại lâu hơn cả mười lần đọc pseudocode.”
        </p>

        <HomeUtilityBar />
      </section>

      <section className="mx-auto max-w-6xl w-full px-4 md:px-6 py-4">
        <div className="blueprint-frame rounded-md h-[420px] md:h-[520px] overflow-hidden">
          <TopicGraph3D />
        </div>
      </section>

      <section id="chu-de" className="mx-auto max-w-6xl w-full px-4 md:px-6 py-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-[var(--color-text)]">
            Thư viện chủ đề
          </h2>
          <span className="text-xs font-mono-tech text-[var(--color-muted)]">
            Nhấp vào bất kỳ thẻ nào để mở trình mô phỏng và lý thuyết
          </span>
        </div>
        <Suspense fallback={null}>
          <TopicBrowser />
        </Suspense>
      </section>

      <section id="lo-trinh" className="mx-auto max-w-6xl w-full px-4 md:px-6 py-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-[var(--color-text)]">
            Lộ trình học gợi ý
          </h2>
          <span className="text-xs font-mono-tech text-[var(--color-muted)]">
            Di chuột vào từng chặng để xem gợi ý từ Cơ bản đến Olympiad
          </span>
        </div>
        <HomeLearningPath />
      </section>

      <Footer />
    </div>
  );
}
