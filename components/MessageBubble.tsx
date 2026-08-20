"use client";

import { MessageRole } from "@/lib/generated/prisma";

interface MessageBubbleProps {
  role: MessageRole;
  content: React.ReactNode;
  time: string;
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
        className={`px-[18px] py-[13px] rounded-[16px] max-w-[580px] text-[0.9rem] leading-[1.6] ${
          isAi 
            ? "bg-gradient-to-br from-[#232323] to-[#1c1c1c] border border-white/5 text-white rounded-tl-[4px] shadow-[0_4px_16px_rgba(0,0,0,0.5),_inset_0_1px_0_rgba(255,255,255,0.04),_inset_0_-1px_0_rgba(0,0,0,0.3)]"
            : "bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#ffe066] text-black font-semibold rounded-tr-[4px] shadow-[0_4px_16px_rgba(0,0,0,0.5),_0_0_20px_rgba(245,197,24,0.3),_inset_0_1px_0_rgba(255,255,255,0.6),_inset_0_-2px_0_rgba(0,0,0,0.25)]"
        }`}
      >
        {content}
      </div>
      <span className="text-[0.68rem] text-[#555] mt-[5px]">{time}</span>
    </div>
  );
}
