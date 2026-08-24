import React, { useState } from 'react';
import { UserProgress, Difficulty } from '../types/game';
import { WORLDS_DATA } from '../data/worlds';
import { AvatarDisplay } from './AvatarDisplay';
import { Play, BookOpen, User, Trophy, Settings, Sparkles, Flame, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';
import { playClickSound } from '../utils/audio';

interface HomeScreenProps {
  progress: UserProgress;
  onNavigate: (screen: 'home' | 'world_map' | 'game' | 'learn' | 'customizer' | 'progress' | 'settings') => void;
  onStartLevel: (levelId: string) => void;
  onUpdateDifficulty: (difficulty: Difficulty) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  progress,
  onNavigate,
  onStartLevel,
  onUpdateDifficulty,
}) => {
  const [showDifficultyModal, setShowDifficultyModal] = useState(false);

  // Find next pending level to continue
  const allLevels = WORLDS_DATA.flatMap((w) => w.levels);
  const nextPendingLevel = allLevels.find((l) => !progress.completedLevels[l.id]?.completed) || allLevels[0];
  const nextWorld = WORLDS_DATA.find((w) => w.id === nextPendingLevel.worldId);

  const handleAction = (screen: any) => {
    playClickSound(progress.soundEnabled, progress.soundVolume);
    onNavigate(screen);
  };

  const handleContinue = () => {
    playClickSound(progress.soundEnabled, progress.soundVolume);
    onStartLevel(nextPendingLevel.id);
  };

  const selectDiff = (diff: Difficulty) => {
    playClickSound(progress.soundEnabled, progress.soundVolume);
    onUpdateDifficulty(diff);
    setShowDifficultyModal(false);
  };

  const difficultyNames = {
    facil: 'Fácil (Bloques & Asistencia)',
    medio: 'Medio (Variables & Lógica)',
    dificil: 'Difícil (Bucles & Código Puro)',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 select-none">
      {/* Hero Section (Vibrant Palette style with chunky 3D card) */}
      <div className="relative overflow-hidden rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 p-6 sm:p-10 shadow-2xl">
        {/* Dot Matrix Ambient Overlay */}
        <div className="absolute inset-0 bg-vibrant-dots opacity-15 pointer-events-none" />
        
        {/* Glow Orb */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#38BDF8]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Text */}
          <div className="lg:col-span-8 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#38BDF8] text-xs font-bold shadow-[0_0_12px_#38BDF8]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Aventura Educativa Interactiva</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Aprende a programar{' '}
              <span className="text-[#38BDF8] drop-shadow-[0_0_15px_#38BDF8]">
                jugando
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Controla tu personaje mediante algoritmos, domina secuencias, variables, decisiones,
              bucles y funciones en mundos interactivos diseñados para futuros programadores.
            </p>

            {/* Quick Difficulty Pill */}
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => setShowDifficultyModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-900/90 hover:bg-slate-900 border-2 border-slate-700 text-xs font-bold text-slate-200 shadow-md transition-all cursor-pointer hover:border-[#38BDF8]"
              >
                <Shield className="w-4 h-4 text-[#38BDF8]" />
                <span>Dificultad: <strong className="text-[#FACC15] font-black uppercase">{progress.difficulty}</strong></span>
                <span className="text-[10px] text-slate-400 font-normal">(Cambiar)</span>
              </button>
            </div>
          </div>

          {/* Right Hero Avatar Banner */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <div className="relative p-6 rounded-3xl bg-slate-900/90 border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-700/60 shadow-xl flex flex-col items-center">
              <div className="absolute -top-3 px-3.5 py-0.5 rounded-full bg-[#F43F5E] text-white shadow-[0_2px_0_0_#9F1239] text-[11px] font-black uppercase tracking-wider">
                {progress.playerName}
              </div>

              <div className="w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center my-2 drop-shadow-[0_0_15px_#38BDF8]">
                <AvatarDisplay config={progress.character} size="xl" isCelebrating />
              </div>

              <button
                onClick={() => handleAction('customizer')}
                className="mt-2 text-xs font-black text-[#38BDF8] hover:underline flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                Personalizar aspecto
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Adventure Quick Action Card (Chunky Vibrant style) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-left">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#38BDF8] to-blue-600 border-b-4 border-[#0284C7] flex items-center justify-center text-3xl shadow-lg shrink-0">
            {nextWorld?.icon || '🚀'}
          </div>
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#38BDF8]">
              Continuar Aventura
            </span>
            <h3 className="text-lg sm:text-xl font-black text-white">
              Próxima Misión: {nextWorld?.name} — {nextPendingLevel.title}
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Concepto: <span className="text-[#FACC15] font-bold">{nextPendingLevel.concept}</span>
            </p>
          </div>
        </div>

        <button
          id="hero-continue-btn"
          onClick={handleContinue}
          className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-sm tracking-wider shadow-[0_6px_0_0_#065F46] active:translate-y-1 active:shadow-[0_2px_0_0_#065F46] transition-all flex items-center justify-center gap-2 cursor-pointer uppercase"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>¡JUGAR AHORA!</span>
        </button>
      </div>

      {/* Main Navigation Cards (5 Chunky Bento Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Jugar / Mundos */}
        <button
          id="home-card-play"
          onClick={() => handleAction('world_map')}
          className="group relative p-6 rounded-3xl bg-[#1E293B] hover:bg-slate-800 border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 hover:border-[#38BDF8] shadow-xl transition-all duration-200 text-left flex flex-col justify-between overflow-hidden cursor-pointer"
        >
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#38BDF8] text-slate-950 shadow-[0_4px_0_0_#0284C7] flex items-center justify-center font-black group-hover:scale-110 transition-transform">
              <Play className="w-6 h-6 fill-current" />
            </div>
            <h3 className="text-xl font-black text-white group-hover:text-[#38BDF8] transition-colors">
              Mundo del Juego
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Explora los 6 mundos temáticos: Fundamentos, Variables, Decisiones, Bucles, Funciones y el Desafío Final.
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs font-black text-[#38BDF8]">
            <span>Ver mapa de niveles</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        {/* Card 2: Aprender */}
        <button
          id="home-card-learn"
          onClick={() => handleAction('learn')}
          className="group relative p-6 rounded-3xl bg-[#1E293B] hover:bg-slate-800 border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 hover:border-[#10B981] shadow-xl transition-all duration-200 text-left flex flex-col justify-between overflow-hidden cursor-pointer"
        >
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#10B981] text-white shadow-[0_4px_0_0_#065F46] flex items-center justify-center font-black group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-white group-hover:text-[#10B981] transition-colors">
              Academia del Código
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Guías interactivas, ejemplos visuales y mini-lecciones de teoría explicadas con analogías sencillas.
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs font-black text-[#10B981]">
            <span>Aprender conceptos</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        {/* Card 3: Personalizar */}
        <button
          id="home-card-customizer"
          onClick={() => handleAction('customizer')}
          className="group relative p-6 rounded-3xl bg-[#1E293B] hover:bg-slate-800 border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 hover:border-[#818CF8] shadow-xl transition-all duration-200 text-left flex flex-col justify-between overflow-hidden cursor-pointer"
        >
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#818CF8] to-[#6366F1] text-white shadow-[0_4px_0_0_#312E81] flex items-center justify-center font-black group-hover:scale-110 transition-transform">
              <User className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-white group-hover:text-[#818CF8] transition-colors">
              Personalizar Personaje
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Desbloquea skins (Hacker, Robot, Ninja, Científico), accesorios, cascos y mochilas con tus puntos de XP.
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs font-black text-[#818CF8]">
            <span>Cambiar aspecto</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        {/* Card 4: Progreso */}
        <button
          id="home-card-progress"
          onClick={() => handleAction('progress')}
          className="group relative p-6 rounded-3xl bg-[#1E293B] hover:bg-slate-800 border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 hover:border-[#FACC15] shadow-xl transition-all duration-200 text-left flex flex-col justify-between overflow-hidden cursor-pointer"
        >
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FACC15] text-slate-950 shadow-[0_4px_0_0_#CA8A04] flex items-center justify-center font-black group-hover:scale-110 transition-transform">
              <Trophy className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-white group-hover:text-[#FACC15] transition-colors">
              Progreso & Medallas
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Consulta tus niveles completados, trofeos desbloqueados, historial de estrellas y estadísticas de dominio.
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs font-black text-[#FACC15]">
            <span>Ver mis logros</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        {/* Card 5: Configuración */}
        <button
          id="home-card-settings"
          onClick={() => handleAction('settings')}
          className="group relative p-6 rounded-3xl bg-[#1E293B] hover:bg-slate-800 border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 hover:border-[#F43F5E] shadow-xl transition-all duration-200 text-left flex flex-col justify-between overflow-hidden cursor-pointer"
        >
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#F43F5E] text-white shadow-[0_4px_0_0_#9F1239] flex items-center justify-center font-black group-hover:scale-110 transition-transform">
              <Settings className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-white group-hover:text-[#F43F5E] transition-colors">
              Configuración
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Ajusta los efectos de sonido, la velocidad de animación del robot y gestiona tus datos de guardado local.
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs font-black text-[#F43F5E]">
            <span>Ajustar preferencias</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>
      </div>

      {/* Difficulty Selection Modal */}
      {showDifficultyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in select-none">
          <div className="relative w-full max-w-2xl bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-1">
              <h3 className="text-2xl font-black text-white">Selecciona la Dificultad</h3>
              <p className="text-xs text-slate-300">
                Elige el nivel de desafío según tu experiencia previa con la programación.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Fácil */}
              <button
                onClick={() => selectDiff('facil')}
                className={`p-5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between cursor-pointer ${
                  progress.difficulty === 'facil'
                    ? 'bg-slate-900 border-[#38BDF8] shadow-lg shadow-[#38BDF8]/20'
                    : 'bg-slate-900/60 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="space-y-2">
                  <div className="text-2xl">🌱</div>
                  <h4 className="font-black text-white text-base">Fácil</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Instrucciones básicas, problemas guiados y ayudas frecuentes con bloques visuales.
                  </p>
                </div>
                {progress.difficulty === 'facil' && (
                  <span className="mt-4 text-[11px] font-black text-[#38BDF8] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Seleccionada
                  </span>
                )}
              </button>

              {/* Medio */}
              <button
                onClick={() => selectDiff('medio')}
                className={`p-5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between cursor-pointer ${
                  progress.difficulty === 'medio'
                    ? 'bg-slate-900 border-[#FACC15] shadow-lg shadow-[#FACC15]/20'
                    : 'bg-slate-900/60 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="space-y-2">
                  <div className="text-2xl">⚡</div>
                  <h4 className="font-black text-white text-base">Medio</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Variables y condicionales. Problemas que requieren pensar múltiples pasos lógicos.
                  </p>
                </div>
                {progress.difficulty === 'medio' && (
                  <span className="mt-4 text-[11px] font-black text-[#FACC15] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Seleccionada
                  </span>
                )}
              </button>

              {/* Difícil */}
              <button
                onClick={() => selectDiff('dificil')}
                className={`p-5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between cursor-pointer ${
                  progress.difficulty === 'dificil'
                    ? 'bg-slate-900 border-[#F43F5E] shadow-lg shadow-[#F43F5E]/20'
                    : 'bg-slate-900/60 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="space-y-2">
                  <div className="text-2xl">🔥</div>
                  <h4 className="font-black text-white text-base">Difícil</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Bucles, funciones complejas, menos pistas y código escrito directamente.
                  </p>
                </div>
                {progress.difficulty === 'dificil' && (
                  <span className="mt-4 text-[11px] font-black text-[#F43F5E] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Seleccionada
                  </span>
                )}
              </button>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setShowDifficultyModal(false)}
                className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
