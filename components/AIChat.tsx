"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import styles from "./AIChat.module.css";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setTimeout(() => {
      setIsConnected(true);
    }, 500);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !isConnected) return;

    const userMessage: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    setIsTyping(true);

    setTimeout(() => {
      const assistantMessage: Message = {
        role: "assistant",
        content: "Obrigado pela sua mensagem. Este é um protótipo - a integração com IA será implementada em produção.",
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className="fixed bottom-6 right-6 w-[420px] max-w-[calc(100vw-48px)] h-[60vh] min-h-[400px] max-h-[700px] z-[100] bg-black border border-purple-500/30 rounded-lg shadow-2xl flex flex-col sm:w-[480px] md:w-[520px] touch-action-pan-y"
      role="complementary"
      aria-label="Chat com IA"
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <div className="px-4 py-3 border-b border-purple-500/30 flex items-center justify-between">
        <h3 className="text-sm font-light text-white">Chat com IA</h3>
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              isConnected ? "bg-green-500" : "bg-yellow-500"
            }`}
          />
          <span className="text-xs text-gray-400">
            {isConnected ? "Conectado" : "A ligar..."}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-none [&::-webkit-scrollbar]:hidden" style={{ WebkitOverflowScrolling: 'touch', overscrollBehaviorY: 'contain' }}>
        {messages.length === 0 && (
          <div className="text-center text-gray-500 text-sm mt-8">
            Olá! Como posso ajudá-lo?
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] px-3 py-2 rounded-lg text-sm font-light ${
                message.role === "user"
                  ? "bg-purple-600 text-white"
                  : "bg-gray-800 text-white"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-800 text-white px-3 py-2 rounded-lg text-sm">
              <div className="flex gap-1">
                <span className={`animate-bounce ${styles.typingDot1}`}>
                  ●
                </span>
                <span className={`animate-bounce ${styles.typingDot2}`}>
                  ●
                </span>
                <span className={`animate-bounce ${styles.typingDot3}`}>
                  ●
                </span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-purple-500/30">
        <div className="flex gap-2">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escreva a sua mensagem..."
            disabled={!isConnected}
            className={`flex-1 bg-gray-900 text-white text-sm font-light px-3 py-2 rounded border border-gray-700 focus:outline-none focus:border-purple-500 resize-none disabled:opacity-50 ${styles.messageInput}`}
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || !isConnected}
            className="px-4 py-2 bg-purple-600 text-white text-sm font-light rounded hover:bg-purple-700 active:bg-purple-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ WebkitTapHighlightColor: 'transparent', touchAction: 'manipulation' }}
          >
            Enviar
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Enter para enviar, Shift+Enter para nova linha
        </p>
      </div>
    </div>
  );
}

