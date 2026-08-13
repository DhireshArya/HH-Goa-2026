"use client";

import React, { useEffect, useRef } from "react";
import { renderBuilderCardToCanvas, CanvasRenderParams } from "@/lib/canvasRenderer";

interface BuilderPreviewProps extends CanvasRenderParams {
  className?: string;
}

export const BuilderPreview: React.FC<BuilderPreviewProps> = ({
  photoSrc,
  photoScale,
  photoOffsetX,
  photoOffsetY,
  name,
  role,
  stack,
  builderTitle,
  personalLine,
  builderId,
  xHandle,
  githubUsername,
  publicUrl,
  className
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      renderBuilderCardToCanvas(canvasRef.current, {
        photoSrc,
        photoScale,
        photoOffsetX,
        photoOffsetY,
        name,
        role,
        stack,
        builderTitle,
        personalLine,
        builderId,
        xHandle,
        githubUsername,
        publicUrl
      });
    }
  }, [
    photoSrc,
    photoScale,
    photoOffsetX,
    photoOffsetY,
    name,
    role,
    stack,
    builderTitle,
    personalLine,
    builderId,
    xHandle,
    githubUsername,
    publicUrl
  ]);

  return (
    <div className={`relative w-full max-w-[420px] mx-auto aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FAD000] bg-[#072D1C] ${className || ""}`}>
      {/* Live Canvas Element */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain pointer-events-none"
      />
    </div>
  );
};
