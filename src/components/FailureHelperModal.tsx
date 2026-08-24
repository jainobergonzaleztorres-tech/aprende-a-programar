import React from 'react';
import { AlertCircle, RotateCcw, Lightbulb, X, HelpCircle, Heart } from 'lucide-react';
import { LevelDef } from '../types/game';

interface FailureHelperModalProps {
  level: LevelDef;
  errorReason: string;
  isOpen: boolean;
  onRetry: () => void;
  onOpenHints: () => void;
  onClose: () => void;
}

export const FailureHelperModal: React.FC<FailureHelperModalProps> = ({
  level,
  errorReason,
  isOpen,
  onRetry,
  onOpenHints,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in select-none">
      <div className="relative w-full max-w-lg bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-[#F43F5E] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Banner Header */}
        <div className="p-5 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 text-white flex items-center justify-between border-b-4 border-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-rose-100">
                Depuración & Aprendizaje (Debug)
              </span>
              <h3 className="text-lg font-black text-white">¡Casi lo tienes!</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-slate-200 bg-[#1E293B]">
          {/* Friendly Encouragement */}
          <div className="p-4 rounded-2xl bg-slate-950 border-b-4 border-r-4 border-slate-900 border-t border-l border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-[#F43F5E] uppercase tracking-wider">
              <AlertCircle className="w-4 h-4" />
              <span>¿Qué sucedió durante la ejecución?</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-mono bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-rose-300 font-bold">
              {errorReason || 'El robot no pudo completar la ruta hacia la meta.'}
            </p>
          </div>

          {/* Educational Note */}
          <div className="p-4 rounded-2xl bg-blue-950/30 border-b-4 border-r-4 border-slate-950 border-t border-l border-blue-900/40 text-blue-200 text-xs sm:text-sm leading-relaxed flex items-start gap-2.5">
            <Lightbulb className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
            <div>
              <span className="font-black text-[#38BDF8] block mb-0.5">El error es parte del camino:</span>
              En la programación real, equivocarse se llama "Bug" y encontrar la solución es "Debuggear". Revisa el orden de tus giros y la cantidad de casillas.
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={onOpenHints}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border-b-2 border-slate-900 border-t border-l border-r border-[#FACC15]/40 text-xs font-black transition-all cursor-pointer"
          >
            <Lightbulb className="w-4 h-4 text-[#FACC15]" />
            Ver Pista
          </button>

          <button
            onClick={onRetry}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#F43F5E] hover:bg-rose-500 text-white font-black text-sm border-b-4 border-rose-900 shadow-lg shadow-rose-600/30 active:translate-y-0.5 active:border-b-0 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Intentar de Nuevo
          </button>
        </div>
      </div>
    </div>
  );
};
