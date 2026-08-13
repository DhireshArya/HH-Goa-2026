"use client";

import React, { useState } from "react";
import { ZoomIn, ZoomOut, Move, RotateCcw } from "lucide-react";

interface PhotoEditorProps {
  photoScale: number;
  photoOffsetX: number;
  photoOffsetY: number;
  onChangeScale: (scale: number) => void;
  onChangeOffset: (x: number, y: number) => void;
  onReset: () => void;
}

export const PhotoEditor: React.FC<PhotoEditorProps> = ({
  photoScale,
  photoOffsetX,
  photoOffsetY,
  onChangeScale,
  onChangeOffset,
  onReset
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - photoOffsetX, y: e.clientY - photoOffsetY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;
    onChangeOffset(newX, newY);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - photoOffsetX,
        y: e.touches[0].clientY - photoOffsetY
      });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const newX = e.touches[0].clientX - dragStart.x;
    const newY = e.touches[0].clientY - dragStart.y;
    onChangeOffset(newX, newY);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <div className="bg-[#052617]/80 border-2 border-[#FAD000]/40 rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono font-bold text-[#FAD000] uppercase tracking-wider flex items-center gap-1.5">
          <Move className="w-3.5 h-3.5" /> PHOTO POSITION & ZOOM
        </span>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-mono text-[#FAF6EE]/70 hover:text-[#FAD000] flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" /> RESET
        </button>
      </div>

      {/* Interactive Touch/Mouse Pad */}
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="w-full h-24 bg-[#072D1C] border-2 border-dashed border-[#FAF6EE]/30 rounded-xl flex items-center justify-center cursor-grab active:cursor-grabbing select-none text-xs font-mono text-[#FAF6EE]/60 gap-2"
      >
        <Move className="w-4 h-4 text-[#FAD000]" />
        <span>DRAG TOUCHPAD TO PAN PHOTO</span>
      </div>

      {/* Zoom Controls */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChangeScale(Math.max(0.5, photoScale - 0.1))}
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#072D1C] hover:bg-[#0A4D2E] text-[#FAF6EE] border-2 border-[#FAF6EE]/40 px-3 py-2 rounded-xl text-xs font-bold font-mono cursor-pointer"
        >
          <ZoomOut className="w-4 h-4 text-[#FAD000]" /> ZOOM -
        </button>

        <span className="font-mono text-xs text-[#FAD000] font-bold w-12 text-center">
          {Math.round(photoScale * 100)}%
        </span>

        <button
          type="button"
          onClick={() => onChangeScale(Math.min(3.0, photoScale + 0.1))}
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#072D1C] hover:bg-[#0A4D2E] text-[#FAF6EE] border-2 border-[#FAF6EE]/40 px-3 py-2 rounded-xl text-xs font-bold font-mono cursor-pointer"
        >
          <ZoomIn className="w-4 h-4 text-[#FAD000]" /> ZOOM +
        </button>
      </div>
    </div>
  );
};
