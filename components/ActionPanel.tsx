"use client";

import React, { useState } from "react";
import { Download, Twitter, Share2, Copy, Check, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { buildXShareCaption, getXIntentUrl, copyToClipboard, shareNative } from "@/lib/share";
import confetti from "canvas-confetti";

interface ActionPanelProps {
  onGenerate: () => Promise<{ success: boolean; publicUrl: string; pngBlob: Blob | null }>;
  isGenerated: boolean;
  generatedPublicUrl: string | null;
  generatedBlob: Blob | null;
  builderId: string;
  name: string;
  onResetEdit: () => void;
}

export const ActionPanel: React.FC<ActionPanelProps> = ({
  onGenerate,
  isGenerated,
  generatedPublicUrl,
  generatedBlob,
  builderId,
  name,
  onResetEdit
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#FAD000", "#FF007A", "#0B4B2D", "#FAF6EE"]
      });
    } catch (e) {
      // ignore
    }
  };

  const handleGenerateClick = async () => {
    setIsGenerating(true);
    setErrorMessage(null);
    try {
      const res = await onGenerate();
      if (res.success) {
        triggerConfetti();
      } else {
        setErrorMessage("Failed to generate share link. You can still download the PNG!");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected error occurred during generation.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadClick = () => {
    if (!generatedBlob) return;
    const sanitizedName = (name || "Dhiresh").replace(/[^a-zA-Z0-9_-]/g, "_");
    const filename = `HH-Goa-2026-${sanitizedName}.png`;

    const url = URL.createObjectURL(generatedBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleXShareClick = () => {
    const urlToShare = generatedPublicUrl || window.location.href;
    const caption = buildXShareCaption(builderId, urlToShare);
    const intentUrl = getXIntentUrl(caption);
    window.open(intentUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyLinkClick = async () => {
    const urlToShare = generatedPublicUrl || window.location.href;
    const caption = buildXShareCaption(builderId, urlToShare);
    const ok = await copyToClipboard(caption);
    if (ok) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    }
  };

  const handleNativeShareClick = async () => {
    if (!generatedBlob) return;
    const sanitizedName = (name || "Dhiresh").replace(/[^a-zA-Z0-9_-]/g, "_");
    const file = new File([generatedBlob], `HH-Goa-2026-${sanitizedName}.png`, { type: "image/png" });
    const urlToShare = generatedPublicUrl || window.location.href;
    const caption = buildXShareCaption(builderId, urlToShare);
    await shareNative(file, "HH Goa 2026 Builder ID", caption);
  };

  return (
    <div className="space-y-4 pt-2 text-[#FAF6EE]">
      {errorMessage && (
        <div className="p-3 bg-red-950/80 border-2 border-red-500 rounded-xl text-red-200 text-xs font-mono">
          {errorMessage}
        </div>
      )}

      {!isGenerated ? (
        <button
          type="button"
          onClick={handleGenerateClick}
          disabled={isGenerating}
          className="w-full inline-flex items-center justify-center gap-3 bg-[#FAD000] hover:bg-[#ffe248] disabled:bg-gray-500 text-[#072D1C] font-black text-lg py-4 px-6 rounded-2xl border-4 border-[#072D1C] shadow-[5px_5px_0px_0px_#FF007A] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin text-[#072D1C]" />
              <span>BUILDING YOUR ID...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-6 h-6 text-[#FF007A]" />
              <span>GENERATE HIGH-RES CARD</span>
            </>
          )}
        </button>
      ) : (
        <div className="space-y-3">
          <div className="p-3 bg-[#052617] border-2 border-[#FAD000] rounded-2xl text-center">
            <span className="font-mono text-xs font-bold text-[#FAD000] tracking-wider uppercase">
              🎉 YOUR GOA BUILDER ID IS READY!
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Download Button */}
            <button
              type="button"
              onClick={handleDownloadClick}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#FAD000] hover:bg-[#ffe248] text-[#072D1C] font-black text-base py-3.5 px-4 rounded-xl border-3 border-[#072D1C] shadow-[3px_3px_0px_0px_#072D1C] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
            >
              <Download className="w-5 h-5 text-[#072D1C]" />
              <span>DOWNLOAD PNG</span>
            </button>

            {/* Share to X */}
            <button
              type="button"
              onClick={handleXShareClick}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1DA1F2] hover:bg-[#1a91da] text-white font-black text-base py-3.5 px-4 rounded-xl border-3 border-[#072D1C] shadow-[3px_3px_0px_0px_#FF007A] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
            >
              <Twitter className="w-5 h-5 fill-current" />
              <span>SHARE TO X</span>
            </button>
          </div>

          {/* Secondary Actions */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopyLinkClick}
              className="inline-flex items-center justify-center gap-1.5 bg-[#052617] hover:bg-[#0A4D2E] text-[#FAF6EE] font-mono font-bold text-xs py-2.5 px-3 rounded-xl border-2 border-[#FAF6EE]/30 cursor-pointer"
            >
              {isCopied ? (
                <>
                  <Check className="w-4 h-4 text-green-400" />
                  <span>COPIED POST TEXT!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#FAD000]" />
                  <span>COPY POST TEXT</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onResetEdit}
              className="inline-flex items-center justify-center gap-1.5 bg-[#052617] hover:bg-[#0A4D2E] text-[#FAF6EE] font-mono font-bold text-xs py-2.5 px-3 rounded-xl border-2 border-[#FAF6EE]/30 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-[#FF007A]" />
              <span>EDIT DETAILS</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
