import React, { useState } from 'react';
import { UserProgress, CharacterConfig, SkinDef } from '../types/game';
import { SKINS_DATA, CLOTHING_COLORS, HAIR_COLORS, ACCESSORIES, BACKPACKS, HELMETS, AVATAR_BACKGROUNDS } from '../data/skins';
import { AvatarDisplay } from './AvatarDisplay';
import { User, Sparkles, Lock, CheckCircle2, Shield, Palette, ArrowLeft, Save } from 'lucide-react';
import { playClickSound, playUnlockSound } from '../utils/audio';

interface CustomizerScreenProps {
  progress: UserProgress;
  onUpdateCharacter: (newConfig: CharacterConfig, newName?: string) => void;
  onBackToHome: () => void;
}

export const CustomizerScreen: React.FC<CustomizerScreenProps> = ({
  progress,
  onUpdateCharacter,
  onBackToHome,
}) => {
  const [config, setConfig] = useState<CharacterConfig>({ ...progress.character });
  const [playerName, setPlayerName] = useState<string>(progress.playerName);
  const [activeTab, setActiveTab] = useState<'skins' | 'colors' | 'accessories' | 'backpacks' | 'helmets' | 'backgrounds'>('skins');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    playClickSound(progress.soundEnabled, progress.soundVolume);
    onUpdateCharacter(config, playerName);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleSelectSkin = (skin: SkinDef) => {
    const isUnlocked = progress.xp >= skin.requiredXp;
    if (!isUnlocked) return;
    playClickSound(progress.soundEnabled, progress.soundVolume);
    setConfig((prev) => ({ ...prev, skinId: skin.id }));
  };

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
              Personalizar Personaje & Skins
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Personaliza tu avatar y desbloquea skins legendarias ganando experiencia en tus misiones.
            </p>
          </div>
        </div>

        <button
          id="customizer-save-btn"
          onClick={handleSave}
          className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#10B981] hover:bg-emerald-600 text-slate-950 font-black text-sm border-b-4 border-emerald-800 active:translate-y-0.5 active:border-b-0 transition-all cursor-pointer shadow-lg shadow-emerald-500/20"
        >
          <Save className="w-4 h-4" />
          <span>{savedSuccess ? '¡Guardado con Éxito!' : 'Guardar Cambios'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Avatar Preview Studio */}
        <div className="lg:col-span-5 flex flex-col items-center space-y-5 bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 p-6 sm:p-8 shadow-2xl">
          {/* Avatar Card Canvas */}
          <div className="relative w-full max-w-xs aspect-square rounded-3xl bg-slate-950 border-b-4 border-r-4 border-slate-900 border-t border-l border-slate-800 shadow-2xl flex flex-col items-center justify-center p-6 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px] opacity-25" />

            <div className="relative z-10 w-44 h-44 flex items-center justify-center filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]">
              <AvatarDisplay config={config} size="xl" isCelebrating />
            </div>
          </div>

          {/* Player Name Input */}
          <div className="w-full space-y-1.5">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 block text-left">
              Nombre del Jugador:
            </label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              maxLength={25}
              className="w-full px-4 py-2.5 bg-slate-950 border-b-2 border-slate-900 border-t border-l border-r border-slate-800 rounded-xl text-white font-black text-sm focus:outline-none focus:border-[#38BDF8] transition-colors"
            />
          </div>

          {/* Player XP Summary */}
          <div className="w-full p-3.5 bg-slate-950 rounded-2xl border-b-4 border-r-4 border-slate-900 border-t border-l border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FACC15]" />
              <span className="text-slate-300 font-bold">Experiencia Actual:</span>
            </div>
            <span className="font-black text-[#FACC15] font-mono text-sm">{progress.xp} XP</span>
          </div>
        </div>

        {/* Right Customization Options Panel */}
        <div className="lg:col-span-7 space-y-6 bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 p-6 sm:p-8 shadow-2xl">
          {/* Customization Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-slate-950 rounded-2xl border border-slate-800">
            {[
              { id: 'skins', label: `Skins (${SKINS_DATA.length})` },
              { id: 'colors', label: 'Colores & Cabello' },
              { id: 'accessories', label: 'Accesorios' },
              { id: 'backpacks', label: 'Mochilas' },
              { id: 'helmets', label: 'Cascos' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#38BDF8] text-slate-950 border-b-2 border-[#0284C7] shadow'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Skins Gallery */}
          {activeTab === 'skins' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKINS_DATA.map((skin) => {
                const isUnlocked = progress.xp >= skin.requiredXp;
                const isSelected = config.skinId === skin.id;

                return (
                  <button
                    key={skin.id}
                    onClick={() => handleSelectSkin(skin)}
                    className={`p-4 rounded-2xl text-left transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 border-b-4 border-r-4 border-slate-950 border-t border-l border-[#38BDF8] shadow-lg'
                        : isUnlocked
                        ? 'bg-slate-950/80 border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                        : 'bg-slate-950/40 border border-slate-850 opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">{skin.badge}</span>
                        {isSelected ? (
                          <span className="text-[10px] font-black text-[#38BDF8] bg-cyan-950/80 px-2.5 py-0.5 rounded-full border border-cyan-800">
                            Equipada
                          </span>
                        ) : isUnlocked ? (
                          <span className="text-[10px] font-black text-[#10B981] bg-emerald-950/60 px-2.5 py-0.5 rounded-full">
                            Desbloqueada
                          </span>
                        ) : (
                          <span className="text-[10px] font-black text-slate-500 flex items-center gap-1 bg-slate-900 px-2.5 py-0.5 rounded-full">
                            <Lock className="w-3 h-3" /> {skin.requiredXp} XP
                          </span>
                        )}
                      </div>

                      <div>
                        <h4 className="text-sm font-black text-white">{skin.name}</h4>
                        <span className="text-[10px] text-[#38BDF8] font-bold block">{skin.title}</span>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{skin.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Tab 2: Colors & Hair */}
          {activeTab === 'colors' && (
            <div className="space-y-6">
              {/* Clothing Color */}
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-wider text-slate-400 block">
                  Color de Ropa:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {CLOTHING_COLORS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setConfig((p) => ({ ...p, clothingColor: c.hex }))}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                        config.clothingColor === c.hex
                          ? 'bg-slate-900 border-b-3 border-[#38BDF8] text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full shadow" style={{ backgroundColor: c.hex }} />
                      <span className="truncate">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Hair Color */}
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-wider text-slate-400 block">
                  Color de Cabello:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {HAIR_COLORS.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => setConfig((p) => ({ ...p, hairColor: h.hex }))}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                        config.hairColor === h.hex
                          ? 'bg-slate-900 border-b-3 border-[#38BDF8] text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full shadow" style={{ backgroundColor: h.hex }} />
                      <span className="truncate">{h.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Accessories */}
          {activeTab === 'accessories' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ACCESSORIES.map((acc) => {
                const isSelected = config.accessory === acc.id;
                return (
                  <button
                    key={acc.id}
                    onClick={() => setConfig((p) => ({ ...p, accessory: acc.id }))}
                    className={`p-3.5 rounded-2xl text-left flex items-center gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 border-b-4 border-r-4 border-slate-950 border-t border-l border-[#38BDF8] text-white shadow-md'
                        : 'bg-slate-950 border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="text-2xl">{acc.icon}</span>
                    <span className="text-xs font-black">{acc.name}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Tab 4: Backpacks */}
          {activeTab === 'backpacks' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BACKPACKS.map((bp) => {
                const isSelected = config.backpack === bp.id;
                return (
                  <button
                    key={bp.id}
                    onClick={() => setConfig((p) => ({ ...p, backpack: bp.id }))}
                    className={`p-3.5 rounded-2xl text-left flex items-center gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 border-b-4 border-r-4 border-slate-950 border-t border-l border-[#38BDF8] text-white shadow-md'
                        : 'bg-slate-950 border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="text-2xl">{bp.icon}</span>
                    <span className="text-xs font-black">{bp.name}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Tab 5: Helmets */}
          {activeTab === 'helmets' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HELMETS.map((h) => {
                const isSelected = config.helmet === h.id;
                return (
                  <button
                    key={h.id}
                    onClick={() => setConfig((p) => ({ ...p, helmet: h.id }))}
                    className={`p-3.5 rounded-2xl text-left flex items-center gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 border-b-4 border-r-4 border-slate-950 border-t border-l border-[#38BDF8] text-white shadow-md'
                        : 'bg-slate-950 border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="text-2xl">{h.icon}</span>
                    <span className="text-xs font-black">{h.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
