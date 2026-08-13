"use client";

import React from "react";
import { Palmtree, Sparkles } from "lucide-react";

interface HeaderProps {
  onScrollToGenerator?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onScrollToGenerator }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#072D1C]/95 backdrop-blur-md border-b-2 border-[#FAD000] px-4 py-3 text-[#FAF6EE]">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#FAD000] border-2 border-[#072D1C] flex items-center justify-center text-[#072D1C] font-black text-lg shadow-sm">
            <Palmtree className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-extrabold tracking-tight text-base sm:text-lg text-[#FAD000]">
              <span>HACKER HOUSE</span>
              <span className="bg-[#FF007A] text-white text-xs px-1.5 py-0.5 rounded font-black tracking-wider uppercase">
                गोवा
              </span>
            </div>
            <div className="text-[11px] font-mono text-[#FAF6EE]/80 uppercase tracking-wider">
              GOA, INDIA • 28–31 OCT 2026
            </div>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={onScrollToGenerator}
          className="group relative inline-flex items-center gap-2 bg-[#FAD000] hover:bg-[#ffe248] text-[#072D1C] font-black px-3.5 py-1.5 text-xs sm:text-sm rounded-xl border-2 border-[#072D1C] shadow-[3px_3px_0px_0px_#FF007A] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#FF007A] group-hover:rotate-12 transition-transform" />
          <span>CREATE MY BUILDER ID</span>
        </button>
      </div>
    </header>
  );
};
