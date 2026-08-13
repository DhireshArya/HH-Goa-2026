import Link from "next/link";
import { Palmtree, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B4B2D] text-[#FAF6EE] flex flex-col justify-between items-center py-12 px-4 text-center">
      <div className="max-w-md mx-auto space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-[#FAD000] text-[#072D1C] flex items-center justify-center font-black mx-auto border-4 border-[#072D1C] shadow-[4px_4px_0px_0px_#FF007A]">
          <Palmtree className="w-10 h-10" />
        </div>

        <h1 className="text-4xl font-black font-serif text-[#FAD000] uppercase">
          404 — PAGE NOT FOUND
        </h1>

        <p className="text-sm font-mono text-[#FAF6EE]/80">
          Looks like this Goa builder pass doesn't exist or has moved!
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#FAD000] hover:bg-[#ffe248] text-[#072D1C] font-black text-sm px-6 py-3 rounded-xl border-3 border-[#072D1C] shadow-[3px_3px_0px_0px_#FF007A] active:translate-x-0.5 active:translate-y-0.5 transition-all"
        >
          <Sparkles className="w-4 h-4 text-[#FF007A]" />
          <span>RETURN TO HOME</span>
        </Link>
      </div>

      <footer className="text-xs font-mono text-[#FAF6EE]/60">
        HACKER HOUSE GOA 2026 • #FRAMEINGOA
      </footer>
    </div>
  );
}
