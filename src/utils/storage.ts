import { UserProgress, CharacterConfig } from '../types/game';

const STORAGE_KEY = 'codequest_user_progress_v1';

export const DEFAULT_CHARACTER: CharacterConfig = {
  skinId: 'explorador',
  clothingColor: '#3B82F6',
  hairColor: '#78350F',
  accessory: 'none',
  backpack: 'explorer',
  helmet: 'none',
  background: 'circuit',
};

export const DEFAULT_PROGRESS: UserProgress = {
  playerName: 'Aventurero del Código',
  xp: 0,
  level: 1,
  difficulty: 'facil',
  character: DEFAULT_CHARACTER,
  unlockedSkins: ['explorador'],
  unlockedBadges: [],
  completedLevels: {},
  lastPlayedLevelId: '1-1',
  soundEnabled: true,
  soundVolume: 0.7,
  execSpeed: 450, // ms
  createdAt: new Date().toISOString(),
  totalPlayTimeSeconds: 0,
};

export function getStoredProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      character: {
        ...DEFAULT_CHARACTER,
        ...(parsed.character || {}),
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Error saving progress to localStorage', err);
  }
}

export function calculateLevelFromXp(xp: number): { currentLevel: number; currentXp: number; nextLevelXp: number; progressPercent: number } {
  // Level curve: Level 1: 0-200, Level 2: 200-500, Level 3: 500-900, Level 4: 900-1400, Level 5: 1400-2000, etc.
  let level = 1;
  let prevThreshold = 0;
  let nextThreshold = 200;

  while (xp >= nextThreshold) {
    level++;
    prevThreshold = nextThreshold;
    nextThreshold = prevThreshold + (level * 200) + 100;
  }

  const currentLevelXp = xp - prevThreshold;
  const neededForLevel = nextThreshold - prevThreshold;
  const progressPercent = Math.min(100, Math.max(0, Math.round((currentLevelXp / neededForLevel) * 100)));

  return {
    currentLevel: level,
    currentXp: xp,
    nextLevelXp: nextThreshold,
    progressPercent,
  };
}

export function resetAllProgress(): UserProgress {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }
  return DEFAULT_PROGRESS;
}

export const loadUserProgress = getStoredProgress;
export const saveUserProgress = saveProgress;
export const resetUserProgress = resetAllProgress;
