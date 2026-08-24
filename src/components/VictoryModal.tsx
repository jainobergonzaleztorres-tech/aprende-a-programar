import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Star, Sparkles, ArrowRight, RotateCcw, Award, CheckCircle, Code } from 'lucide-react';
import { LevelDef } from '../types/game';

interface VictoryModalProps {
  level: LevelDef;
  xpEarned: number;
  hintsUsed: number;
  timeSeconds: number;
  unlockedBadgeTitles: string[];
  unlockedSkinNames: string[];
  isOpen: boolean;
  onNextLevel: () => void;
  onReplayLevel: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  level,
  xpEarned,
  hintsUsed,
  timeSeconds,
  unlockedBadgeTitles,
  unlockedSkinNames,
  isOpen,
  onNextLevel,
  onReplayLevel,
}) => {
  useEffect(() => {
    if (isOpen) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#3B82F6', '#06B6D4', '#F59E0B', '#10B981', '#EC4899'],
        });
      } catch {}
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const stars = hintsUsed === 0 ? 3 : hintsUsed === 1 ? 2 : 1;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in select-none">
      <div className="relative w-full max-w-lg bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-[#10B981] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Banner Header */}
        <div className="p-6 bg-gradient-to-r from-[#10B981] via-teal-600 to-[#38BDF8] text-slate-950 text-center relative overflow-hidden border-b-4 border-slate-900">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/20 rounded-full blur-xl pointer-events-none" />

          {/* Stars */}
          <div className="flex justify-center gap-2 mb-2">
            {[1, 2, 3].map((starIdx) => (
              <div
                key={starIdx}
                className={`transform transition-transform duration-500 ${
                  starIdx <= stars ? 'scale-110 text-[#FACC15] drop-shadow-md' : 'scale-90 text-emerald-950/40'
                }`}
              >
                <Star className="w-8 h-8 fill-current" />
              </div>
            ))}
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">¡Misión Cumplida!</h2>
          <p className="text-emerald-950 text-xs sm:text-sm font-bold mt-1">
            Tu código se ejecutó sin errores y superó el desafío.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-slate-200 bg-[#1E293B]">
          {/* XP Breakdown Card */}
          <div className="p-4 rounded-2xl bg-slate-950 border-b-4 border-r-4 border-slate-900 border-t border-l border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#FACC15]/20 text-[#FACC15] flex items-center justify-center font-black text-lg border border-[#FACC15]/30">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">
                  Experiencia Obtenida
                </span>
                <div className="text-xl font-black text-[#FACC15]">+{xpEarned} XP</div>
              </div>
            </div>

            <div className="text-right text-xs text-slate-400 space-y-0.5 font-bold">
              <div>Base: <span className="text-slate-200">+100 XP</span></div>
              {hintsUsed === 0 && <div className="text-[#10B981]">Sin pistas: +50 XP</div>}
              {timeSeconds < 30 && <div className="text-[#38BDF8]">Rapidez: +25 XP</div>}
            </div>
          </div>

          {/* Why it worked (Solution Explanation) */}
          <div className="p-4 rounded-2xl bg-slate-900 border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-700/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black text-[#10B981] uppercase tracking-wider">
              <CheckCircle className="w-4 h-4" />
              <span>¿Por qué funcionó tu lógica?</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {level.solutionExplanation}
            </p>
          </div>

          {/* Unlocked Badges / Skins Notifications */}
          {unlockedBadgeTitles.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-amber-950/40 border-b-4 border-r-4 border-slate-950 border-t border-l border-amber-600/50 flex items-center gap-3 text-amber-300">
              <Award className="w-5 h-5 text-[#FACC15] shrink-0" />
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#FACC15]">¡Nueva Medalla Desbloqueada!</span>
                <p className="text-xs font-black text-white">{unlockedBadgeTitles.join(', ')}</p>
              </div>
            </div>
          )}

          {unlockedSkinNames.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-purple-950/40 border-b-4 border-r-4 border-slate-950 border-t border-l border-purple-600/50 flex items-center gap-3 text-purple-300">
              <Sparkles className="w-5 h-5 text-purple-400 shrink-0" />
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-400">¡Nueva Skin Desbloqueada!</span>
                <p className="text-xs font-black text-white">{unlockedSkinNames.join(', ')}</p>
              </div>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={onReplayLevel}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-black border-b-2 border-slate-900 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Repetir Nivel
          </button>

          <button
            onClick={onNextLevel}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#10B981] hover:bg-emerald-500 text-slate-950 font-black text-sm border-b-4 border-emerald-800 shadow-lg shadow-emerald-600/30 active:translate-y-0.5 active:border-b-0 transition-all cursor-pointer"
          >
            <span>Siguiente Misión</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
