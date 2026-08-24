import React from 'react';
import { MiniLesson } from '../types/game';
import { BookOpen, Sparkles, Lightbulb, Code, CheckCircle, X } from 'lucide-react';

interface MiniLessonModalProps {
  lesson: MiniLesson;
  isOpen: boolean;
  onClose: () => void;
  onStartLevel: () => void;
}

export const MiniLessonModal: React.FC<MiniLessonModalProps> = ({
  lesson,
  isOpen,
  onClose,
  onStartLevel,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in select-none">
      <div className="relative w-full max-w-xl bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-[#38BDF8] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="relative p-5 sm:p-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-[#38BDF8] text-white flex items-center justify-between border-b-4 border-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-inner">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-cyan-200">
                Mini-Lección de Programación
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">{lesson.title}</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-slate-300 text-sm bg-[#1E293B]">
          {/* Concept Banner */}
          <div className="p-4 rounded-2xl bg-slate-900 border-b-4 border-r-4 border-slate-900 border-t border-l border-slate-700/80 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-black text-white text-base mb-1">El Concepto</h4>
              <p className="text-slate-300 leading-relaxed">{lesson.explanation}</p>
            </div>
          </div>

          {/* Real-World Analogy */}
          <div className="p-4 rounded-2xl bg-amber-950/30 border-b-4 border-r-4 border-slate-950 border-t border-l border-amber-600/40 flex items-start gap-3 text-amber-200">
            <Lightbulb className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-black text-[#FACC15] text-sm mb-1">Analogía de la Vida Real</h4>
              <p className="text-amber-100/90 leading-relaxed">{lesson.analogy}</p>
            </div>
          </div>

          {/* Visual Code Snippet */}
          <div className="rounded-2xl bg-slate-950 border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-800 p-4 font-mono">
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
              <Code className="w-4 h-4 text-[#38BDF8]" />
              <span className="font-black text-slate-300 uppercase tracking-wider text-[11px]">Ejemplo en Código:</span>
            </div>
            <pre className="text-[#38BDF8] text-xs sm:text-sm overflow-x-auto whitespace-pre p-2.5 bg-slate-900/60 rounded-xl border border-slate-800 font-bold">
              {lesson.codeSnippet}
            </pre>
          </div>

          {/* Key Takeaways */}
          <div className="space-y-2">
            <h4 className="font-black text-slate-200 text-xs uppercase tracking-wider">Puntos Clave:</h4>
            <ul className="space-y-1.5">
              {lesson.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-end gap-3">
          <button
            onClick={onStartLevel}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#38BDF8] hover:bg-[#0284C7] text-slate-950 font-black text-sm border-b-4 border-[#0284C7] shadow-lg shadow-cyan-500/20 active:translate-y-0.5 active:border-b-0 transition-all cursor-pointer"
          >
            ¡Entendido, a programar! 🚀
          </button>
        </div>
      </div>
    </div>
  );
};
