import React, { useState } from 'react';
import { UserProgress, WorldDef, LevelDef } from '../types/game';
import { WORLDS_DATA } from '../data/worlds';
import { Lock, Star, Play, CheckCircle2, ChevronRight, Sparkles, ArrowLeft } from 'lucide-react';
import { playClickSound } from '../utils/audio';

interface WorldMapScreenProps {
  progress: UserProgress;
  onSelectLevel: (levelId: string) => void;
  onBackToHome: () => void;
}

export const WorldMapScreen: React.FC<WorldMapScreenProps> = ({
  progress,
  onSelectLevel,
  onBackToHome,
}) => {
  const [selectedWorldId, setSelectedWorldId] = useState<number>(1);

  const selectedWorld = WORLDS_DATA.find((w) => w.id === selectedWorldId) || WORLDS_DATA[0];

  const handleLevelClick = (level: LevelDef, isUnlocked: boolean) => {
    if (!isUnlocked) return;
    playClickSound(progress.soundEnabled, progress.soundVolume);
    onSelectLevel(level.id);
  };

  const isLevelUnlocked = (level: LevelDef) => {
    // First level of first world is always unlocked
    if (level.worldId === 1 && level.levelNumber === 1) return true;

    // A level is unlocked if the previous level was completed
    const allLevels = WORLDS_DATA.flatMap((w) => w.levels);
    const currentIndex = allLevels.findIndex((l) => l.id === level.id);
    if (currentIndex <= 0) return true;

    const previousLevel = allLevels[currentIndex - 1];
    return !!progress.completedLevels[previousLevel.id]?.completed;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 select-none">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHome}
            className="p-2.5 rounded-2xl bg-[#1E293B] hover:bg-slate-800 border-b-4 border-slate-900 border-t border-l border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer active:translate-y-0.5 active:border-b-0"
            title="Volver al inicio"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Mundos del Código
            </h1>
            <p className="text-xs text-slate-400">
              Selecciona un mundo y supera los desafíos para convertirte en Maestro de la Programación.
            </p>
          </div>
        </div>
      </div>

      {/* World Selection Tabs (Vibrant 3D style) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {WORLDS_DATA.map((world) => {
          const isSelected = world.id === selectedWorldId;
          const completedCount = world.levels.filter((l) => progress.completedLevels[l.id]?.completed).length;
          const isWorldCompleted = completedCount === world.levels.length && world.levels.length > 0;

          return (
            <button
              key={world.id}
              onClick={() => {
                playClickSound(progress.soundEnabled, progress.soundVolume);
                setSelectedWorldId(world.id);
              }}
              className={`p-3.5 rounded-2xl border-t border-l text-left transition-all duration-150 flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'bg-[#38BDF8] border-white text-slate-950 border-b-4 border-r-4 border-[#0284C7] shadow-lg scale-[1.02]'
                  : 'bg-[#1E293B] border-slate-700/60 hover:bg-slate-800 border-b-4 border-r-4 border-slate-900 text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{world.icon}</span>
                {isWorldCompleted ? (
                  <CheckCircle2 className={`w-4 h-4 ${isSelected ? 'text-slate-950 font-black' : 'text-[#10B981]'}`} />
                ) : (
                  <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${
                    isSelected ? 'bg-slate-950 text-white' : 'bg-slate-900 text-slate-400'
                  }`}>
                    {completedCount}/{world.levels.length}
                  </span>
                )}
              </div>

              <div>
                <span className={`text-[10px] font-black uppercase tracking-wider ${isSelected ? 'text-slate-900' : 'text-slate-400'}`}>
                  {world.title}
                </span>
                <h4 className={`text-xs font-black truncate ${isSelected ? 'text-slate-950' : 'text-white'}`}>{world.name}</h4>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active World Overview Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-xl space-y-2">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 border-b-4 border-slate-950 flex items-center justify-center text-3xl shadow-inner">
            {selectedWorld.icon}
          </div>
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#38BDF8]">
              {selectedWorld.title} — {selectedWorld.subtitle}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white">{selectedWorld.name}</h2>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed pt-1">
          {selectedWorld.description}
        </p>
      </div>

      {/* Levels Grid of Selected World */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedWorld.levels.map((level, idx) => {
          const unlocked = isLevelUnlocked(level);
          const levelData = progress.completedLevels[level.id];
          const isCompleted = !!levelData?.completed;
          const stars = levelData?.stars || 0;

          return (
            <div
              key={level.id}
              onClick={() => handleLevelClick(level, unlocked)}
              className={`group relative p-6 rounded-3xl border-t border-l transition-all duration-200 flex flex-col justify-between ${
                unlocked
                  ? isCompleted
                    ? 'bg-[#1E293B] hover:bg-slate-800 border-slate-700 border-b-8 border-r-8 border-slate-900 hover:border-[#10B981] shadow-lg cursor-pointer'
                    : 'bg-[#1E293B] hover:bg-slate-800 border-slate-700 border-b-8 border-r-8 border-slate-900 hover:border-[#38BDF8] shadow-xl shadow-[#38BDF8]/5 cursor-pointer scale-100 hover:scale-[1.02]'
                  : 'bg-slate-900/60 border-slate-800 border-b-4 border-r-4 border-slate-950 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="space-y-3">
                {/* Card Top: Level badge & Stars */}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-xl bg-slate-900 font-mono text-xs font-black text-slate-200 border border-slate-700">
                    Nivel {selectedWorld.id}.{level.levelNumber}
                  </span>

                  {/* Stars / Lock */}
                  {unlocked ? (
                    isCompleted ? (
                      <div className="flex items-center gap-1">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              s <= stars ? 'text-[#FACC15] fill-[#FACC15] drop-shadow-[0_0_8px_#FACC15]' : 'text-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                    ) : (
                      <span className="text-[10px] font-black text-[#38BDF8] bg-[#38BDF8]/15 px-2.5 py-1 rounded-full border border-[#38BDF8]/30">
                        Nuevo Desafío
                      </span>
                    )
                  ) : (
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Bloqueado</span>
                    </div>
                  )}
                </div>

                {/* Level Title & Concept */}
                <div>
                  <h3 className="text-lg font-black text-white group-hover:text-[#38BDF8] transition-colors">
                    {level.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">{level.description}</p>
                </div>
              </div>

              {/* Bottom Tag & Play Button */}
              <div className="mt-5 pt-3.5 border-t border-slate-700/60 flex items-center justify-between">
                <span className="text-[11px] text-[#FACC15] font-black bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-700">
                  {level.concept}
                </span>

                {unlocked ? (
                  <button
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all active:translate-y-0.5 cursor-pointer ${
                      isCompleted
                        ? 'bg-slate-700 hover:bg-slate-600 text-slate-100 shadow-[0_3px_0_0_#1E293B]'
                        : 'bg-[#10B981] hover:bg-[#059669] text-white shadow-[0_4px_0_0_#065F46]'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>{isCompleted ? 'Repetir' : 'Jugar'}</span>
                  </button>
                ) : (
                  <span className="text-[11px] text-slate-500 font-medium">Supera el nivel previo</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
