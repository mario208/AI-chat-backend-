import { Settings2, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface SystemPromptProps {
  value: string;
  onChange: (value: string) => void;
}

export function SystemPrompt({ value, onChange }: SystemPromptProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/20 bg-white/10 rounded-t-2xl shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-6 py-3 text-base text-indigo-400 hover:text-indigo-700 font-semibold transition-colors rounded-t-2xl bg-gradient-to-tr from-indigo-100/40 to-cyan-100/40 backdrop-blur-md"
        style={{backdropFilter: 'blur(8px) saturate(180%)'}}
      >
        <Settings2 className="w-5 h-5" />
        <span>System Instructions</span>
        {open ? <ChevronUp className="w-5 h-5 ml-auto" /> : <ChevronDown className="w-5 h-5 ml-auto" />}
      </button>
      {open && (
        <div className="px-6 pb-4 animate-fade-in">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder='e.g. "You are a frontend developer. Only answer frontend-related questions."'
            rows={3}
            className="w-full bg-white/40 rounded-xl px-4 py-3 text-base text-indigo-700 placeholder:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/60 resize-none shadow"
            style={{ minHeight: '48px' }}
          />
        </div>
      )}
    </div>
  );
}
