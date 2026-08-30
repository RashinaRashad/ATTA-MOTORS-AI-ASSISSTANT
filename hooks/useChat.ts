import { useState, useCallback } from "react";
import { Car } from "@/lib/generated/prisma";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  cars?: Car[];
  contactDetected?: boolean;
}

export function useChat(sessionId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [chatId, setChatId] = useState<string | null>(null);

  const sendMessage = useCallback(async (content: string) => {
    // Optimistic user message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const userName = typeof window !== "undefined" ? localStorage.getItem("atta_user_name") || undefined : undefined;
      const userEmail = typeof window !== "undefined" ? localStorage.getItem("atta_user_email") || undefined : undefined;

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          sessionId,
          chatId: chatId || undefined,
          userName,
          userEmail,
        })
      });

      if (!res.ok) throw new Error("Failed to send message");

      const data = await res.json();
      
      if (!chatId && data.chatId) {
        setChatId(data.chatId);
      }

      const aiMsg: ChatMessage = {
        id: data.messageId || (Date.now() + 1).toString(),
        role: "assistant",
        content: data.reply,
        cars: data.cars,
        contactDetected: data.contactDetected
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      const errMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I am checking our showroom inventory for you. Please click send again or ask about any car model!",
      };
      setMessages(prev => [...prev, errMessage]);
    } finally {
      setIsTyping(false);
    }
  }, [sessionId, chatId]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setChatId(null);
  }, []);

  return {
    messages,
    isTyping,
    sendMessage,
    clearChat
  };
}
