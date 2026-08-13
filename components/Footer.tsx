"use client";

import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#051F13] border-t-2 border-[#FAD000] text-[#FAF6EE] py-8 px-4 text-center">
      <div className="max-w-4xl mx-auto space-y-3">
        <div className="flex items-center justify-center gap-2 font-black text-lg text-[#FAD000]">
          <span>HACKER HOUSE GOA 2026</span>
          <span className="bg-[#FF007A] text-white text-xs px-2 py-0.5 rounded font-black">
            #FrameInGoa
          </span>
        </div>

        <p className="text-xs font-mono text-[#FAF6EE]/70">
          GOA, INDIA • 28–31 OCTOBER 2026
        </p>

        <p className="text-[11px] font-mono text-[#FAF6EE]/50 pt-2">
          Built for HH Goa 2026 Shortlisting Task: Builder ID Card Generator.
        </p>
      </div>
    </footer>
  );
};
