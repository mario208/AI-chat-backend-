import { useState, useRef, useCallback } from "react";
import { Send, ImagePlus, Paperclip, X } from "lucide-react";
import { Mode } from "@/types/chat";

interface ChatInputProps {
  onSend: (content: string, imageUrl?: string, fileName?: string) => void;
  isLoading: boolean;
  mode: Mode;
}

export function ChatInput({ onSend, isLoading, mode }: ChatInputProps) {
  const [input, setInput] = useState("");
  const [preview, setPreview] = useState<{ url: string; name: string; file: File } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    const text = input.trim();
    if (!text && !preview) return;
    onSend(text || "(attached file)", preview?.url, preview?.name);
    setInput("");
    setPreview(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleFile = useCallback((file: File) => {
    const url = URL.createObjectURL(file);
    setPreview({ url, name: file.name, file });
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const showImageBtn = mode === "image";
  const showFileBtn = mode === "file";

  const placeholder = {
    chat: "Send a message…",
    text: "Enter your prompt for text generation…",
    image: "Describe or ask about the uploaded image…",
    file: "Ask about the uploaded file…",
  }[mode];

  return (
    <div
      className="border-t border-white/20 bg-gradient-to-br from-[#e0e7ff80] to-[#f0fdfa80] backdrop-blur-lg px-6 py-5 rounded-b-2xl shadow-inner"
      style={{
        borderTop: "1.5px solid rgba(255,255,255,0.18)",
        backdropFilter: "blur(16px) saturate(180%)"
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      {preview && (
        <div className="mb-4 flex items-center gap-3 animate-fade-in">
          {preview.file.type.startsWith("image/") ? (
            <img src={preview.url} alt="Preview" className="h-16 w-16 object-cover rounded-xl border border-white/30 shadow" />
          ) : (
            <div className="h-16 px-5 flex items-center gap-2 bg-gradient-to-tr from-indigo-100 to-cyan-100 rounded-xl text-base text-indigo-500 font-medium shadow">
              <Paperclip className="w-5 h-5 text-indigo-400" /> {preview.name}
            </div>
          )}
          <button onClick={() => setPreview(null)} className="text-gray-400 hover:text-indigo-500 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="flex items-end gap-3">
        {(showImageBtn || showFileBtn) && (
          <>
            <input
              ref={fileRef}
              type="file"
              className="hidden"
              accept={showImageBtn ? "image/*" : "*"}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />
            <button
              onClick={() => fileRef.current?.click()}
              className="p-3 rounded-xl bg-gradient-to-tr from-indigo-100 to-cyan-100 text-indigo-400 hover:text-indigo-700 hover:bg-gradient-to-tr hover:from-indigo-200 hover:to-cyan-100 shadow transition-all"
              title={showImageBtn ? "Upload image" : "Upload file"}
            >
              {showImageBtn ? <ImagePlus className="w-5 h-5" /> : <Paperclip className="w-5 h-5" />}
            </button>
          </>
        )}

        <div className="flex-1 relative">
          <textarea
            ref={textRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            rows={1}
            className="w-full resize-none bg-white/40 rounded-xl px-5 py-4 pr-14 text-indigo-700 placeholder:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/60 max-h-36 overflow-y-auto shadow"
            style={{ minHeight: "52px" }}
          />
          <button
            onClick={handleSubmit}
            disabled={isLoading || (!input.trim() && !preview)}
            className="absolute right-3 bottom-3 p-2.5 rounded-xl bg-gradient-to-tr from-indigo-400 to-cyan-400 text-white hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
