"use client";

import React from "react";
import { Shuffle, User, Code2, Sparkles, AtSign, Github, Quote } from "lucide-react";

interface BuilderFormProps {
  name: string;
  role: string;
  stack: string;
  builderTitle: string;
  personalLine: string;
  xHandle: string;
  githubUsername: string;
  onChangeName: (val: string) => void;
  onChangeRole: (val: string) => void;
  onChangeStack: (val: string) => void;
  onChangePersonalLine: (val: string) => void;
  onChangeXHandle: (val: string) => void;
  onChangeGithubUsername: (val: string) => void;
  onShuffleTitle: () => void;
}

export const BuilderForm: React.FC<BuilderFormProps> = ({
  name,
  role,
  stack,
  builderTitle,
  personalLine,
  xHandle,
  githubUsername,
  onChangeName,
  onChangeRole,
  onChangeStack,
  onChangePersonalLine,
  onChangeXHandle,
  onChangeGithubUsername,
  onShuffleTitle
}) => {
  return (
    <div className="space-y-4 text-[#FAF6EE]">
      <h3 className="text-sm font-black uppercase tracking-wider">
        2. Enter Builder Details
      </h3>

      {/* Name */}
      <div className="space-y-1">
        <label htmlFor="builder-name-input" className="text-xs font-mono text-[#FAD000] font-bold uppercase flex items-center gap-1.5 cursor-pointer">
          <User className="w-3.5 h-3.5" /> BUILDER NAME <span className="text-[#FF007A]">*</span>
        </label>
        <input
          id="builder-name-input"
          type="text"
          value={name}
          onChange={(e) => onChangeName(e.target.value)}
          placeholder="ENTER YOUR NAME"
          maxLength={30}
          autoComplete="off"
          data-1p-ignore="true"
          className="w-full bg-[#052617] border-2 border-[#FAF6EE]/30 focus:border-[#FAD000] rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#FAF6EE] placeholder:text-[#FAF6EE]/40 placeholder:font-mono outline-none transition-colors"
        />
      </div>

      {/* Role */}
      <div className="space-y-1">
        <label htmlFor="builder-role-input" className="text-xs font-mono text-[#FAD000] font-bold uppercase flex items-center gap-1.5 cursor-pointer">
          <Code2 className="w-3.5 h-3.5" /> ROLE / BUILDER TYPE <span className="text-[#FF007A]">*</span>
        </label>
        <input
          id="builder-role-input"
          type="text"
          value={role}
          onChange={(e) => onChangeRole(e.target.value)}
          placeholder="E.G. FULL STACK DEVELOPER"
          maxLength={40}
          autoComplete="off"
          data-1p-ignore="true"
          className="w-full bg-[#052617] border-2 border-[#FAF6EE]/30 focus:border-[#FAD000] rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#FAF6EE] placeholder:text-[#FAF6EE]/40 placeholder:font-mono outline-none transition-colors"
        />
      </div>

      {/* Generated Builder Class & Shuffle Button */}
      <div className="bg-[#052617] border-2 border-[#FAD000] rounded-2xl p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold text-[#FAF6EE]/80 uppercase flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FF007A]" /> BUILDER CLASS
          </span>
          {role.trim() && (
            <button
              type="button"
              onClick={onShuffleTitle}
              className="inline-flex items-center gap-1 bg-[#FAD000] text-[#072D1C] hover:bg-[#ffe248] font-black text-xs px-2.5 py-1 rounded-lg border border-[#072D1C] cursor-pointer shadow-[2px_2px_0px_0px_#FF007A] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              <Shuffle className="w-3 h-3" /> SHUFFLE TITLE
            </button>
          )}
        </div>
        <div className="text-base sm:text-lg font-black uppercase font-mono tracking-wide">
          {builderTitle ? (
            <span className="text-[#FAD000]">{builderTitle}</span>
          ) : (
            <span className="text-[#FAF6EE]/40 text-xs sm:text-sm font-normal">
              YOUR BUILDER TITLE WILL APPEAR HERE
            </span>
          )}
        </div>
      </div>

      {/* Stack */}
      <div className="space-y-1">
        <label htmlFor="builder-stack-input" className="text-xs font-mono text-[#FAD000] font-bold uppercase flex items-center gap-1.5 cursor-pointer">
          <Code2 className="w-3.5 h-3.5" /> SKILLS / STACK <span className="text-[#FF007A]">*</span>
        </label>
        <input
          id="builder-stack-input"
          type="text"
          value={stack}
          onChange={(e) => onChangeStack(e.target.value)}
          placeholder="E.G. REACT • NODE • C++"
          maxLength={50}
          autoComplete="off"
          data-1p-ignore="true"
          className="w-full bg-[#052617] border-2 border-[#FAF6EE]/30 focus:border-[#FAD000] rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#FAF6EE] placeholder:text-[#FAF6EE]/40 placeholder:font-mono outline-none transition-colors"
        />
      </div>

      {/* Personal Line */}
      <div className="space-y-1">
        <label htmlFor="builder-personal-line-input" className="text-xs font-mono text-[#FAF6EE]/80 font-bold uppercase flex items-center gap-1.5 cursor-pointer">
          <Quote className="w-3.5 h-3.5 text-[#FAD000]" /> PERSONAL LINE (OPTIONAL)
        </label>
        <input
          id="builder-personal-line-input"
          type="text"
          value={personalLine}
          onChange={(e) => onChangePersonalLine(e.target.value)}
          placeholder="WRITE YOUR BUILDER MOTTO (OPTIONAL)"
          maxLength={60}
          autoComplete="off"
          data-1p-ignore="true"
          className="w-full bg-[#052617] border-2 border-[#FAF6EE]/30 focus:border-[#FAD000] rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#FAF6EE] placeholder:text-[#FAF6EE]/40 placeholder:font-mono outline-none transition-colors"
        />
      </div>

      {/* Handles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <div className="space-y-1">
          <label htmlFor="builder-xhandle-input" className="text-xs font-mono text-[#FAF6EE]/80 font-bold uppercase flex items-center gap-1.5 cursor-pointer">
            <AtSign className="w-3.5 h-3.5 text-[#FF007A]" /> X HANDLE (OPTIONAL)
          </label>
          <input
            id="builder-xhandle-input"
            type="text"
            value={xHandle}
            onChange={(e) => onChangeXHandle(e.target.value)}
            placeholder="@YOURHANDLE"
            maxLength={30}
            autoComplete="off"
            data-1p-ignore="true"
            className="w-full bg-[#052617] border-2 border-[#FAF6EE]/30 focus:border-[#FAD000] rounded-xl px-3.5 py-2 text-sm font-bold text-[#FAF6EE] placeholder:text-[#FAF6EE]/40 placeholder:font-mono outline-none transition-colors"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="builder-github-input" className="text-xs font-mono text-[#FAF6EE]/80 font-bold uppercase flex items-center gap-1.5 cursor-pointer">
            <Github className="w-3.5 h-3.5 text-[#FAD000]" /> GITHUB (OPTIONAL)
          </label>
          <input
            id="builder-github-input"
            type="text"
            value={githubUsername}
            onChange={(e) => onChangeGithubUsername(e.target.value)}
            placeholder="YOURUSERNAME"
            maxLength={30}
            autoComplete="off"
            data-1p-ignore="true"
            className="w-full bg-[#052617] border-2 border-[#FAF6EE]/30 focus:border-[#FAD000] rounded-xl px-3.5 py-2 text-sm font-bold text-[#FAF6EE] placeholder:text-[#FAF6EE]/40 placeholder:font-mono outline-none transition-colors"
          />
        </div>
      </div>
    </div>
  );
};
