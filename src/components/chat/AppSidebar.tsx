import { MessageCircle, Pencil, Image as ImageIcon, FolderOpen, Zap, BookOpen, Code2, Camera, FileText, Star } from "lucide-react";
import { Mode } from "@/types/chat";

interface AppSidebarProps {
  activeMode: Mode;
  onModeChange: (mode: Mode) => void;
  isOpen: boolean;
}

const modes: { mode: Mode; icon: React.ElementType; label: string }[] = [
  { mode: "chat", icon: BookOpen, label: "Chat" },
  { mode: "text", icon: Code2, label: "Text Gen" },
  { mode: "image", icon: Camera, label: "Image" },
  { mode: "file", icon: FileText, label: "File" },
];

export function AppSidebar({ activeMode, onModeChange, isOpen }: AppSidebarProps) {
  return (
    <aside
      className={`flex flex-col transition-all duration-300 shadow-xl ${
        isOpen ? "w-60" : "w-0 md:w-20"
      } overflow-hidden bg-gradient-to-b from-[#e0e7ff80] to-[#f0fdfa80] backdrop-blur-lg border-r border-transparent`}
      style={{
        background: isOpen
          ? "linear-gradient(135deg, rgba(224,231,255,0.85) 0%, rgba(240,253,250,0.85) 100%)"
          : undefined,
        boxShadow: isOpen
          ? "0 8px 32px 0 rgba(31, 38, 135, 0.15)"
          : undefined,
        borderRight: isOpen ? "1.5px solid rgba(255,255,255,0.18)" : undefined,
        backdropFilter: isOpen ? "blur(16px) saturate(180%)" : undefined,
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-white/20 bg-white/10">
        <span className="rounded-full bg-gradient-to-tr from-indigo-400 to-cyan-300 p-2 shadow-md">
          <Star className="w-7 h-7 text-white drop-shadow" />
        </span>
        {isOpen && (
          <span className="ml-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500 font-extrabold text-xl tracking-wide select-none">
            AI Studio
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-6 px-3 space-y-3">
        {modes.map(({ mode, icon: Icon, label }) => {
          const active = activeMode === mode;
          return (
            <button
              key={mode}
              onClick={() => onModeChange(mode)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium text-base shadow-sm transition-all duration-200 border border-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400/60 ${
                active
                  ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-white shadow-lg scale-105"
                  : "bg-white/30 text-gray-700 hover:bg-gradient-to-r hover:from-indigo-200 hover:to-cyan-100 hover:text-indigo-700"
              }`}
              title={label}
            >
              <Icon className={`w-6 h-6 flex-shrink-0 ${active ? "text-white" : "text-indigo-400"}`} />
              {isOpen && <span>{label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      {isOpen && (
        <div className="px-6 py-4 border-t border-white/20 bg-white/10 text-xs text-gray-500/80 font-semibold tracking-wide flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-gradient-to-tr from-indigo-400 to-cyan-300 animate-pulse"></span>
          AI Testing Studio v1.0
        </div>
      )}
    </aside>
  );
}
