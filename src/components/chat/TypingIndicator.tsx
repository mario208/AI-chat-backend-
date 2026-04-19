export function TypingIndicator() {
  return (
    <div className="flex gap-4 animate-fade-in">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-tr from-gray-200 to-cyan-100 flex items-center justify-center shadow-md">
        <span className="text-lg">🤖</span>
      </div>
      <div className="bg-white/60 rounded-2xl rounded-tl-md px-6 py-4 flex items-center gap-2 shadow-lg border border-white/20 backdrop-blur-md" style={{backdropFilter: 'blur(8px) saturate(180%)'}}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-indigo-400 to-cyan-300 animate-pulse-dot"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
}
