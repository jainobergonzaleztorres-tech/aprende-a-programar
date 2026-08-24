import React, { useState } from 'react';
import { UserProgress, Difficulty } from '../types/game';
import { Volume2, VolumeX, Gauge, Shield, Trash2, ArrowLeft, CheckCircle2, RotateCcw, AlertTriangle } from 'lucide-react';
import { playClickSound, playSuccessSound } from '../utils/audio';

interface SettingsScreenProps {
  progress: UserProgress;
  onUpdateSettings: (newSettings: Partial<UserProgress>) => void;
  onResetProgress: () => void;
  onBackToHome: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  progress,
  onUpdateSettings,
  onResetProgress,
  onBackToHome,
}) => {
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleToggleSound = () => {
    const nextState = !progress.soundEnabled;
    onUpdateSettings({ soundEnabled: nextState });
    if (nextState) {
      playSuccessSound(true, progress.soundVolume);
    }
  };

  const handleVolumeChange = (vol: number) => {
    onUpdateSettings({ soundVolume: vol });
    playClickSound(progress.soundEnabled, vol);
  };

  const handleSpeedChange = (speed: number) => {
    onUpdateSettings({ execSpeed: speed });
    playClickSound(progress.soundEnabled, progress.soundVolume);
  };

  const handleDifficultyChange = (diff: Difficulty) => {
    onUpdateSettings({ difficulty: diff });
    playClickSound(progress.soundEnabled, progress.soundVolume);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 select-none">
      {/* Top Banner */}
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
            Configuración del Juego
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Personaliza el audio, la velocidad de las animaciones y la dificultad.
          </p>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="space-y-6 bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 p-6 sm:p-8 shadow-2xl">
        {/* 1. Audio & Sound FX */}
        <div className="space-y-4 pb-6 border-b border-slate-800">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-[#38BDF8]" />
                Efectos de Sonido
              </h3>
              <p className="text-xs text-slate-400">
                Sonidos sintetizados para botones, pasos, gemas, errores y victorias.
              </p>
            </div>

            <button
              id="settings-sound-switch"
              onClick={handleToggleSound}
              className={`w-14 h-8 rounded-full p-1 border-b-2 border-slate-900 transition-colors cursor-pointer ${
                progress.soundEnabled ? 'bg-[#38BDF8]' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-slate-950 transition-transform ${
                  progress.soundEnabled ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {progress.soundEnabled && (
            <div className="pt-2 flex items-center gap-4">
              <span className="text-xs text-slate-400 font-bold">Volumen:</span>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.1"
                value={progress.soundVolume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-full max-w-xs accent-[#38BDF8] cursor-pointer"
              />
              <span className="text-xs font-mono text-[#38BDF8] font-black">
                {Math.round(progress.soundVolume * 100)}%
              </span>
            </div>
          )}
        </div>

        {/* 2. Execution Animation Speed */}
        <div className="space-y-3 pb-6 border-b border-slate-800">
          <div className="space-y-0.5">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <Gauge className="w-5 h-5 text-[#38BDF8]" />
              Velocidad de Ejecución
            </h3>
            <p className="text-xs text-slate-400">
              Controla qué tan rápido se mueve el robot al ejecutar tus instrucciones.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md pt-1">
            {[
              { label: 'Lenta (700ms)', val: 700 },
              { label: 'Normal (450ms)', val: 450 },
              { label: 'Rápida (200ms)', val: 200 },
            ].map((sp) => (
              <button
                key={sp.val}
                onClick={() => handleSpeedChange(sp.val)}
                className={`p-3 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                  progress.execSpeed === sp.val
                    ? 'bg-[#38BDF8] text-slate-950 border-b-4 border-[#0284C7] shadow-md'
                    : 'bg-slate-950 border-b-4 border-r-4 border-slate-900 border-t border-l border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Difficulty */}
        <div className="space-y-3 pb-6 border-b border-slate-800">
          <div className="space-y-0.5">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#FACC15]" />
              Dificultad de los Desafíos
            </h3>
            <p className="text-xs text-slate-400">
              Ajusta la asistencia por defecto y las pistas automáticas.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md pt-1">
            {[
              { id: 'facil', label: 'Fácil 🌱' },
              { id: 'medio', label: 'Medio ⚡' },
              { id: 'dificil', label: 'Difícil 🔥' },
            ].map((df) => (
              <button
                key={df.id}
                onClick={() => handleDifficultyChange(df.id as Difficulty)}
                className={`p-3 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                  progress.difficulty === df.id
                    ? 'bg-[#FACC15] text-slate-950 border-b-4 border-amber-600 shadow-md'
                    : 'bg-slate-950 border-b-4 border-r-4 border-slate-900 border-t border-l border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {df.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Danger Zone: Reset Data */}
        <div className="space-y-3 pt-2">
          <div className="space-y-0.5">
            <h3 className="text-base font-black text-[#F43F5E] flex items-center gap-2">
              <Trash2 className="w-5 h-5" />
              Zona de Peligro
            </h3>
            <p className="text-xs text-slate-400">
              Borra todo el progreso acumulado en tu navegador (XP, niveles y medallas).
            </p>
          </div>

          <button
            onClick={() => setShowResetConfirm(true)}
            className="px-4 py-2.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/80 border-b-3 border-slate-950 border-t border-l border-r border-[#F43F5E]/50 text-[#F43F5E] text-xs font-black transition-all cursor-pointer active:translate-y-0.5 active:border-b-0"
          >
            Reiniciar Todo el Progreso
          </button>
        </div>
      </div>

      {/* Reset Confirmation Dialog */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in select-none">
          <div className="relative w-full max-w-md bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-[#F43F5E]/50 shadow-2xl p-6 space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#F43F5E]/20 text-[#F43F5E] flex items-center justify-center mx-auto border border-[#F43F5E]/40">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white">¿Estás seguro de reiniciar?</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Esta acción borrará tus niveles completados, tus puntos de experiencia y tus skins desbloqueadas.
            </p>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border-b-3 border-slate-900 text-slate-200 text-xs font-black transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  onResetProgress();
                  setShowResetConfirm(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#F43F5E] hover:bg-rose-600 text-white text-xs font-black border-b-3 border-rose-900 shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
              >
                Sí, Reiniciar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
