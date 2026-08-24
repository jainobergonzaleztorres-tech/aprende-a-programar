import React from 'react';
import { UserProgress } from '../types/game';
import { AvatarDisplay } from './AvatarDisplay';
import { calculateLevelFromXp } from '../utils/storage';
import { Volume2, VolumeX, Sparkles, Trophy, BookOpen, User, Settings, Map, Code2 } from 'lucide-react';
import { playClickSound } from '../utils/audio';

interface NavbarProps {
  progress: UserProgress;
  activeScreen: 'home' | 'world_map' | 'game' | 'learn' | 'customizer' | 'progress' | 'settings';
  onNavigate: (screen: 'home' | 'world_map' | 'game' | 'learn' | 'customizer' | 'progress' | 'settings') => void;
  onToggleSound: () => void;
  hearts?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  progress,
  activeScreen,
  onNavigate,
  onToggleSound,
  hearts = 3,
}) => {
  const { currentLevel, currentXp, nextLevelXp, progressPercent } = calculateLevelFromXp(progress.xp);

  const handleNavClick = (screen: any) => {
    playClickSound(progress.soundEnabled, progress.soundVolume);
    onNavigate(screen);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#1E293B] border-b-4 border-[#38BDF8] text-slate-100 select-none shadow-lg shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand / Logo (Vibrant Palette style) */}
        <button
          id="nav-logo-btn"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group hover:opacity-95 transition-transform active:scale-95 cursor-pointer"
        >
          <div className="bg-[#F43F5E] p-2 rounded-xl shadow-[0_4px_0_0_#9F1239] text-white flex items-center justify-center">
            <Code2 className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase italic">
              Code<span className="text-[#38BDF8]">Quest</span>
            </h1>
            <span className="hidden sm:block text-[10px] text-slate-400 font-bold uppercase tracking-wider -mt-1">
              Aventura Educativa
            </span>
          </div>
        </button>

        {/* Navigation Tabs (Desktop & Tablet) */}
        <nav className="hidden md:flex items-center gap-1.5 bg-slate-900/70 p-1.5 rounded-2xl border border-slate-700/60">
          <button
            id="nav-play-btn"
            onClick={() => handleNavClick('world_map')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeScreen === 'world_map' || activeScreen === 'game'
                ? 'bg-[#38BDF8] text-slate-950 shadow-[0_2px_0_0_#0284C7]'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            Mundos
          </button>
          <button
            id="nav-learn-btn"
            onClick={() => handleNavClick('learn')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeScreen === 'learn'
                ? 'bg-[#10B981] text-white shadow-[0_2px_0_0_#065F46]'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Aprender
          </button>
          <button
            id="nav-customizer-btn"
            onClick={() => handleNavClick('customizer')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeScreen === 'customizer'
                ? 'bg-gradient-to-r from-[#818CF8] to-[#6366F1] text-white shadow-[0_2px_0_0_#312E81]'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Personaje
          </button>
          <button
            id="nav-progress-btn"
            onClick={() => handleNavClick('progress')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeScreen === 'progress'
                ? 'bg-[#FACC15] text-slate-950 shadow-[0_2px_0_0_#CA8A04]'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            Progreso
          </button>
        </nav>

        {/* Right Info Section: Progress, Hearts, XP, Sound, Settings & Avatar */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Global Progress Bar (Vibrant Palette style) */}
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-[10px] uppercase font-bold text-slate-400">Progreso Global</span>
            <div className="flex items-center gap-2">
              <div className="w-28 xl:w-36 h-2.5 bg-slate-700 rounded-full overflow-hidden border border-slate-600">
                <div
                  className="h-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8] transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-bold text-slate-200">Nv. {currentLevel}</span>
            </div>
          </div>

          {/* Hearts & XP Capsule Pill */}
          <div className="flex items-center gap-2.5 bg-slate-800/80 px-3 sm:px-4 py-1.5 rounded-full border border-slate-700 shadow-inner">
            <div className="flex items-center gap-1 text-[#F43F5E] text-sm sm:text-base">
              {Array.from({ length: 3 }).map((_, i) => (
                <span
                  key={i}
                  className={`transition-transform duration-300 ${
                    i < hearts ? 'scale-100 opacity-100' : 'scale-75 opacity-30 text-slate-600'
                  }`}
                >
                  ❤️
                </span>
              ))}
            </div>
            <div className="w-[1px] h-4 bg-slate-700" />
            <button
              onClick={() => handleNavClick('progress')}
              className="text-[#FACC15] font-black text-xs sm:text-sm hover:underline cursor-pointer flex items-center gap-1"
              title={`XP: ${currentXp} / ${nextLevelXp}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{progress.xp.toLocaleString()} XP</span>
            </button>
          </div>

          {/* Sound Toggle */}
          <button
            id="nav-sound-toggle-btn"
            onClick={onToggleSound}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              progress.soundEnabled
                ? 'bg-slate-800 border-slate-600 text-[#38BDF8] hover:bg-slate-700 shadow-sm'
                : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
            title={progress.soundEnabled ? 'Sonidos activados' : 'Sonidos silenciados'}
          >
            {progress.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Settings Button */}
          <button
            id="nav-settings-btn"
            onClick={() => handleNavClick('settings')}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              activeScreen === 'settings'
                ? 'bg-[#38BDF8] border-[#38BDF8] text-slate-950 shadow-md font-bold'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
            title="Configuración"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Character Avatar Pill with Vibrant Glowing border */}
          <button
            id="nav-avatar-btn"
            onClick={() => handleNavClick('customizer')}
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#38BDF8] to-[#818CF8] border-2 border-white flex items-center justify-center text-lg shadow-lg hover:scale-105 transition-transform cursor-pointer shrink-0"
            title="Personalizar personaje"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center">
              <AvatarDisplay config={progress.character} size="sm" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
