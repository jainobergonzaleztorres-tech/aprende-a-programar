import React, { useRef } from 'react';
import { Sparkles, Terminal, Copy, RotateCcw } from 'lucide-react';

interface CodeEditorProps {
  code: string;
  onChange: (newCode: string) => void;
  allowedCommands: string[];
  onReset: () => void;
  activeLineIndex?: number;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  onChange,
  allowedCommands,
  onReset,
  activeLineIndex,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lines = code.split('\n');

  const insertSnippet = (snippet: string) => {
    if (!textareaRef.current) {
      onChange(code ? `${code}\n${snippet}` : snippet);
      return;
    }

    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const textBefore = code.substring(0, start);
    const textAfter = code.substring(end);

    const insertion = snippet.endsWith(';') || snippet.endsWith('}') ? `${snippet}\n` : `${snippet};\n`;
    const newCode = `${textBefore}${insertion}${textAfter}`;
    onChange(newCode);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + insertion.length, start + insertion.length);
    }, 10);
  };

  return (
    <div className="flex flex-col h-full bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-xl overflow-hidden font-mono text-sm select-none">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#F43F5E]" />
            <div className="w-3 h-3 rounded-full bg-[#FACC15]" />
            <div className="w-3 h-3 rounded-full bg-[#10B981]" />
          </div>
          <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5 ml-2">
            <Terminal className="w-3.5 h-3.5 text-[#38BDF8]" /> editor.js
          </span>
        </div>

        <button
          onClick={onReset}
          className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          title="Restablecer código inicial"
        >
          <RotateCcw className="w-3 h-3" />
          Restablecer
        </button>
      </div>

      {/* Quick Snippet Chips */}
      <div className="px-3 py-2 bg-slate-950/60 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto text-xs scrollbar-thin">
        <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider whitespace-nowrap">
          Insertar:
        </span>
        {allowedCommands.map((cmd) => (
          <button
            key={cmd}
            onClick={() => insertSnippet(cmd)}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[#38BDF8] border-b-2 border-slate-950 border-t border-l border-slate-700 text-[11px] font-mono font-bold whitespace-nowrap transition-all active:translate-y-0.5 active:border-b-0 cursor-pointer shadow-sm"
          >
            +{cmd}
          </button>
        ))}
      </div>

      {/* Code Textarea with Line Numbers */}
      <div className="relative flex-1 flex bg-slate-950 overflow-hidden">
        {/* Line Numbers */}
        <div className="w-10 py-3 bg-slate-900/50 border-r border-slate-800 text-right pr-2 text-slate-500 select-none text-xs font-mono">
          {lines.map((_, i) => (
            <div
              key={i}
              className={`h-5 leading-5 ${activeLineIndex === i ? 'text-[#38BDF8] font-black bg-[#38BDF8]/10' : ''}`}
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* Text Area Input */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          placeholder="// Escribe tus instrucciones aquí..."
          spellCheck={false}
          className="flex-1 w-full h-full p-3 bg-transparent text-slate-100 font-mono text-xs sm:text-sm resize-none focus:outline-none leading-5 selection:bg-[#38BDF8]/30"
        />
      </div>
    </div>
  );
};
