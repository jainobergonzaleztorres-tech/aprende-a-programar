import React from 'react';
import { LevelDef, GridPos, Direction, CharacterConfig } from '../types/game';
import { AvatarDisplay } from './AvatarDisplay';
import { Sparkles, Key, Lock, CheckCircle2, Zap } from 'lucide-react';

interface GameGridProps {
  level: LevelDef;
  characterPos: GridPos;
  characterDir: Direction;
  collectedItems: string[];
  switchesActive: string[];
  characterConfig: CharacterConfig;
  isExecuting: boolean;
  hasError?: boolean;
}

export const GameGrid: React.FC<GameGridProps> = ({
  level,
  characterPos,
  characterDir,
  collectedItems,
  switchesActive,
  characterConfig,
  isExecuting,
  hasError = false,
}) => {
  const { width, height } = level.gridSize;

  const isWall = (x: number, y: number) => {
    return level.walls.some((w) => w.x === x && w.y === y);
  };

  const isGoal = (x: number, y: number) => {
    return level.goalPos.x === x && level.goalPos.y === y;
  };

  const isCharacter = (x: number, y: number) => {
    return characterPos.x === x && characterPos.y === y;
  };

  const getItemAt = (x: number, y: number) => {
    return level.items.find((i) => i.x === x && i.y === y);
  };

  // Rotation angles for character marker
  const rotationDegrees = {
    N: 'rotate-0',
    E: 'rotate-90',
    S: 'rotate-180',
    W: 'rotate-[270deg]',
  }[characterDir];

  return (
    <div className="relative w-full flex flex-col items-center justify-center p-4 sm:p-6 bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-2xl overflow-hidden select-none">
      {/* Cyber Grid Background Ambient Dots */}
      <div className="absolute inset-0 bg-vibrant-dots opacity-40 pointer-events-none" />

      {/* Grid Container */}
      <div
        className="relative z-10 grid gap-1.5 sm:gap-2.5 p-3 sm:p-5 bg-slate-950/90 rounded-2xl border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-800 shadow-inner backdrop-blur-sm"
        style={{
          gridTemplateColumns: `repeat(${width}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${height}, minmax(0, 1fr))`,
          maxWidth: '100%',
        }}
      >
        {Array.from({ length: height }).map((_, y) =>
          Array.from({ length: width }).map((_, x) => {
            const wall = isWall(x, y);
            const goal = isGoal(x, y);
            const playerHere = isCharacter(x, y);
            const item = getItemAt(x, y);
            const itemCollected = item ? collectedItems.includes(item.id) : false;
            const switchActive = item && item.type === 'switch' ? switchesActive.includes(item.id) : false;

            return (
              <div
                key={`${x}-${y}`}
                className={`relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  wall
                    ? 'bg-slate-850 border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-700 shadow-md'
                    : goal
                    ? 'bg-gradient-to-br from-indigo-950 via-slate-900 to-cyan-950 border-b-4 border-r-4 border-cyan-900 border-t border-l border-cyan-400/80 shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                    : 'bg-slate-900/90 border-b-2 border-r-2 border-slate-950 border-t border-l border-slate-800 hover:border-slate-600'
                }`}
              >
                {/* Tile Coordinates (Subtle for learning) */}
                <span className="absolute bottom-1 right-1.5 text-[8px] font-mono text-slate-600 pointer-events-none select-none font-bold">
                  {x},{y}
                </span>

                {/* Wall Texture */}
                {wall && (
                  <div className="w-full h-full rounded-xl bg-slate-800/80 flex items-center justify-center p-1">
                    <div className="w-full h-full border border-slate-700/60 rounded-lg flex flex-col items-center justify-center gap-1 opacity-70">
                      <div className="w-3/4 h-1 bg-slate-600 rounded-full" />
                      <div className="w-1/2 h-1 bg-slate-600 rounded-full" />
                    </div>
                  </div>
                )}

                {/* Goal Portal */}
                {goal && (
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#38BDF8]/25 animate-ping opacity-60" />
                    <div className="w-7 h-7 sm:w-11 sm:h-11 rounded-full bg-gradient-to-tr from-[#38BDF8] to-blue-600 flex items-center justify-center shadow-lg shadow-[#38BDF8]/50 border-2 border-white">
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white animate-spin" style={{ animationDuration: '5s' }} />
                    </div>
                  </div>
                )}

                {/* Grid Item (Gem, Key, Door, Switch) */}
                {item && !itemCollected && (
                  <div className="relative z-10 flex items-center justify-center">
                    {item.type === 'gem' && (
                      <div className="flex flex-col items-center animate-bounce duration-1000">
                        <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-[#FACC15] to-[#F43F5E] p-1 flex items-center justify-center shadow-lg shadow-[#FACC15]/40 transform rotate-45 border-2 border-amber-200">
                          <span className="text-xs sm:text-base transform -rotate-45 font-black text-slate-950">💎</span>
                        </div>
                        {item.value && (
                          <span className="text-[10px] font-black text-[#FACC15] mt-1 bg-slate-950 px-1.5 py-0.5 rounded-md border border-[#FACC15]/40 shadow-sm">
                            +{item.value}
                          </span>
                        )}
                      </div>
                    )}

                    {item.type === 'key' && (
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#FACC15] border-b-2 border-amber-600 flex items-center justify-center shadow-md shadow-amber-400/40">
                        <Key className="w-4 h-4 text-slate-950 font-black" />
                      </div>
                    )}

                    {item.type === 'door' && (
                      <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl bg-rose-950/90 border-2 border-[#F43F5E] flex flex-col items-center justify-center shadow-lg shadow-[#F43F5E]/30">
                        <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-[#F43F5E]" />
                        {item.value && (
                          <span className="text-[9px] font-black text-rose-300 font-mono">
                            {item.value}
                          </span>
                        )}
                      </div>
                    )}

                    {item.type === 'switch' && (
                      <div
                        className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl border-2 flex items-center justify-center transition-all ${
                          switchActive
                            ? 'bg-[#10B981]/30 border-[#10B981] text-[#10B981] shadow-lg shadow-[#10B981]/40'
                            : 'bg-slate-800 border-slate-600 text-slate-400'
                        }`}
                      >
                        <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                    )}
                  </div>
                )}

                {/* Player Character */}
                {playerHere && (
                  <div
                    className={`absolute z-30 transition-all duration-300 ${
                      hasError ? 'animate-wiggle' : ''
                    }`}
                  >
                    <div className="relative flex flex-col items-center">
                      {/* Compass Direction Arrow Marker */}
                      <div
                        className={`absolute -top-2.5 transition-transform duration-300 ${rotationDegrees}`}
                      >
                        <div className="w-3.5 h-3.5 border-l-4 border-r-4 border-b-6 border-l-transparent border-r-transparent border-b-[#38BDF8] drop-shadow-md" />
                      </div>

                      {/* Avatar SVG */}
                      <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center filter drop-shadow-[0_6px_10px_rgba(0,0,0,0.6)]">
                        <AvatarDisplay
                          config={characterConfig}
                          size="md"
                          direction={characterDir}
                          isMoving={isExecuting}
                          className="w-full h-full"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Grid Status Legend & Compass */}
      <div className="w-full mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-300 px-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-bold">
            <span className="w-3 h-3 rounded-full bg-[#38BDF8] inline-block shadow-sm shadow-[#38BDF8]/50" /> Portal Salida
          </span>
          {level.items.some((i) => i.type === 'gem') && (
            <span className="flex items-center gap-1.5 font-bold">
              <span className="w-3 h-3 rounded-full bg-[#FACC15] inline-block shadow-sm shadow-[#FACC15]/50" /> Cristales ({collectedItems.length}/{level.items.filter((i) => i.type === 'gem').length})
            </span>
          )}
        </div>
        <div className="font-mono text-[11px] text-slate-300 font-bold bg-slate-900 px-3 py-1 rounded-xl border border-slate-700 shadow-inner">
          Posición: ({characterPos.x}, {characterPos.y}) | Mirando: {characterDir}
        </div>
      </div>
    </div>
  );
};
