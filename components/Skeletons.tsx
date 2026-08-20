export function CarCardSkeleton() {
  return (
    <div className="w-[220px] shrink-0 rounded-[16px] overflow-hidden relative bg-gradient-to-br from-[#202020] via-[#181818] to-[#1e1e1e] border border-white/5 animate-pulse">
      <div className="h-[130px] w-full bg-white/5" />
      <div className="p-3.5">
        <div className="w-[60px] h-[18px] rounded-full bg-white/10 mb-3" />
        <div className="w-[140px] h-[20px] rounded-md bg-white/10 mb-2" />
        <div className="w-[100px] h-[22px] rounded-md bg-[#f5c518]/20" />
      </div>
    </div>
  );
}

export function ChatMessageSkeleton({ isAi = false }: { isAi?: boolean }) {
  return (
    <div className={`px-9 py-1.5 flex flex-col ${isAi ? "items-start" : "items-end"}`}>
      {isAi && (
        <div className="flex items-center gap-2 mb-[7px]">
          <div className="w-[30px] h-[30px] rounded-[9px] bg-white/10 animate-pulse" />
          <div className="w-[80px] h-[14px] rounded bg-white/5 animate-pulse" />
        </div>
      )}
      <div className={`w-[250px] h-[60px] rounded-[16px] animate-pulse ${
        isAi ? "bg-[#232323] rounded-tl-[4px]" : "bg-[#f5c518]/20 rounded-tr-[4px]"
      }`} />
    </div>
  );
}
