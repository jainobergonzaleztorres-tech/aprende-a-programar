import React, { useState } from 'react';
import { LevelHint } from '../types/game';
import { Lightbulb, ChevronRight, HelpCircle, X, Code } from 'lucide-react';

interface HintModalProps {
  hints: [LevelHint, LevelHint, LevelHint];
  hintsRevealedCount: number;
  onRevealNextHint: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export const HintModal: React.FC<HintModalProps> = ({
  hints,
  hintsRevealedCount,
  onRevealNextHint,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in select-none">
      <div className="relative w-full max-w-lg bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-[#FACC15] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-amber-500 to-[#FACC15] text-slate-950 flex items-center justify-between border-b-4 border-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-slate-950/10 flex items-center justify-center border border-slate-950/20">
              <Lightbulb className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-900">
                Sistema de Ayuda Progresivo
              </span>
              <h3 className="text-lg font-black text-slate-950">Pistas de Razonamiento</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-950/10 text-slate-900 hover:text-slate-950 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hints Content */}
        <div className="p-5 overflow-y-auto space-y-3 bg-[#1E293B]">
          {hints.map((hint, idx) => {
            const isRevealed = idx < hintsRevealedCount;

            return (
              <div
                key={idx}
                className={`p-4 rounded-2xl transition-all ${
                  isRevealed
                    ? 'bg-slate-950 border-b-4 border-r-4 border-slate-900 border-t border-l border-[#FACC15]/40 text-slate-200 shadow-md'
                    : 'bg-slate-950/40 border border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-black uppercase tracking-wide flex items-center gap-1.5 text-[#FACC15]">
                    <Lightbulb className="w-3.5 h-3.5" />
                    Pista {idx + 1}: {hint.title}
                  </span>
                  {!isRevealed && (
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-bold">
                      Bloqueada
                    </span>
                  )}
                </div>

                {isRevealed ? (
                  <div className="space-y-2">
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{hint.text}</p>
                    {hint.codeHint && (
                      <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 font-mono text-xs text-[#FACC15]">
                        <div className="flex items-center gap-1 text-[10px] text-slate-400 mb-1 font-bold">
                          <Code className="w-3 h-3 text-[#FACC15]" />
                          <span>Código sugerido:</span>
                        </div>
                        <pre className="whitespace-pre overflow-x-auto font-bold">{hint.codeHint}</pre>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">
                    Descubre primero las pistas anteriores antes de desbloquear este nivel de ayuda.
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-3">
          <div className="text-xs text-slate-400 font-bold">
            Pistas usadas: <span className="text-[#FACC15] font-black">{hintsRevealedCount}/3</span>
          </div>

          <div className="flex items-center gap-2">
            {hintsRevealedCount < 3 && (
              <button
                onClick={onRevealNextHint}
                className="px-4 py-2.5 bg-[#FACC15] hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl border-b-3 border-amber-600 shadow-lg shadow-amber-500/20 active:translate-y-0.5 active:border-b-0 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                Desbloquear Pista {hintsRevealedCount + 1}
              </button>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-xs rounded-xl border-b-2 border-slate-900 transition-colors cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
