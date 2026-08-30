"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import CarCarousel from "./CarCarousel";
import UserLeadModal from "./UserLeadModal";
import { useChat } from "@/hooks/useChat";

export default function ChatInterface() {
  const [sessionId, setSessionId] = useState<string>("");
  const { messages, isTyping, sendMessage, clearChat } = useChat(sessionId);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const [stockSummary, setStockSummary] = useState<string>("Checking live inventory...");
  const [userName, setUserName] = useState<string>("");
  const [userEmail, setUserEmail] = useState<string>("");
  const [showLeadModal, setShowLeadModal] = useState<boolean>(false);

  const [suggestions, setSuggestions] = useState<string[]>([
    "Show me luxury SUVs",
    "Do you have any V8 engines?",
    "I'm looking for a fuel-efficient car",
    "Compare Civic and Altis"
  ]);

  // Initialize session ID and User Lead check
  useEffect(() => {
    let id = localStorage.getItem("atta_session_id");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("atta_session_id", id);
    }
    setSessionId(id);

    const savedName = localStorage.getItem("atta_user_name");
    const savedEmail = localStorage.getItem("atta_user_email");

    if (savedName && savedEmail) {
      setUserName(savedName);
      setUserEmail(savedEmail);
    }
    // ALWAYS open the pop-up modal whenever user enters the AI Chat
    setShowLeadModal(true);
  }, []);

  const handleModalComplete = (name: string, email: string) => {
    setUserName(name);
    setUserEmail(email);
    setShowLeadModal(false);
  };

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
    <>
      <UserLeadModal 
        isOpen={showLeadModal} 
        initialName={userName}
        initialEmail={userEmail}
        onComplete={handleModalComplete} 
      />

      <div className="flex h-screen overflow-hidden">
        
        {/* Sidebar */}
        <aside className="w-[265px] shrink-0 bg-[var(--card-bg)] border-r border-[var(--border)] flex flex-col shadow-md transition-colors duration-300">
          <div className="p-4 border-b border-[var(--border)] space-y-2">
            <Link
              href="/"
              className="w-full py-2 px-3 rounded-xl border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[#f5c518] text-[0.8rem] font-bold flex items-center justify-center gap-1.5 transition-all"
            >
              ← Back to Website
            </Link>

            <button 
              onClick={clearChat}
              className="w-full py-2.5 px-3.5 border-none rounded-xl cursor-pointer bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] text-black font-heading text-[0.85rem] font-bold flex items-center justify-center gap-2 shadow-sm transition-all hover:translate-y-[-1px]"
            >
              <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              New Conversation
            </button>
          </div>

          <div className="font-heading text-[0.65rem] font-bold tracking-[0.12em] uppercase text-[var(--text-muted)] px-4 pt-4 pb-1">
            Registered Visitor
          </div>

          <div className="p-3 mx-2 my-1 rounded-xl bg-[#f5c518]/10 border-l-3 border-[#f5c518] text-[var(--text-primary)] text-[0.84rem] relative group">
            <strong className="block font-heading text-[#f5c518]">{userName || "Guest Visitor"}</strong>
            <span className="text-[0.7rem] text-[var(--text-secondary)] block truncate mb-1.5">{userEmail || "Concierge Session"}</span>
            <button
              onClick={() => setShowLeadModal(true)}
              className="text-[0.68rem] text-[#f5c518] hover:underline font-bold flex items-center gap-1 cursor-pointer"
            >
              ✏️ Change Name / Email
            </button>
          </div>

          <div className="mt-auto p-4 border-t border-[var(--border)] text-[0.72rem] text-[var(--text-muted)] text-center leading-relaxed">
            🔒 Concierge Session Active<br/>No login needed
          </div>
        </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[var(--bg-main)] transition-colors duration-300">
        
        {/* Messages */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto py-7 flex flex-col gap-1 relative z-10 scrollbar-thin">
          
          {/* Empty State */}
          {messages.length === 0 && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 mt-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] flex items-center justify-center mb-6 shadow-lg">
                <span className="text-black font-extrabold text-2xl font-heading tracking-tighter">AM</span>
              </div>
              <h2 className="text-2xl font-heading font-bold text-[var(--text-primary)] mb-3 text-center">Welcome to ATTA Motors</h2>
              <p className="text-[var(--text-secondary)] text-center max-w-[420px] mb-4 text-[0.9rem] leading-relaxed">
                I&apos;m your AI car advisor. I can help you browse our premium inventory, compare detailed specifications, and connect you with our sales team.
              </p>
              
              <div className="px-4 py-2 bg-[#f5c518]/10 border border-[#f5c518]/30 rounded-lg mb-8 text-[0.8rem] text-[#f5c518] text-center max-w-[450px]">
                {stockSummary}
              </div>
              
              <div className="flex flex-wrap justify-center gap-2.5 max-w-[500px]">
                {suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInput(suggestion)}
                    className="px-4 py-2.5 rounded-full bg-white/5 dark:bg-white/5 border border-[var(--border)] text-[var(--text-primary)] text-[0.8rem] hover:border-[#f5c518] transition-all cursor-pointer font-body"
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
                <div className="mx-9 my-3 px-[18px] py-[13px] bg-gradient-to-br from-[#22c55e]/10 to-[#22c55e]/5 border border-[#22c55e]/30 rounded-xl flex items-center gap-2.5 text-[0.83rem] text-[#22c55e] shadow-md relative z-10">
                  ✅ <span><strong>Contact info received!</strong> Our sales team has been notified and will reach out shortly.</span>
                </div>
              )}
            </div>
          ))}

          {isTyping && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <div className="px-7 py-4 shrink-0 bg-[var(--card-bg)] border-t border-[var(--border)] relative z-10 transition-colors duration-300">
          <p className="text-[0.72rem] text-[var(--text-muted)] mb-2.5 text-center">💡 Try: &quot;Show me SUVs under 4 million&quot; or &quot;Compare the Civic and Camry&quot;</p>
          <form 
            onSubmit={handleSubmit}
            className="flex items-end gap-3 bg-[var(--surface-2)] border border-[var(--border)] rounded-[14px] p-3 transition-all focus-within:border-[#f5c518]"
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
              className="flex-1 bg-transparent border-none outline-none resize-none font-body text-[0.9rem] text-[var(--text-primary)] leading-relaxed max-h-[120px] min-h-[24px] placeholder:text-[var(--text-muted)]"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isTyping}
              className="w-[42px] h-[42px] border-none rounded-[11px] cursor-pointer shrink-0 bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] flex items-center justify-center transition-all hover:translate-y-[-2px] disabled:opacity-50 disabled:pointer-events-none"
            >
              <svg width="15" height="15" fill="none" stroke="#000" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </form>
        </div>
      </main>
    </div>
  </>
);
}
