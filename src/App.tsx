import React, { useState, useEffect } from 'react';
import { UserProgress, CharacterConfig, Difficulty, LevelDef } from './types/game';
import { loadUserProgress, saveUserProgress, resetUserProgress } from './utils/storage';
import { WORLDS_DATA } from './data/worlds';
import { Navbar } from './components/Navbar';
import { HomeScreen } from './components/HomeScreen';
import { WorldMapScreen } from './components/WorldMapScreen';
import { GameScreen } from './components/GameScreen';
import { LearnScreen } from './components/LearnScreen';
import { CustomizerScreen } from './components/CustomizerScreen';
import { ProgressScreen } from './components/ProgressScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { playClickSound, playLevelUpSound, playUnlockSound } from './utils/audio';

export const App: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress>(loadUserProgress);
  const [currentScreen, setCurrentScreen] = useState<
    'home' | 'world_map' | 'game' | 'learn' | 'customizer' | 'progress' | 'settings'
  >('home');
  const [activeLevelId, setActiveLevelId] = useState<string>('world1_level1');

  // Save progress on state change
  useEffect(() => {
    saveUserProgress(progress);
  }, [progress]);

  const allLevels: LevelDef[] = WORLDS_DATA.flatMap((w) => w.levels);
  const activeLevel = allLevels.find((l) => l.id === activeLevelId) || allLevels[0];

  const handleNavigate = (
    screen: 'home' | 'world_map' | 'game' | 'learn' | 'customizer' | 'progress' | 'settings'
  ) => {
    playClickSound(progress.soundEnabled, progress.soundVolume);
    setCurrentScreen(screen);
  };

  const handleStartLevel = (levelId: string) => {
    setActiveLevelId(levelId);
    setCurrentScreen('game');
  };

  const handleUpdateDifficulty = (diff: Difficulty) => {
    setProgress((prev) => ({ ...prev, difficulty: diff }));
  };

  const handleUpdateCharacter = (newConfig: CharacterConfig, newName?: string) => {
    setProgress((prev) => ({
      ...prev,
      character: newConfig,
      playerName: newName || prev.playerName,
    }));
  };

  const handleUpdateSettings = (newSettings: Partial<UserProgress>) => {
    setProgress((prev) => ({ ...prev, ...newSettings }));
  };

  const handleResetProgressData = () => {
    const fresh = resetUserProgress();
    setProgress(fresh);
    setCurrentScreen('home');
  };

  const handleLevelComplete = (
    levelId: string,
    stars: number,
    xpEarned: number,
    timeSeconds: number,
    hintsUsed: number,
    solutionCode: string,
    newBadges: string[],
    newSkins: string[]
  ) => {
    setProgress((prev) => {
      const existingLevel = prev.completedLevels[levelId];
      const bestStars = Math.max(existingLevel?.stars || 0, stars);

      const updatedCompletedLevels = {
        ...prev.completedLevels,
        [levelId]: {
          completed: true,
          stars: bestStars,
          bestTimeSeconds: existingLevel?.bestTimeSeconds ? Math.min(existingLevel.bestTimeSeconds, timeSeconds) : timeSeconds,
          hintsUsed: hintsUsed,
          codeUsed: solutionCode,
          completedAt: new Date().toISOString(),
        },
      };

      const updatedBadges = Array.from(new Set([...prev.unlockedBadges, ...newBadges]));
      const updatedSkins = Array.from(new Set([...prev.unlockedSkins, ...newSkins]));
      const updatedXp = prev.xp + xpEarned;

      return {
        ...prev,
        xp: updatedXp,
        completedLevels: updatedCompletedLevels,
        unlockedBadges: updatedBadges,
        unlockedSkins: updatedSkins,
      };
    });
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col font-sans select-none selection:bg-[#38BDF8] selection:text-slate-950">
      {/* Global Navigation Header */}
      <Navbar
        progress={progress}
        activeScreen={currentScreen}
        onNavigate={handleNavigate}
        onToggleSound={() => handleUpdateSettings({ soundEnabled: !progress.soundEnabled })}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1 w-full pb-8">
        {currentScreen === 'home' && (
          <HomeScreen
            progress={progress}
            onNavigate={handleNavigate}
            onStartLevel={handleStartLevel}
            onUpdateDifficulty={handleUpdateDifficulty}
          />
        )}

        {currentScreen === 'world_map' && (
          <WorldMapScreen
            progress={progress}
            onSelectLevel={handleStartLevel}
            onBackToHome={() => handleNavigate('home')}
          />
        )}

        {currentScreen === 'game' && (
          <GameScreen
            level={activeLevel}
            progress={progress}
            onLevelComplete={handleLevelComplete}
            onNextLevel={handleStartLevel}
            onBackToMap={() => handleNavigate('world_map')}
            allLevels={allLevels}
          />
        )}

        {currentScreen === 'learn' && (
          <LearnScreen
            progress={progress}
            onNavigateToWorld={(worldId) => {
              const targetLevel = WORLDS_DATA.find((w) => w.id === worldId)?.levels[0];
              if (targetLevel) {
                handleStartLevel(targetLevel.id);
              } else {
                handleNavigate('world_map');
              }
            }}
          />
        )}

        {currentScreen === 'customizer' && (
          <CustomizerScreen
            progress={progress}
            onUpdateCharacter={handleUpdateCharacter}
            onBackToHome={() => handleNavigate('home')}
          />
        )}

        {currentScreen === 'progress' && (
          <ProgressScreen
            progress={progress}
            onBackToHome={() => handleNavigate('home')}
          />
        )}

        {currentScreen === 'settings' && (
          <SettingsScreen
            progress={progress}
            onUpdateSettings={handleUpdateSettings}
            onResetProgress={handleResetProgressData}
            onBackToHome={() => handleNavigate('home')}
          />
        )}
      </main>

      {/* Vibrant Palette Footer Bar */}
      <footer className="h-16 bg-[#1E293B] border-t-4 border-slate-900 flex items-center px-4 sm:px-6 shrink-0 gap-3 sm:gap-6 mt-auto">
        <button
          onClick={() => handleNavigate('home')}
          className={`flex items-center gap-2 font-bold px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
            currentScreen === 'home'
              ? 'text-[#38BDF8] bg-slate-800 border border-slate-700 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <span className="text-base sm:text-lg">🏠</span>
          <span>Inicio</span>
        </button>
        <button
          onClick={() => handleNavigate('world_map')}
          className={`flex items-center gap-2 font-bold px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
            currentScreen === 'world_map' || currentScreen === 'game'
              ? 'text-[#38BDF8] bg-slate-800 border border-slate-700 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <span className="text-base sm:text-lg">🗺️</span>
          <span>Mapa</span>
        </button>
        <button
          onClick={() => handleNavigate('customizer')}
          className={`flex items-center gap-2 font-bold px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
            currentScreen === 'customizer'
              ? 'text-[#38BDF8] bg-slate-800 border border-slate-700 shadow-sm'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <span className="text-base sm:text-lg">👕</span>
          <span>Personaje</span>
        </button>

        <div className="flex-grow" />

        <div className="text-[10px] text-slate-400 font-mono text-right hidden sm:block">
          <span className="text-slate-300 font-bold">CodeQuest Engine v1.0.4</span>
          <span className="block text-emerald-400 font-semibold">Autosave: Activo</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
