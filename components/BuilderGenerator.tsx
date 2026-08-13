"use client";

import React, { useState, useEffect, useRef } from "react";
import { DEFAULT_BUILDER_ID, generateBuilderId } from "@/lib/builderId";
import { getBuilderTitle } from "@/lib/builderTitles";
import { renderBuilderCardToCanvas } from "@/lib/canvasRenderer";
import { saveGeneratedCard } from "@/lib/storage";

import { PhotoUploader } from "./PhotoUploader";
import { PhotoEditor } from "./PhotoEditor";
import { BuilderForm } from "./BuilderForm";
import { BuilderPreview } from "./BuilderPreview";
import { ActionPanel } from "./ActionPanel";

export const BuilderGenerator: React.FC = () => {
  // State: Initial Builder ID is 100% deterministic (HH26-XXXX)
  const [builderId, setBuilderId] = useState<string>(DEFAULT_BUILDER_ID);
  const [photoSrc, setPhotoSrc] = useState<string | null>(null);
  const [photoScale, setPhotoScale] = useState<number>(1.0);
  const [photoOffsetX, setPhotoOffsetX] = useState<number>(0);
  const [photoOffsetY, setPhotoOffsetY] = useState<number>(0);

  // Initial Form State is COMPLETELY EMPTY
  const [name, setName] = useState<string>("");
  const [role, setRole] = useState<string>("");
  const [stack, setStack] = useState<string>("");
  const [personalLine, setPersonalLine] = useState<string>("");
  const [xHandle, setXHandle] = useState<string>("");
  const [githubUsername, setGithubUsername] = useState<string>("");

  const [shuffleIndex, setShuffleIndex] = useState<number>(0);
  const [builderTitle, setBuilderTitle] = useState<string>("");

  const [isGenerated, setIsGenerated] = useState<boolean>(false);
  const [generatedPublicUrl, setGeneratedPublicUrl] = useState<string | null>(null);
  const [generatedBlob, setGeneratedBlob] = useState<Blob | null>(null);

  const sectionRef = useRef<HTMLDivElement>(null);

  // Sync Builder Title deterministically when role or shuffle changes
  useEffect(() => {
    const title = getBuilderTitle(role, shuffleIndex);
    setBuilderTitle(title);
  }, [role, shuffleIndex]);

  // Handle Photo Upload
  const handlePhotoSelected = (dataUrl: string) => {
    setPhotoSrc(dataUrl);
    setPhotoScale(1.0);
    setPhotoOffsetX(0);
    setPhotoOffsetY(0);
    setIsGenerated(false);
  };

  // Reset Photo Position
  const handleResetPhotoPosition = () => {
    setPhotoScale(1.0);
    setPhotoOffsetX(0);
    setPhotoOffsetY(0);
  };

  // Handle High-Res 1600 x 2000 Canvas Generation
  // Real random Builder ID is generated ONLY inside this click event handler!
  const handleGenerate = async (): Promise<{ success: boolean; publicUrl: string; pngBlob: Blob | null }> => {
    // Form Validation: Name, Role, and Stack are required
    if (!name.trim() || !role.trim() || !stack.trim()) {
      throw new Error("Please enter your Name, Role, and Stack to generate your Builder ID card!");
    }

    const targetId = generateBuilderId();
    setBuilderId(targetId);

    // 1. Create offscreen canvas rendered at 1600x2000 px
    const offscreenCanvas = document.createElement("canvas");
    offscreenCanvas.width = 1600;
    offscreenCanvas.height = 2000;

    await renderBuilderCardToCanvas(offscreenCanvas, {
      photoSrc,
      photoScale,
      photoOffsetX,
      photoOffsetY,
      name: name.trim().toUpperCase(),
      role: role.trim().toUpperCase(),
      stack: stack.trim().toUpperCase(),
      builderTitle: builderTitle.toUpperCase(),
      personalLine: personalLine.trim() ? personalLine.trim().toUpperCase() : undefined,
      builderId: targetId,
      xHandle: xHandle.trim(),
      githubUsername: githubUsername.trim()
    });

    // 2. Convert to Blob
    const pngBlob = await new Promise<Blob | null>((resolve) => {
      offscreenCanvas.toBlob((blob) => resolve(blob), "image/png", 1.0);
    });

    if (!pngBlob) {
      throw new Error("Failed to export Canvas PNG blob");
    }

    setGeneratedBlob(pngBlob);

    // 3. Save to Vercel Blob / Local Storage API
    const saveResult = await saveGeneratedCard(targetId, pngBlob, {
      builderId: targetId,
      name: name.trim().toUpperCase(),
      role: role.trim().toUpperCase(),
      stack: stack.trim().toUpperCase(),
      builderTitle: builderTitle.toUpperCase(),
      personalLine: personalLine.trim() ? personalLine.trim().toUpperCase() : undefined,
      xHandle: xHandle.trim(),
      githubUsername: githubUsername.trim()
    });

    if (saveResult.success) {
      setIsGenerated(true);
      setGeneratedPublicUrl(saveResult.publicUrl);
      return { success: true, publicUrl: saveResult.publicUrl, pngBlob };
    } else {
      // Fallback local URL if server storage failed
      const localPublicUrl = `${window.location.origin}/builder/${targetId}`;
      setIsGenerated(true);
      setGeneratedPublicUrl(localPublicUrl);
      return { success: true, publicUrl: localPublicUrl, pngBlob };
    }
  };

  return (
    <section ref={sectionRef} className="py-8 px-4 max-w-6xl mx-auto">
      <div className="bg-[#072D1C] border-4 border-[#FAD000] rounded-3xl p-4 sm:p-8 shadow-[8px_8px_0px_0px_#051F13]">
        {/* Title Header inside card */}
        <div className="text-center mb-8 space-y-2">
          <div className="inline-block bg-[#FF007A] text-white text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            STEP-BY-STEP BUILDER STUDIO
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#FAD000] uppercase font-serif tracking-tight">
            CUSTOMIZE YOUR BUILDER ID
          </h2>
          <p className="text-xs sm:text-sm text-[#FAF6EE]/80 font-mono">
            BUILDER ID: <strong className="text-[#FAD000]">#{builderId}</strong>
          </p>
        </div>

        {/* Grid Layout: Desktop (Split) vs Mobile (Stacked) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Inputs & Controls (7 cols on desktop) */}
          <div className="lg:col-span-7 space-y-6">
            <PhotoUploader
              onPhotoSelected={handlePhotoSelected}
              currentPhoto={photoSrc}
            />

            {photoSrc && (
              <PhotoEditor
                photoScale={photoScale}
                photoOffsetX={photoOffsetX}
                photoOffsetY={photoOffsetY}
                onChangeScale={(s) => { setPhotoScale(s); setIsGenerated(false); }}
                onChangeOffset={(x, y) => { setPhotoOffsetX(x); setPhotoOffsetY(y); setIsGenerated(false); }}
                onReset={handleResetPhotoPosition}
              />
            )}

            <BuilderForm
              name={name}
              role={role}
              stack={stack}
              builderTitle={builderTitle}
              personalLine={personalLine}
              xHandle={xHandle}
              githubUsername={githubUsername}
              onChangeName={(v) => { setName(v); setIsGenerated(false); }}
              onChangeRole={(v) => { setRole(v); setIsGenerated(false); }}
              onChangeStack={(v) => { setStack(v); setIsGenerated(false); }}
              onChangePersonalLine={(v) => { setPersonalLine(v); setIsGenerated(false); }}
              onChangeXHandle={(v) => { setXHandle(v); setIsGenerated(false); }}
              onChangeGithubUsername={(v) => { setGithubUsername(v); setIsGenerated(false); }}
              onShuffleTitle={() => { setShuffleIndex((prev) => prev + 1); setIsGenerated(false); }}
            />

            <ActionPanel
              onGenerate={handleGenerate}
              isGenerated={isGenerated}
              generatedPublicUrl={generatedPublicUrl}
              generatedBlob={generatedBlob}
              builderId={builderId}
              name={name}
              onResetEdit={() => setIsGenerated(false)}
            />
          </div>

          {/* Right Column: Live Card Preview (5 cols on desktop, sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="text-center sm:text-left">
              <span className="text-xs font-mono font-bold text-[#FAD000] uppercase tracking-wider">
                LIVE BUILDER CARD PREVIEW (4:5)
              </span>
            </div>

            <BuilderPreview
              photoSrc={photoSrc}
              photoScale={photoScale}
              photoOffsetX={photoOffsetX}
              photoOffsetY={photoOffsetY}
              name={name.trim().toUpperCase()}
              role={role.trim().toUpperCase()}
              stack={stack.trim().toUpperCase()}
              builderTitle={builderTitle.toUpperCase()}
              personalLine={personalLine.trim() ? personalLine.trim().toUpperCase() : undefined}
              builderId={builderId}
              xHandle={xHandle.trim()}
              githubUsername={githubUsername.trim()}
              publicUrl={generatedPublicUrl || undefined}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
