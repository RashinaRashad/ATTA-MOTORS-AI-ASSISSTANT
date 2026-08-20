import ChatInterface from "@/components/ChatInterface";

export const metadata = {
  title: "AI Assistant | ATTA Motors",
  description: "Chat with the ATTA Motors AI assistant to find your perfect car.",
};

export default function ChatPage() {
  return (
    <div className="bg-black min-h-[calc(100vh-64px)]">
      <ChatInterface />
    </div>
  );
}
