import React, { useState, useEffect, useRef } from 'react';
import { LevelDef, UserProgress, ExecutionStep, GameExecutionState, BlockItem } from '../types/game';
import { GameGrid } from './GameGrid';
import { CodeEditor } from './CodeEditor';
import { BlockEditor, blocksToCode } from './BlockEditor';
import { MiniLessonModal } from './MiniLessonModal';
import { HintModal } from './HintModal';
import { VictoryModal } from './VictoryModal';
import { FailureHelperModal } from './FailureHelperModal';
import { simulateCodeExecution } from '../utils/codeInterpreter';
import { playClickSound, playStepSound, playGemSound, playSuccessSound, playErrorSound, playLevelUpSound, playUnlockSound } from '../utils/audio';
import { BADGES_DATA } from '../data/badges';
import { SKINS_DATA } from '../data/skins';
import {
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  Lightbulb,
  BookOpen,
  Eye,
  ArrowLeft,
  Terminal,
  Layers,
  Sparkles,
  Heart,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface GameScreenProps {
  level: LevelDef;
  progress: UserProgress;
  onLevelComplete: (
    levelId: string,
    stars: number,
    xpEarned: number,
    timeSeconds: number,
    hintsUsed: number,
    code: string,
    newBadges: string[],
    newSkins: string[]
  ) => void;
  onNextLevel: (nextLevelId: string) => void;
  onBackToMap: () => void;
  allLevels: LevelDef[];
}

export const GameScreen: React.FC<GameScreenProps> = ({
  level,
  progress,
  onLevelComplete,
  onNextLevel,
  onBackToMap,
  allLevels,
}) => {
  // Mode: Blocks or Text Code
  const [editorMode, setEditorMode] = useState<'blocks' | 'code'>(level.defaultMode || 'code');
  const [code, setCode] = useState<string>(level.starterCode);
  const [blocks, setBlocks] = useState<BlockItem[]>(level.starterBlocks || []);

  // Execution State
  const [isExecuting, setIsExecuting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [executionSteps, setExecutionSteps] = useState<ExecutionStep[]>([]);
  const [currentPos, setCurrentPos] = useState(level.startPos);
  const [currentDir, setCurrentDir] = useState(level.startDir);
  const [collectedItems, setCollectedItems] = useState<string[]>([]);
  const [switchesActive, setSwitchesActive] = useState<string[]>([]);
  const [liveVariables, setLiveVariables] = useState<Record<string, any>>(level.initialVariables || {});
  const [hasError, setHasError] = useState(false);
  const [executionLogs, setExecutionLogs] = useState<string[]>([]);

  // Modals & Helpers
  const [showMiniLesson, setShowMiniLesson] = useState(true);
  const [showHints, setShowHints] = useState(false);
  const [hintsRevealedCount, setHintsRevealedCount] = useState(0);
  const [showVictory, setShowVictory] = useState(false);
  const [showFailure, setShowFailure] = useState(false);
  const [failureReason, setFailureReason] = useState('');
  const [showSolutionExample, setShowSolutionExample] = useState(false);

  // Gamification & Session
  const [hearts, setHearts] = useState(3);
  const [startTime] = useState<number>(Date.now());
  const [victoryStats, setVictoryStats] = useState<{
    xpEarned: number;
    timeSeconds: number;
    unlockedBadges: string[];
    unlockedSkins: string[];
  }>({
    xpEarned: 100,
    timeSeconds: 0,
    unlockedBadges: [],
    unlockedSkins: [],
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync initial level state
  useEffect(() => {
    resetLevelState();
    setShowMiniLesson(true);
    setHintsRevealedCount(0);
    setHearts(3);
  }, [level.id]);

  const resetLevelState = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsExecuting(false);
    setIsPaused(false);
    setCurrentStepIndex(0);
    setExecutionSteps([]);
    setCurrentPos(level.startPos);
    setCurrentDir(level.startDir);
    setCollectedItems([]);
    setSwitchesActive([]);
    setLiveVariables(level.initialVariables || {});
    setHasError(false);
    setExecutionLogs([]);
  };

  const handleBlocksChange = (newBlocks: BlockItem[]) => {
    setBlocks(newBlocks);
    const convertedCode = blocksToCode(newBlocks);
    if (convertedCode) {
      setCode(convertedCode);
    }
  };

  // Run or Step Code Execution
  const handleExecute = () => {
    playClickSound(progress.soundEnabled, progress.soundVolume);
    resetLevelState();

    const currentActiveCode = editorMode === 'blocks' ? blocksToCode(blocks) || code : code;

    // Run simulation in sandbox
    const { steps, finalState, success, errorReason } = simulateCodeExecution(level, currentActiveCode);

    setExecutionSteps(steps);
    setIsExecuting(true);
    setIsPaused(false);

    let stepIdx = 0;
    const speed = progress.execSpeed || 450;

    timerRef.current = setInterval(() => {
      if (stepIdx >= steps.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setIsExecuting(false);

        // Check outcome
        if (success) {
          handleVictory();
        } else {
          handleFailure(errorReason || 'El programa no alcanzó la meta requerida.');
        }
        return;
      }

      const currentStep = steps[stepIdx];
      applyStepToUI(currentStep);
      stepIdx++;
      setCurrentStepIndex(stepIdx);
    }, speed);
  };

  const handleStepNext = () => {
    playClickSound(progress.soundEnabled, progress.soundVolume);

    if (executionSteps.length === 0) {
      const currentActiveCode = editorMode === 'blocks' ? blocksToCode(blocks) || code : code;
      const { steps } = simulateCodeExecution(level, currentActiveCode);
      setExecutionSteps(steps);
    }

    if (currentStepIndex < executionSteps.length) {
      const step = executionSteps[currentStepIndex];
      applyStepToUI(step);
      setCurrentStepIndex((prev) => prev + 1);

      if (currentStepIndex + 1 >= executionSteps.length) {
        const lastStep = executionSteps[executionSteps.length - 1];
        if (lastStep.isGoal) {
          handleVictory();
        } else if (lastStep.isError) {
          handleFailure(lastStep.errorMessage || 'Error en el código');
        }
      }
    }
  };

  const applyStepToUI = (step: ExecutionStep) => {
    setCurrentPos(step.pos);
    setCurrentDir(step.dir);
    setLiveVariables({ ...step.variables });
    setExecutionLogs((prev) => [...prev.slice(-5), step.description]);

    if (step.action.includes('AVANZAR')) {
      playStepSound(progress.soundEnabled, progress.soundVolume);
    } else if (step.collectedItemId) {
      setCollectedItems((prev) => Array.from(new Set([...prev, step.collectedItemId!])));
      playGemSound(progress.soundEnabled, progress.soundVolume);
    } else if (step.activatedSwitchId) {
      setSwitchesActive((prev) => Array.from(new Set([...prev, step.activatedSwitchId!])));
      playGemSound(progress.soundEnabled, progress.soundVolume);
    } else if (step.isError) {
      setHasError(true);
      playErrorSound(progress.soundEnabled, progress.soundVolume);
    }
  };

  const handleVictory = () => {
    playSuccessSound(progress.soundEnabled, progress.soundVolume);
    const elapsedSeconds = Math.round((Date.now() - startTime) / 1000);

    // Calculate XP
    let xpEarned = 100;
    if (hintsRevealedCount === 0) xpEarned += 50;
    if (elapsedSeconds < 25) xpEarned += 25;

    const stars = hintsRevealedCount === 0 ? 3 : hintsRevealedCount === 1 ? 2 : 1;

    // Check newly unlocked badges
    const newBadges: string[] = [];
    if (!progress.unlockedBadges.includes('first_code')) newBadges.push('first_code');
    if (hintsRevealedCount === 0 && !progress.unlockedBadges.includes('no_hints')) newBadges.push('no_hints');
    if (elapsedSeconds < 20 && !progress.unlockedBadges.includes('speed_demon')) newBadges.push('speed_demon');
    if (level.worldId === 2 && !progress.unlockedBadges.includes('master_variables')) newBadges.push('master_variables');
    if (level.worldId === 3 && !progress.unlockedBadges.includes('decisions_master')) newBadges.push('decisions_master');
    if (level.worldId === 4 && !progress.unlockedBadges.includes('loop_king')) newBadges.push('loop_king');
    if (level.worldId === 5 && !progress.unlockedBadges.includes('function_architect')) newBadges.push('function_architect');
    if (level.worldId === 6 && level.levelNumber === 2 && !progress.unlockedBadges.includes('grand_master')) newBadges.push('grand_master');

    // Check newly unlocked skins
    const totalXpAfter = progress.xp + xpEarned;
    const newSkins: string[] = [];
    SKINS_DATA.forEach((s) => {
      if (totalXpAfter >= s.requiredXp && !progress.unlockedSkins.includes(s.id)) {
        newSkins.push(s.id);
      }
    });

    const badgeTitles = newBadges.map((id) => BADGES_DATA.find((b) => b.id === id)?.title || id);
    const skinNames = newSkins.map((id) => SKINS_DATA.find((s) => s.id === id)?.name || id);

    setVictoryStats({
      xpEarned,
      timeSeconds: elapsedSeconds,
      unlockedBadges: badgeTitles,
      unlockedSkins: skinNames,
    });

    setShowVictory(true);

    onLevelComplete(
      level.id,
      stars,
      xpEarned,
      elapsedSeconds,
      hintsRevealedCount,
      code,
      newBadges,
      newSkins
    );
  };

  const handleFailure = (reason: string) => {
    setHasError(true);
    playErrorSound(progress.soundEnabled, progress.soundVolume);
    setFailureReason(reason);

    // Decrement hearts gracefully
    setHearts((prev) => {
      const next = Math.max(0, prev - 1);
      if (next === 0) {
        // Refill after dialog so learning is never blocked
        setTimeout(() => setHearts(3), 1500);
      }
      return next;
    });

    setShowFailure(true);
  };

  const handleNextLevelAction = () => {
    setShowVictory(false);
    const currentIndex = allLevels.findIndex((l) => l.id === level.id);
    if (currentIndex >= 0 && currentIndex < allLevels.length - 1) {
      const nextLevelDef = allLevels[currentIndex + 1];
      onNextLevel(nextLevelDef.id);
    } else {
      onBackToMap();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-5 select-none">
      {/* Top Level Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-xl">
        <div className="flex items-center gap-3.5">
          <button
            onClick={onBackToMap}
            className="p-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border-b-4 border-slate-950 border-t border-l border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer active:translate-y-0.5 active:border-b-0"
            title="Volver al mapa de mundos"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[10px] font-mono font-black text-[#38BDF8] bg-slate-900 px-2.5 py-0.5 rounded-full border border-slate-700">
                Mundo {level.worldId} • Nivel {level.levelNumber}
              </span>
              <span className="text-[10px] font-black text-[#FACC15] bg-slate-900 px-2.5 py-0.5 rounded-full border border-slate-700">
                {level.concept}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white">{level.title}</h2>
          </div>
        </div>

        {/* Action Pills: Hearts, Theory, Hints, Solution Example */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Hearts Display */}
          <div className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 rounded-2xl border-b-4 border-slate-950 text-xs shadow-inner">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={`transition-all text-sm ${i < hearts ? 'scale-110 drop-shadow-[0_0_8px_#F43F5E]' : 'opacity-30 scale-90 grayscale'}`}>
                ❤️
              </span>
            ))}
          </div>

          <button
            onClick={() => setShowMiniLesson(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#38BDF8] hover:bg-[#0284C7] text-slate-950 border-b-4 border-[#0284C7] text-xs font-black transition-all cursor-pointer active:translate-y-0.5 active:border-b-0"
            title="Ver teoría y explicación"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Mini-Lección</span>
          </button>

          <button
            onClick={() => setShowHints(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#FACC15] hover:bg-amber-400 text-slate-950 border-b-4 border-amber-600 text-xs font-black transition-all cursor-pointer active:translate-y-0.5 active:border-b-0"
            title="Ver pistas progresivas"
          >
            <Lightbulb className="w-4 h-4" />
            <span className="hidden sm:inline">Pista</span>
            {hintsRevealedCount > 0 && <span className="text-[10px]">({hintsRevealedCount}/3)</span>}
          </button>

          <button
            onClick={() => setShowSolutionExample(!showSolutionExample)}
            className="flex items-center gap-1 px-3 py-2 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border-b-4 border-slate-950 text-xs font-bold transition-all cursor-pointer active:translate-y-0.5 active:border-b-0"
            title="Ver ejemplo de código"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split Gameplay Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Visual Game Board & Watch Inspector */}
        <div className="lg:col-span-7 space-y-4">
          <GameGrid
            level={level}
            characterPos={currentPos}
            characterDir={currentDir}
            collectedItems={collectedItems}
            switchesActive={switchesActive}
            characterConfig={progress.character}
            isExecuting={isExecuting}
            hasError={hasError}
          />

          {/* Live Watch Inspector & Execution Console */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Variable Watch Panel */}
            <div className="p-4 rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-lg text-xs space-y-2.5">
              <div className="flex items-center justify-between text-slate-400 font-black uppercase text-[10px] tracking-wider">
                <span className="flex items-center gap-1.5 text-[#38BDF8]">
                  <Terminal className="w-4 h-4" /> Variables en Memoria
                </span>
              </div>
              <div className="font-mono text-slate-300 bg-slate-950 p-3 rounded-2xl border border-slate-800 min-h-[64px] flex flex-col justify-center shadow-inner">
                {Object.keys(liveVariables).length > 0 ? (
                  Object.entries(liveVariables).map(([k, v]) => (
                    <div key={k} className="flex justify-between items-center py-0.5">
                      <span className="text-[#38BDF8] font-bold">{k}:</span>
                      <span className="text-[#FACC15] font-black">{JSON.stringify(v)}</span>
                    </div>
                  ))
                ) : (
                  <span className="text-slate-500 italic">No hay variables declaradas</span>
                )}
              </div>
            </div>

            {/* Live Logs */}
            <div className="p-4 rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-lg text-xs space-y-2.5">
              <div className="flex items-center justify-between text-slate-400 font-black uppercase text-[10px] tracking-wider">
                <span className="flex items-center gap-1.5 text-[#10B981]">
                  <CheckCircle2 className="w-4 h-4" /> Registro de Pasos
                </span>
                <span className="font-mono text-[10px] bg-slate-900 px-2 py-0.5 rounded text-slate-300">Paso {currentStepIndex}</span>
              </div>
              <div className="font-mono text-[11px] bg-slate-950 p-3 rounded-2xl border border-slate-800 min-h-[64px] flex flex-col justify-end space-y-1 text-slate-300 shadow-inner">
                {executionLogs.length > 0 ? (
                  executionLogs.map((log, idx) => (
                    <div key={idx} className="truncate text-slate-400">
                      &gt; {log}
                    </div>
                  ))
                ) : (
                  <span className="text-slate-500 italic">Presiona Ejecutar para iniciar</span>
                )}
              </div>
            </div>
          </div>

          {/* Solution Example Banner (Toggleable) */}
          {showSolutionExample && (
            <div className="p-5 rounded-3xl bg-[#1E293B] border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-xl space-y-2 animate-fade-in">
              <div className="flex items-center justify-between text-xs font-black text-[#FACC15]">
                <span>📖 Ejemplo de Solución:</span>
                <button
                  onClick={() => setCode(level.solutionExample)}
                  className="text-xs font-bold text-[#38BDF8] hover:underline cursor-pointer"
                >
                  Copiar al Editor
                </button>
              </div>
              <pre className="p-3.5 rounded-2xl bg-slate-950 font-mono text-xs text-amber-200 overflow-x-auto border border-slate-800 shadow-inner">
                {level.solutionExample}
              </pre>
            </div>
          )}
        </div>

        {/* Right Column: Code Editor & Execution Controls */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          {/* Editor Mode Switcher Tabs */}
          <div className="flex items-center justify-between p-2 bg-[#1E293B] rounded-3xl border-b-4 border-r-4 border-slate-900 border-t border-l border-slate-700/50">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  playClickSound(progress.soundEnabled, progress.soundVolume);
                  setEditorMode('blocks');
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                  editorMode === 'blocks'
                    ? 'bg-[#38BDF8] text-slate-950 shadow-[0_3px_0_0_#0284C7]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Bloques Visuales
              </button>

              <button
                onClick={() => {
                  playClickSound(progress.soundEnabled, progress.soundVolume);
                  setEditorMode('code');
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                  editorMode === 'code'
                    ? 'bg-[#38BDF8] text-slate-950 shadow-[0_3px_0_0_#0284C7]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                Código Texto
              </button>
            </div>

            <span className="text-[10px] font-mono font-black text-slate-400 bg-slate-900 px-2 py-1 rounded-xl mr-1">JS</span>
          </div>

          {/* Active Editor Panel */}
          <div className="h-[380px] sm:h-[420px]">
            {editorMode === 'blocks' ? (
              <BlockEditor
                blocks={blocks}
                onChange={handleBlocksChange}
                allowedCommands={level.allowedCommands}
              />
            ) : (
              <CodeEditor
                code={code}
                onChange={setCode}
                allowedCommands={level.allowedCommands}
                onReset={() => setCode(level.starterCode)}
              />
            )}
          </div>

          {/* Primary Action Controls Bar */}
          <div className="p-3.5 bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 shadow-xl flex items-center justify-between gap-3">
            <button
              id="game-reset-btn"
              onClick={resetLevelState}
              className="p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-b-4 border-slate-950 transition-all cursor-pointer active:translate-y-0.5 active:border-b-0"
              title="Reiniciar robot a posición inicial"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              id="game-step-btn"
              onClick={handleStepNext}
              disabled={isExecuting}
              className="flex items-center gap-1.5 px-4 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 text-xs font-black border-b-4 border-slate-950 transition-all cursor-pointer active:translate-y-0.5 active:border-b-0"
              title="Avanzar un solo paso lógico"
            >
              <SkipForward className="w-4 h-4 text-[#38BDF8]" />
              <span>Paso a Paso</span>
            </button>

            <button
              id="game-execute-btn"
              onClick={handleExecute}
              disabled={isExecuting}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-sm border-b-4 border-[#065F46] shadow-lg shadow-[#10B981]/20 active:translate-y-0.5 active:border-b-0 disabled:opacity-60 transition-all cursor-pointer uppercase tracking-wider"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isExecuting ? 'EJECUTANDO...' : 'EJECUTAR CÓDIGO'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mini-Lesson Modal */}
      <MiniLessonModal
        lesson={level.miniLesson}
        isOpen={showMiniLesson}
        onClose={() => setShowMiniLesson(false)}
        onStartLevel={() => setShowMiniLesson(false)}
      />

      {/* Progressive Hint Modal */}
      <HintModal
        hints={level.hints}
        hintsRevealedCount={hintsRevealedCount}
        onRevealNextHint={() => setHintsRevealedCount((prev) => Math.min(3, prev + 1))}
        isOpen={showHints}
        onClose={() => setShowHints(false)}
      />

      {/* Victory Celebration Modal */}
      <VictoryModal
        level={level}
        xpEarned={victoryStats.xpEarned}
        hintsUsed={hintsRevealedCount}
        timeSeconds={victoryStats.timeSeconds}
        unlockedBadgeTitles={victoryStats.unlockedBadges}
        unlockedSkinNames={victoryStats.unlockedSkins}
        isOpen={showVictory}
        onNextLevel={handleNextLevelAction}
        onReplayLevel={() => {
          setShowVictory(false);
          resetLevelState();
        }}
      />

      {/* Compassionate Failure Helper Modal */}
      <FailureHelperModal
        level={level}
        errorReason={failureReason}
        isOpen={showFailure}
        onRetry={() => {
          setShowFailure(false);
          resetLevelState();
        }}
        onOpenHints={() => {
          setShowFailure(false);
          setShowHints(true);
        }}
        onClose={() => setShowFailure(false)}
      />
    </div>
  );
};
