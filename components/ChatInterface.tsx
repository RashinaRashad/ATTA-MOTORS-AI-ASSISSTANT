"use client";

import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import CarCarousel from "./CarCarousel";
import { useChat } from "@/hooks/useChat";

export default function ChatInterface() {
  const [sessionId, setSessionId] = useState<string>("");
  const { messages, isTyping, sendMessage, clearChat } = useChat(sessionId);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const [stockSummary, setStockSummary] = useState<string>("Checking live inventory...");
  const [suggestions, setSuggestions] = useState<string[]>([
    "Show me luxury SUVs",
    "Do you have any V8 engines?",
    "I'm looking for a fuel-efficient car",
    "Compare Civic and Altis"
  ]);

  // Initialize session ID
  useEffect(() => {
    let id = localStorage.getItem("atta_session_id");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("atta_session_id", id);
    }
    setSessionId(id);
  }, []);

  // Fetch dynamic stock for empty state suggestions
  useEffect(() => {
    fetch("/api/cars")
      .then(res => res.json())
      .then(data => {
        if (data.cars && data.cars.length > 0) {
          const names = data.cars.slice(0, 4).map((c: any) => `${c.make} ${c.model}`);
          setStockSummary(`Currently in stock: ${names.join(", ")} and more.`);
          
          if (data.cars.length >= 2) {
            setSuggestions([
              `Show me the ${data.cars[0].make} ${data.cars[0].model}`,
              `Tell me about ${data.cars[1].make} cars`,
              `What is the price of the ${data.cars[0].model}?`,
              `Compare ${data.cars[0].model} and ${data.cars[1].model}`
            ]);
          }
        } else {
          setStockSummary("Our showroom inventory is currently being updated.");
        }
      })
      .catch(() => setStockSummary("Live inventory is currently offline."));
  }, []);

  // Auto-scroll to bottom with delay for image loading
  useEffect(() => {
    const timeout = setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 150);
    return () => clearTimeout(timeout);
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input.trim());
    setInput("");
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      
      {/* Sidebar (Optional for future chat history) */}
      <aside className="w-[265px] shrink-0 bg-gradient-to-b from-[#141414] to-[#111] border-r border-[#f5c518]/10 flex flex-col shadow-[inset_-1px_0_0_rgba(255,255,255,0.02),_4px_0_20px_rgba(0,0,0,0.4)]">
        <div className="p-4 border-b border-[#f5c518]/10">
          <button 
            onClick={clearChat}
            className="w-full py-2.5 px-3.5 border-none rounded-xl cursor-pointer bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] text-black font-heading text-[0.85rem] font-bold flex items-center justify-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),_0_3px_0_#8a6a00,_0_4px_12px_rgba(0,0,0,0.4),_0_0_16px_rgba(245,197,24,0.2)] transition-all hover:translate-y-[-1px] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),_0_4px_0_#8a6a00,_0_8px_20px_rgba(0,0,0,0.5),_0_0_24px_rgba(245,197,24,0.3)]"
          >
            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New Conversation
          </button>
        </div>
        <div className="font-heading text-[0.65rem] font-bold tracking-[0.12em] uppercase text-[#555] px-4 pt-4 pb-2">
          Current Session
        </div>
        <div className="p-2.5 mx-2 my-0.5 rounded-[10px] bg-gradient-to-br from-[#f5c518]/10 to-[#f5c518]/5 border-l-2 border-[#f5c518] pl-3 text-white text-[0.84rem] shadow-[inset_0_1px_0_rgba(245,197,24,0.1),_inset_0_-1px_0_rgba(0,0,0,0.2)]">
          Active Chat
          <span className="text-[0.68rem] text-[#555] block mt-0.5">Auto-saved</span>
        </div>
        <div className="mt-auto p-4 border-t border-white/5 text-[0.72rem] text-[#555] text-center leading-relaxed">
          🔒 Session auto-saved<br/>No login needed
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-black before:absolute before:inset-0 before:pointer-events-none before:z-0 before:bg-[radial-gradient(ellipse_60%_40%_at_20%_10%,_rgba(245,197,24,0.04)_0%,_transparent_60%),_radial-gradient(ellipse_40%_30%_at_80%_90%,_rgba(245,197,24,0.03)_0%,_transparent_60%)]">
        
        {/* Messages */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto py-7 flex flex-col gap-1 relative z-10 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[#333]">
          
          {/* Empty State */}
          {messages.length === 0 && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 mt-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(245,197,24,0.3),_inset_0_2px_0_rgba(255,255,255,0.5)]">
                <span className="text-black font-extrabold text-2xl font-heading tracking-tighter">AM</span>
              </div>
              <h2 className="text-2xl font-heading font-bold text-white mb-3 text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">Welcome to ATTA Motors</h2>
              <p className="text-[#999] text-center max-w-[420px] mb-4 text-[0.9rem] leading-relaxed">
                I'm your AI car advisor. I can help you browse our premium inventory, compare detailed specifications, and connect you with our sales team.
              </p>
              
              <div className="px-4 py-2 bg-[#f5c518]/10 border border-[#f5c518]/20 rounded-lg mb-8 text-[0.8rem] text-[#f5c518] text-center max-w-[450px]">
                {stockSummary}
              </div>
              
              <div className="flex flex-wrap justify-center gap-2.5 max-w-[500px]">
                {suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInput(suggestion)}
                    className="px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-white text-[0.8rem] hover:bg-white/10 hover:border-[#f5c518]/50 hover:shadow-[0_0_15px_rgba(245,197,24,0.15)] transition-all cursor-pointer font-body"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div key={msg.id} className="flex flex-col">
              <MessageBubble 
                role={msg.role} 
                content={msg.content}
                time={new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              />
              
              {/* Car Cards */}
              {msg.cars && msg.cars.length > 0 && (
                <CarCarousel cars={msg.cars} />
              )}

              {/* Contact Toast */}
              {msg.contactDetected && (
                <div className="mx-9 my-3 px-[18px] py-[13px] bg-gradient-to-br from-[#22c55e]/10 to-[#22c55e]/5 border border-[#22c55e]/25 rounded-xl flex items-center gap-2.5 text-[0.83rem] text-[#22c55e] shadow-[0_4px_16px_rgba(0,0,0,0.4),_0_0_20px_rgba(34,197,94,0.1),_inset_0_1px_0_rgba(34,197,94,0.15)] relative z-10">
                  ✅ <span><strong>Contact info received!</strong> Our sales team has been notified and will reach out shortly.</span>
                </div>
              )}
            </div>
          ))}

          {isTyping && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <div className="px-7 py-4 shrink-0 bg-gradient-to-b from-[#0c0c0c]/95 to-[#0a0a0a]/98 border-t border-[#f5c518]/10 shadow-[0_-4px_24px_rgba(0,0,0,0.5),_0_-1px_0_rgba(255,255,255,0.02)] relative z-10">
          <p className="text-[0.72rem] text-[#555] mb-2.5 text-center">💡 Try: "Show me SUVs under 4 million" or "Compare the Civic and Camry"</p>
          <form 
            onSubmit={handleSubmit}
            className="flex items-end gap-3 bg-gradient-to-br from-[#1e1e1e] to-[#181818] border-[1.5px] border-white/5 rounded-[14px] p-3 shadow-[0_4px_12px_rgba(0,0,0,0.4),_inset_0_1px_0_rgba(255,255,255,0.04),_inset_0_-1px_0_rgba(0,0,0,0.3)] transition-all focus-within:border-[#f5c518]/40 focus-within:shadow-[0_4px_12px_rgba(0,0,0,0.4),_0_0_0_3px_rgba(245,197,24,0.08),_0_0_20px_rgba(245,197,24,0.08),_inset_0_1px_0_rgba(255,255,255,0.04)]"
          >
            <textarea 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              rows={1}
              placeholder="Ask about our inventory, prices, or any car question..."
              className="flex-1 bg-transparent border-none outline-none resize-none font-body text-[0.9rem] text-white leading-relaxed max-h-[120px] min-h-[24px] placeholder:text-[#555]"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isTyping}
              className="w-[42px] h-[42px] border-none rounded-[11px] cursor-pointer shrink-0 bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),_0_3px_0_#8a6a00,_0_4px_10px_rgba(0,0,0,0.4),_0_0_14px_rgba(245,197,24,0.3)] flex items-center justify-center transition-all hover:translate-y-[-2px] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.55),_0_4px_0_#8a6a00,_0_8px_20px_rgba(0,0,0,0.5),_0_0_24px_rgba(245,197,24,0.4)] active:translate-y-[1px] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),_0_2px_0_#8a6a00] disabled:opacity-50 disabled:pointer-events-none"
            >
              <svg width="15" height="15" fill="none" stroke="#000" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </form>
        </div>
      </main>

    </div>
  );
}
