import { Message } from "@/types/chat";
import { Copy, Check, User, Bot } from "lucide-react";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex gap-4 animate-fade-in ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-md ${
          isUser
            ? "bg-gradient-to-tr from-indigo-400 to-cyan-300"
            : "bg-gradient-to-tr from-gray-200 to-cyan-100"
        }`}
      >
        {isUser ? (
          <User className="w-5 h-5 text-white drop-shadow" />
        ) : (
          <Bot className="w-5 h-5 text-indigo-400" />
        )}
      </div>

      <div className={`group max-w-[75%] flex flex-col ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`rounded-2xl px-6 py-4 shadow-lg border border-white/20 backdrop-blur-md ${
            isUser
              ? "bg-gradient-to-tr from-indigo-400 to-cyan-300 text-white rounded-tr-md"
              : "bg-gradient-to-tr from-indigo-50 to-cyan-100 text-indigo-900 rounded-tl-md"
          }`}
          style={{
            boxShadow: isUser
              ? "0 4px 24px 0 rgba(80, 120, 255, 0.10)"
              : "0 4px 24px 0 rgba(120, 180, 255, 0.08)",
            border: "1.5px solid rgba(255,255,255,0.18)",
            backdropFilter: "blur(8px) saturate(180%)"
          }}
        >
          {message.imageUrl && (
            <img
              src={message.imageUrl}
              alt="Uploaded"
              className="max-w-[260px] rounded-xl mb-3 border border-white/30 shadow"
            />
          )}
          {message.fileName && (
            <div className="flex items-center gap-2 mb-3 px-4 py-2 bg-gradient-to-tr from-indigo-100 to-cyan-100 rounded-lg text-base text-indigo-500 font-medium shadow">
              <Copy className="w-4 h-4 text-indigo-400" /> {message.fileName}
            </div>
          )}
          <div className="prose-chat text-base">
            <ReactMarkdown
              components={{
                code({ className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || "");
                  const code = String(children).replace(/\n$/, "");
                  if (match) {
                    return (
                      <SyntaxHighlighter
                        style={oneDark}
                        language={match[1]}
                        PreTag="div"
                        customStyle={{
                          borderRadius: "0.75rem",
                          fontSize: "0.95rem",
                          background: isUser ? "#6366f1" : "#e0e7ff",
                          color: isUser ? "#fff" : "#312e81"
                        }}
                      >
                        {code}
                      </SyntaxHighlighter>
                    );
                  }
                  return (
                    <code className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-sm" {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        </div>

        {!isUser && (
          <button
            onClick={handleCopy}
            className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400 hover:text-indigo-600 p-1.5 rounded-xl bg-white/40 shadow"
            title="Copy response"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
        )}
      </div>
    </div>
  );
}
