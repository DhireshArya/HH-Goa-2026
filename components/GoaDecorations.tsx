"use client";

import React from "react";
import { Palmtree, Sun, Waves } from "lucide-react";

export const GoaDecorations: React.FC = () => {
  return (
    <div className="relative pointer-events-none overflow-hidden my-6">
      {/* Decorative Wave & Palm Line */}
      <div className="flex items-center justify-between opacity-30 px-6 max-w-5xl mx-auto text-[#FAD000]">
        <Palmtree className="w-8 h-8 -rotate-12" />
        <Waves className="w-12 h-6" />
        <Sun className="w-10 h-10 animate-spin-slow" />
        <Waves className="w-12 h-6" />
        <Palmtree className="w-8 h-8 rotate-12" />
      </div>
    </div>
  );
};
