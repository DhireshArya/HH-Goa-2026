"use client";

import React, { useState, useRef } from "react";
import { Upload, Image as ImageIcon, Loader2, AlertCircle } from "lucide-react";
import { convertHeicToPng } from "@/lib/heicConverter";

interface PhotoUploaderProps {
  onPhotoSelected: (dataUrl: string) => void;
  currentPhoto: string | null;
}

export const PhotoUploader: React.FC<PhotoUploaderProps> = ({
  onPhotoSelected,
  currentPhoto
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = async (file: File) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      // 1. Convert HEIC if needed
      const pngBlob = await convertHeicToPng(file);

      // 2. Read as Data URL
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          onPhotoSelected(result);
        } else {
          setErrorMessage("Failed to read image data.");
        }
        setIsLoading(false);
      };
      reader.onerror = () => {
        setErrorMessage("That image couldn't be processed. Try a JPG or PNG.");
        setIsLoading(false);
      };
      reader.readAsDataURL(pngBlob);
    } catch (err: any) {
      setErrorMessage(err.message || "That image couldn't be processed. Try a JPG or PNG.");
      setIsLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-black uppercase tracking-wider text-[#FAF6EE]">
        1. Upload Your Photo <span className="text-[#FAD000]">*</span>
      </label>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-3 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
          isDragging
            ? "border-[#FAD000] bg-[#FAD000]/15 scale-[1.01]"
            : "border-[#FAF6EE]/40 hover:border-[#FAD000] bg-[#052617]/60"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/heic,image/heif"
          onChange={handleFileChange}
          className="hidden"
        />

        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-2 py-4 text-[#FAD000]">
            <Loader2 className="w-8 h-8 animate-spin" />
            <span className="font-mono text-sm font-bold">PROCESSING PHOTO...</span>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#FAD000] text-[#072D1C] border-2 border-[#072D1C] flex items-center justify-center shadow-[3px_3px_0px_0px_#FF007A]">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <p className="font-black text-base text-[#FAF6EE]">
                {currentPhoto ? "TAP OR DROP TO CHANGE PHOTO" : "DROP YOUR PHOTO HERE"}
              </p>
              <p className="text-xs font-mono text-[#FAF6EE]/70 mt-1">
                Supports JPG, PNG, HEIC & HEIF
              </p>
            </div>
          </div>
        )}
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2 p-3 bg-red-950/80 border-2 border-red-500 rounded-xl text-red-200 text-xs font-mono">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
