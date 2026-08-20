"use client";

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-2.5 px-9 py-2 relative z-10">
      <div className="w-[30px] h-[30px] rounded-[9px] shrink-0 bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] flex items-center justify-center font-heading text-[0.78rem] font-extrabold text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.5),_0_3px_0_#8a6a00,_0_4px_8px_rgba(0,0,0,0.4),_0_0_12px_rgba(245,197,24,0.3)]">
        A
      </div>
      <div className="flex gap-[5px] px-[18px] py-[13px] bg-gradient-to-br from-[#232323] to-[#1c1c1c] border border-white/5 rounded-[4px_16px_16px_16px] shadow-[0_4px_12px_rgba(0,0,0,0.4),_inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="w-[7px] h-[7px] rounded-full bg-[#f5c518]/40 animate-[bounce_1.2s_ease_infinite]" />
        <div className="w-[7px] h-[7px] rounded-full bg-[#f5c518]/40 animate-[bounce_1.2s_ease_infinite_0.2s]" />
        <div className="w-[7px] h-[7px] rounded-full bg-[#f5c518]/40 animate-[bounce_1.2s_ease_infinite_0.4s]" />
      </div>
      <span className="text-[0.75rem] text-[#aaa] italic ml-1">ATTA is typing...</span>
    </div>
  );
}
