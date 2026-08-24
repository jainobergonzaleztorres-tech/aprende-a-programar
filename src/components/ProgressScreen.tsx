import React from 'react';
import { UserProgress } from '../types/game';
import { BADGES_DATA } from '../data/badges';
import { WORLDS_DATA } from '../data/worlds';
import { calculateLevelFromXp } from '../utils/storage';
import { Trophy, Star, Sparkles, CheckCircle2, Award, Clock, ArrowLeft, Target, Cpu } from 'lucide-react';
import { AvatarDisplay } from './AvatarDisplay';

interface ProgressScreenProps {
  progress: UserProgress;
  onBackToHome: () => void;
}

export const ProgressScreen: React.FC<ProgressScreenProps> = ({
  progress,
  onBackToHome,
}) => {
  const { currentLevel, currentXp, nextLevelXp, progressPercent } = calculateLevelFromXp(progress.xp);

  const allLevels = WORLDS_DATA.flatMap((w) => w.levels);
  const totalLevelsCount = allLevels.length;
  const completedLevelsList = Object.values(progress.completedLevels) as Array<{ completed?: boolean; stars?: number }>;
  const completedLevelsCount = completedLevelsList.filter((l) => Boolean(l?.completed)).length;
  const totalStarsEarned = completedLevelsList.reduce((acc, curr) => acc + (curr?.stars || 0), 0);
  const maxPossibleStars = totalLevelsCount * 3;
  const overallProgressPercent = Math.round((completedLevelsCount / totalLevelsCount) * 100);

  // Calculate concept mastery
  const concepts = [
    { name: 'Secuencias & Movimiento', worldId: 1, icon: '🚀' },
    { name: 'Variables & Memoria', worldId: 2, icon: '📦' },
    { name: 'Decisiones If / Else', worldId: 3, icon: '🔀' },
    { name: 'Bucles & Automatización', worldId: 4, icon: '🔄' },
    { name: 'Funciones Modulares', worldId: 5, icon: '🧩' },
    { name: 'Pensamiento Algorítmico', worldId: 6, icon: '👑' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 select-none">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHome}
            className="p-3 rounded-2xl bg-[#1E293B] hover:bg-slate-800 border-b-4 border-r-4 border-slate-900 border-t border-l border-slate-700/50 text-slate-300 hover:text-white transition-all active:translate-y-0.5 active:border-b-0 cursor-pointer"
            title="Volver al inicio"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Progreso & Medallas de Programación
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Estadísticas detalladas de tu aprendizaje, nivel de dominio de conceptos y trofeos obtenidos.
            </p>
          </div>
        </div>
      </div>

      {/* Main Stats Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Stat 1: Player Level */}
        <div className="p-6 rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-xl flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FACC15]/20 border-b-2 border-slate-900 border-t border-l border-r border-[#FACC15]/40 text-[#FACC15] flex items-center justify-center font-black text-2xl">
            <Sparkles className="w-7 h-7" />
          </div>
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Rango Actual</span>
            <h3 className="text-2xl font-black text-white">Nivel {currentLevel}</h3>
            <span className="text-xs text-[#FACC15] font-black">{currentXp} / {nextLevelXp} XP</span>
          </div>
        </div>

        {/* Stat 2: Levels Completed */}
        <div className="p-6 rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-xl flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#38BDF8]/20 border-b-2 border-slate-900 border-t border-l border-r border-[#38BDF8]/40 text-[#38BDF8] flex items-center justify-center font-black text-2xl">
            <Target className="w-7 h-7" />
          </div>
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Misiones</span>
            <h3 className="text-2xl font-black text-white">
              {completedLevelsCount} / {totalLevelsCount}
            </h3>
            <span className="text-xs text-[#38BDF8] font-black">{overallProgressPercent}% completado</span>
          </div>
        </div>

        {/* Stat 3: Stars Collected */}
        <div className="p-6 rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-xl flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FACC15]/20 border-b-2 border-slate-900 border-t border-l border-r border-[#FACC15]/40 text-[#FACC15] flex items-center justify-center font-black text-2xl">
            <Star className="w-7 h-7 fill-current" />
          </div>
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Estrellas</span>
            <h3 className="text-2xl font-black text-white">
              {totalStarsEarned} / {maxPossibleStars}
            </h3>
            <span className="text-xs text-amber-300 font-black">Puntuación máxima</span>
          </div>
        </div>

        {/* Stat 4: Medals Unlocked */}
        <div className="p-6 rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-xl flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#F43F5E]/20 border-b-2 border-slate-900 border-t border-l border-r border-[#F43F5E]/40 text-[#F43F5E] flex items-center justify-center font-black text-2xl">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Medallas</span>
            <h3 className="text-2xl font-black text-white">
              {progress.unlockedBadges.length} / {BADGES_DATA.length}
            </h3>
            <span className="text-xs text-[#F43F5E] font-black">Trofeos legendarios</span>
          </div>
        </div>
      </div>

      {/* Concept Mastery Progress Bars */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#38BDF8]">
              Árbol de Habilidades
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white">Dominio de Conceptos</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {concepts.map((c) => {
            const world = WORLDS_DATA.find((w) => w.id === c.worldId);
            const levelsInWorld = world?.levels || [];
            const completedInWorld = levelsInWorld.filter((l) => progress.completedLevels[l.id]?.completed).length;
            const pct = levelsInWorld.length > 0 ? Math.round((completedInWorld / levelsInWorld.length) * 100) : 0;

            return (
              <div key={c.worldId} className="p-4 rounded-2xl bg-slate-950 border-b-4 border-r-4 border-slate-900 border-t border-l border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-black text-white flex items-center gap-2">
                    <span>{c.icon}</span> {c.name}
                  </span>
                  <span className="font-mono text-[#38BDF8] font-black">{pct}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-[#38BDF8] to-[#10B981] transition-all duration-500 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges / Achievements Showcase */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#FACC15]">
              Salón de la Fama
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white">Medallas y Logros</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BADGES_DATA.map((badge) => {
            const isUnlocked = progress.unlockedBadges.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl transition-all flex items-start gap-3.5 ${
                  isUnlocked
                    ? 'bg-slate-950 border-b-4 border-r-4 border-slate-900 border-t border-l border-[#FACC15]/40 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-950/40 border border-slate-850 opacity-50'
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                  isUnlocked ? 'bg-[#FACC15]/20 border-b-2 border-slate-900 border-t border-l border-r border-[#FACC15]/30' : 'bg-slate-800 border border-slate-700'
                }`}>
                  {badge.icon}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-black text-white">{badge.title}</h4>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{badge.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
