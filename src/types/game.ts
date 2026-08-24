export type Difficulty = 'facil' | 'medio' | 'dificil';

export type Direction = 'N' | 'E' | 'S' | 'W';

export interface GridPos {
  x: number;
  y: number;
}

export type TileType = 
  | 'empty'
  | 'path'
  | 'wall'
  | 'water'
  | 'gem'
  | 'goal'
  | 'door'
  | 'key'
  | 'switch'
  | 'trap'
  | 'hazard';

export interface GridItem {
  id: string;
  type: 'gem' | 'key' | 'door' | 'switch' | 'hazard';
  x: number;
  y: number;
  collected?: boolean;
  active?: boolean;
  value?: number | string;
}

export interface MiniLesson {
  title: string;
  concept: string;
  explanation: string;
  analogy: string;
  codeSnippet: string;
  keyTakeaways: string[];
}

export interface LevelHint {
  level: number;
  title: string;
  text: string;
  codeHint?: string;
}

export interface LevelDef {
  id: string;
  worldId: number;
  levelNumber: number;
  title: string;
  subtitle: string;
  description: string;
  concept: string;
  gridSize: { width: number; height: number };
  startPos: GridPos;
  startDir: Direction;
  goalPos: GridPos;
  walls: GridPos[];
  items: GridItem[];
  maxSteps: number;
  defaultMode: 'blocks' | 'code';
  starterCode: string;
  starterBlocks?: BlockItem[];
  solutionExample: string;
  solutionExplanation: string;
  hints: [LevelHint, LevelHint, LevelHint];
  miniLesson: MiniLesson;
  targetCondition?: (state: GameExecutionState) => boolean;
  allowedCommands: string[];
  initialVariables?: Record<string, number | string | boolean>;
}

export interface WorldDef {
  id: number;
  title: string;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  badgeId: string;
  levels: LevelDef[];
}

export interface BlockItem {
  id: string;
  type: 'command' | 'loop' | 'if' | 'var_set' | 'function_call' | 'function_def';
  name: string;
  action: string;
  param?: string | number;
  condition?: string;
  children?: BlockItem[];
  elseChildren?: BlockItem[];
}

export interface CharacterConfig {
  skinId: string;
  clothingColor: string;
  hairColor: string;
  accessory: string;
  backpack: string;
  helmet: string;
  background: string;
}

export interface SkinDef {
  id: string;
  name: string;
  title: string;
  description: string;
  requiredXp: number;
  avatarSvgType: string;
  badge: string;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'fundamentos' | 'variables' | 'condicionales' | 'bucles' | 'funciones' | 'maestria' | 'especial';
}

export interface LevelProgress {
  completed: boolean;
  stars: number;
  bestTimeSeconds: number;
  hintsUsed: number;
  codeUsed: string;
  completedAt: string;
}

export interface UserProgress {
  playerName: string;
  xp: number;
  level: number;
  difficulty: Difficulty;
  character: CharacterConfig;
  unlockedSkins: string[];
  unlockedBadges: string[];
  completedLevels: Record<string, LevelProgress>;
  lastPlayedLevelId: string;
  soundEnabled: boolean;
  soundVolume: number;
  execSpeed: number; // ms per step
  createdAt: string;
  totalPlayTimeSeconds: number;
}

export interface GameExecutionState {
  currentPos: GridPos;
  currentDir: Direction;
  collectedItems: string[];
  switchesActive: string[];
  variables: Record<string, any>;
  stepCount: number;
  logs: string[];
  isFinished: boolean;
  hasWon: boolean;
  hasDied: boolean;
  errorReason?: string;
  errorStepIndex?: number;
}

export interface ExecutionStep {
  stepNumber: number;
  lineIndex?: number;
  action: string;
  description: string;
  pos: GridPos;
  dir: Direction;
  collectedItemId?: string;
  activatedSwitchId?: string;
  variables: Record<string, any>;
  isError?: boolean;
  errorMessage?: string;
  isGoal?: boolean;
}
