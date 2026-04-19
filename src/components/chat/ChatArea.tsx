import { useRef, useEffect } from "react";
import { Conversation, Mode } from "@/types/chat";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { TypingIndicator } from "./TypingIndicator";
import { SystemPrompt } from "./SystemPrompt";
import { Trash2, Download, MessageSquare, Type, Image, FileText } from "lucide-react";

interface ChatAreaProps {
  conversation: Conversation;
  mode: Mode;
  onSend: (content: string, imageUrl?: string, fileName?: string) => void;
  onSetSystemPrompt: (prompt: string) => void;
  onClear: () => void;
  onExport: () => void;
}

const modeConfig = {
  chat: { icon: MessageSquare, label: "Chat Conversation", desc: "Multi-turn chat with AI" },
  text: { icon: Type, label: "Text Generation", desc: "Generate text from a prompt" },
  image: { icon: Image, label: "Image Input", desc: "Upload and analyze images" },
  file: { icon: FileText, label: "File Upload", desc: "Upload and process files" },
};

export function ChatArea({ conversation, mode, onSend, onSetSystemPrompt, onClear, onExport }: ChatAreaProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [conversation.messages, conversation.isLoading]);

  const cfg = modeConfig[mode];
  const Icon = cfg.icon;

  return (
    <div
      className="flex flex-col h-full bg-gradient-to-br from-indigo-100/70 via-cyan-100/60 to-white/80 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/30"
      style={{
        boxShadow: "0 12px 48px 0 rgba(80, 120, 255, 0.13)",
        border: "2px solid rgba(224,231,255,0.25)",
        backdropFilter: "blur(24px) saturate(200%)"
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-12 py-7 border-b border-white/30 bg-gradient-to-r from-indigo-200/40 to-cyan-100/40 backdrop-blur-xl rounded-t-3xl shadow-md">
        <div className="flex items-center gap-5">
          <span className="rounded-xl bg-gradient-to-tr from-indigo-400 to-cyan-300 p-3 shadow-lg">
            <Icon className="w-7 h-7 text-white drop-shadow" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500 tracking-wide">
              {cfg.label}
            </h2>
            <p className="text-sm text-cyan-700/80 font-medium">{cfg.desc}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {conversation.messages.length > 0 && (
            <>
              <button
                onClick={onExport}
                className="p-3 rounded-2xl bg-gradient-to-r from-indigo-100 to-cyan-100 text-indigo-400 hover:text-indigo-700 hover:bg-gradient-to-r hover:from-indigo-200 hover:to-cyan-100 shadow transition-all"
                title="Export conversation"
              >
                <Download className="w-6 h-6" />
              </button>
              <button
                onClick={onClear}
                className="p-3 rounded-2xl bg-gradient-to-r from-pink-100 to-red-100 text-pink-500 hover:text-pink-700 hover:bg-gradient-to-r hover:from-pink-200 hover:to-red-200 shadow transition-all"
                title="Clear chat"
              >
                <Trash2 className="w-6 h-6" />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="px-12 pt-6">
        <SystemPrompt value={conversation.systemPrompt} onChange={onSetSystemPrompt} />
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-12 py-10 space-y-10 bg-transparent"
        style={{ minHeight: 0 }}
      >
        {conversation.messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center text-cyan-400 gap-6">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-indigo-100 to-cyan-100 flex items-center justify-center shadow-lg">
              <Icon className="w-12 h-12 text-indigo-300" />
            </div>
            <p className="text-2xl font-bold text-indigo-500/80">Start a conversation</p>
            <p className="text-base max-w-md mx-auto text-cyan-700/80">
              {mode === "image"
                ? "Upload an image and ask questions about it."
                : mode === "file"
                ? "Upload a file and interact with its contents."
                : "Type a message below to get started."}
            </p>
          </div>
        )}
        {conversation.messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {conversation.isLoading && <TypingIndicator />}
      </div>

      <div className="px-12 pb-8 pt-3 bg-transparent">
        <ChatInput onSend={onSend} isLoading={conversation.isLoading} mode={mode} />
      </div>
    </div>
  );
}
