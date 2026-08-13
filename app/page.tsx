"use client";

import React, { useRef } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BuilderGenerator } from "@/components/BuilderGenerator";
import { GoaDecorations } from "@/components/GoaDecorations";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default function Home() {
  const generatorRef = useRef<HTMLDivElement>(null);

  const scrollToGenerator = () => {
    generatorRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0B4B2D] text-[#FAF6EE] flex flex-col justify-between selection:bg-[#FAD000] selection:text-[#072D1C]">
      <Header onScrollToGenerator={scrollToGenerator} />

      <main className="flex-1 space-y-6">
        <Hero onScrollToGenerator={scrollToGenerator} />

        <GoaDecorations />

        <div ref={generatorRef}>
          <BuilderGenerator />
        </div>
      </main>

      <Footer />
    </div>
  );
}
