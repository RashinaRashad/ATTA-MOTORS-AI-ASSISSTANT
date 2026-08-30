"use client";

import { MessageRole } from "@/lib/generated/prisma";
import React from "react";

interface MessageBubbleProps {
  role: MessageRole;
  content: React.ReactNode;
  time: string;
}

/**
 * Formats raw AI response text with clean HTML formatting (bolding, lists, line breaks)
 */
function formatMarkdownText(text: string): React.ReactNode {
  if (typeof text !== "string") return text;

  // Clean out any safety headers or raw ```cars blocks injected by LLM/guardrails
  const cleanStr = text
    .replace(/^User Safety:\s*\w+\s*/gim, "")
    .replace(/^Response Safety:\s*\w+\s*/gim, "")
    .replace(/User Safety:\s*\w+/gi, "")
    .replace(/Response Safety:\s*\w+/gi, "")
    .replace(/```cars[\s\S]*?(```|$)/gi, "")
    .replace(/```cars/gi, "")
    .trim();

  // Split text into paragraphs by double newlines or single newlines
  const lines = cleanStr.split("\n");

  return (
    <div className="space-y-1.5 whitespace-pre-wrap font-body">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;

        // Handle Bullet points (- or • or *)
        const isBullet = trimmed.startsWith("- ") || trimmed.startsWith("• ") || trimmed.startsWith("* ");
        const lineContent = isBullet ? trimmed.replace(/^[-•*]\s+/, "") : trimmed;

        // Parse **bold** tags inside the line
        const parts = lineContent.split(/(\*\*.*?\*\*)/g);
        const parsedNode = parts.map((part, pIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={pIdx} className="font-bold text-[#f5c518] drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return part;
        });

        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-2 my-0.5">
              <span className="text-[#f5c518] font-bold text-xs mt-1">•</span>
              <span className="flex-1 leading-relaxed">{parsedNode}</span>
            </div>
          );
        }

        return (
          <p key={idx} className="leading-relaxed">
            {parsedNode}
          </p>
        );
      })}
    </div>
  );
}

export default function MessageBubble({ role, content, time }: MessageBubbleProps) {
  const isAi = role === "assistant";

  return (
    <div className={`px-9 py-1.5 flex flex-col ${isAi ? "items-start" : "items-end"}`}>
      {isAi && (
        <div className="flex items-center gap-2 mb-[7px]">
          <div className="w-[30px] h-[30px] rounded-[9px] shrink-0 bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] flex items-center justify-center font-heading text-[0.8rem] font-extrabold text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.5),_0_3px_0_#8a6a00,_0_4px_8px_rgba(0,0,0,0.4),_0_0_12px_rgba(245,197,24,0.3)]">
            A
          </div>
          <span className="font-heading text-[0.75rem] font-semibold text-[#aaa]">ATTA Assistant</span>
        </div>
      )}

      <div
        className={`px-[18px] py-[13px] rounded-[16px] max-w-[620px] text-[0.9rem] leading-[1.6] ${
          isAi
            ? "bg-gradient-to-br from-[#232323] to-[#1c1c1c] border border-white/5 text-white rounded-tl-[4px] shadow-[0_4px_16px_rgba(0,0,0,0.5),_inset_0_1px_0_rgba(255,255,255,0.04),_inset_0_-1px_0_rgba(0,0,0,0.3)]"
            : "bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#ffe066] text-black font-semibold rounded-tr-[4px] shadow-[0_4px_16px_rgba(0,0,0,0.5),_0_0_20px_rgba(245,197,24,0.3),_inset_0_1px_0_rgba(255,255,255,0.6),_inset_0_-2px_0_rgba(0,0,0,0.25)]"
        }`}
      >
        {typeof content === "string" && isAi ? formatMarkdownText(content) : content}
      </div>
      <span className="text-[0.68rem] text-[#555] mt-[5px]">{time}</span>
    </div>
  );
}
