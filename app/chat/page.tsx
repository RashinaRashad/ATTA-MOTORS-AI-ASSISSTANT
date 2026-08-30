import Navbar from "@/components/Navbar";
import ChatInterface from "@/components/ChatInterface";

export const metadata = {
  title: "AI Assistant | ATTA Motors",
  description: "Chat with the ATTA Motors AI assistant to find your perfect car.",
};

export default function ChatPage() {
  return (
    <div className="bg-[var(--bg-main)] text-[var(--text-primary)] h-screen overflow-hidden transition-colors duration-300">
      <Navbar />
      <ChatInterface />
    </div>
  );
}
