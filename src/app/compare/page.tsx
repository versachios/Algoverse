import type { Metadata } from "next";
import { CompareArena } from "@/components/CompareArena";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Đấu trường Thuật toán Sort — So sánh song song | Algoverse",
  description:
    "Chạy song song hai thuật toán sắp xếp trên cùng dữ liệu để so sánh số bước, phép so sánh và lần hoán đổi.",
};

export default function ComparePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <CompareArena />
      </main>
      <Footer />
    </div>
  );
}
