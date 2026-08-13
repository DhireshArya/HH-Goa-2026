"use client";

import React from "react";
import { Sparkles, Sun, Flame } from "lucide-react";

interface HeroProps {
  onScrollToGenerator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToGenerator }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0B4B2D] via-[#0D5735] to-[#072D1C] text-[#FAF6EE] pt-8 pb-12 px-4 border-b-4 border-[#FAD000]">
      {/* Decorative Vector Sun rays in background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 pointer-events-none opacity-20 flex justify-center">
        <div className="w-96 h-96 rounded-full bg-[#FAD000] blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center space-y-5">
        {/* Event Pill */}
        <div className="inline-flex items-center gap-2 bg-[#072D1C] border-2 border-[#FAD000] px-3.5 py-1 rounded-full text-xs font-mono font-bold tracking-wider text-[#FAD000] shadow-[2px_2px_0px_0px_#FF007A]">
          <Flame className="w-3.5 h-3.5 text-[#FF007A] animate-pulse" />
          <span>OFFICIAL HH GOA 2026 CAMPAIGN</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight uppercase font-serif text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
          BUILD YOUR <span className="text-[#FAD000] underline decoration-[#FF007A] decoration-wavy decoration-4">GOA ID</span>
        </h1>

        {/* Subhead */}
        <p className="text-base sm:text-xl font-medium max-w-2xl mx-auto text-[#FAF6EE]/90 leading-relaxed">
          Turn your photo into your official <strong className="text-[#FAD000]">HH Goa 2026 Builder identity</strong>. 
          Generate a high-res 1600×2000 card & share your vibe with the community.
        </p>

        {/* CTA Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onScrollToGenerator}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#FAD000] hover:bg-[#ffe248] text-[#072D1C] font-black text-lg px-8 py-4 rounded-2xl border-4 border-[#072D1C] shadow-[6px_6px_0px_0px_#FF007A] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer"
          >
            <Sparkles className="w-6 h-6 text-[#FF007A]" />
            <span>CREATE MY BUILDER ID</span>
          </button>
        </div>

        {/* Tagline micro copy */}
        <div className="flex items-center justify-center gap-4 text-xs font-mono text-[#FAF6EE]/75 pt-1">
          <span>⚡ No Signup</span>
          <span>•</span>
          <span>🌴 No Login</span>
          <span>•</span>
          <span>⚡ 100% Free PNG Export</span>
        </div>
      </div>
    </section>
  );
};
