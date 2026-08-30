import Navbar from "@/components/Navbar";
import ChatInterface from "@/components/ChatInterface";

export const metadata = {
  title: "AI Assistant | ATTA Motors",
  description: "Chat with the ATTA Motors AI assistant to find your perfect car.",
};

export default function ChatPage() {
  return (
    <div className="bg-[var(--bg-main)] text-[var(--text-primary)] min-h-screen transition-colors duration-300">
      <Navbar />
      <div className="pt-16">
        <ChatInterface />
      </div>
    </div>
  );
}
