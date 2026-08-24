import { Direction, GridPos, GridItem, LevelDef, ExecutionStep, GameExecutionState } from '../types/game';

interface InterpreterContext {
  pos: GridPos;
  dir: Direction;
  collectedItems: string[];
  switchesActive: string[];
  doorsOpen: string[];
  variables: Record<string, any>;
  gridSize: { width: number; height: number };
  walls: Set<string>;
  items: GridItem[];
  goalPos: GridPos;
  maxSteps: number;
  steps: ExecutionStep[];
  error?: string;
  hasWon: boolean;
}

function posKey(p: GridPos): string {
  return `${p.x},${p.y}`;
}

const DIR_OFFSETS: Record<Direction, { dx: number; dy: number }> = {
  N: { dx: 0, dy: -1 },
  E: { dx: 1, dy: 0 },
  S: { dx: 0, dy: 1 },
  W: { dx: -1, dy: 0 },
};

const RIGHT_ROTATIONS: Record<Direction, Direction> = {
  N: 'E',
  E: 'S',
  S: 'W',
  W: 'N',
};

const LEFT_ROTATIONS: Record<Direction, Direction> = {
  N: 'W',
  W: 'S',
  S: 'E',
  E: 'N',
};

export function simulateCodeExecution(level: LevelDef, userCode: string): {
  steps: ExecutionStep[];
  finalState: GameExecutionState;
  success: boolean;
  errorReason?: string;
} {
  const wallsSet = new Set(level.walls.map(posKey));
  
  const ctx: InterpreterContext = {
    pos: { ...level.startPos },
    dir: level.startDir,
    collectedItems: [],
    switchesActive: [],
    doorsOpen: [],
    variables: { ...(level.initialVariables || {}) },
    gridSize: level.gridSize,
    walls: wallsSet,
    items: JSON.parse(JSON.stringify(level.items)),
    goalPos: { ...level.goalPos },
    maxSteps: Math.max(100, level.maxSteps * 5),
    steps: [
      {
        stepNumber: 0,
        action: 'INICIO',
        description: 'Robot en posición inicial',
        pos: { ...level.startPos },
        dir: level.startDir,
        variables: { ...(level.initialVariables || {}) },
      }
    ],
    hasWon: false,
  };

  try {
    executeProgram(userCode, ctx, level);
  } catch (err: any) {
    ctx.error = err?.message || 'Error de ejecución inesperado';
  }

  // Check if character ended on goal and all mandatory items collected
  const onGoal = ctx.pos.x === ctx.goalPos.x && ctx.pos.y === ctx.goalPos.y;
  
  // Check if all gems required in this level were collected
  const gemsInLevel = ctx.items.filter(i => i.type === 'gem');
  const allGemsCollected = gemsInLevel.length === 0 || gemsInLevel.every(g => ctx.collectedItems.includes(g.id));

  // Determine win condition
  let success = false;
  let errorReason = ctx.error;

  if (!ctx.error) {
    if (onGoal && allGemsCollected) {
      success = true;
      ctx.hasWon = true;
      ctx.steps.push({
        stepNumber: ctx.steps.length,
        action: 'META',
        description: '¡Has alcanzado el portal de salida con éxito!',
        pos: { ...ctx.pos },
        dir: ctx.dir,
        variables: { ...ctx.variables },
        isGoal: true,
      });
    } else if (!onGoal) {
      errorReason = `El robot terminó en la coordenada (${ctx.pos.x}, ${ctx.pos.y}), pero el portal objetivo está en (${ctx.goalPos.x}, ${ctx.goalPos.y}). Necesitas más pasos para llegar a la meta.`;
    } else if (!allGemsCollected) {
      const remainingGems = gemsInLevel.length - ctx.collectedItems.length;
      errorReason = `Llegaste al portal, pero te faltó recolectar ${remainingGems} cristal(es) de energía en el camino.`;
    }
  }

  const finalState: GameExecutionState = {
    currentPos: ctx.pos,
    currentDir: ctx.dir,
    collectedItems: ctx.collectedItems,
    switchesActive: ctx.switchesActive,
    variables: ctx.variables,
    stepCount: ctx.steps.length - 1,
    logs: ctx.steps.map(s => s.description),
    isFinished: true,
    hasWon: success,
    hasDied: !!ctx.error,
    errorReason,
  };

  return {
    steps: ctx.steps,
    finalState,
    success,
    errorReason,
  };
}

function executeProgram(code: string, ctx: InterpreterContext, level: LevelDef) {
  // Pre-process code into executable JS sandbox with custom environment
  // We provide custom proxy functions and a step recorder
  
  const functionDefs: Record<string, string> = {};

  // Extract functions declared as `function name(...) { ... }`
  let sanitizedCode = code;

  // Replace Spanish syntax aliases to standard JS structures for user convenience
  // e.g. repetir(4) { ... } -> for (let _r_i=0; _r_i<4; _r_i++) { ... }
  sanitizedCode = sanitizedCode.replace(/repetir\s*\(\s*([a-zA-Z0-9_+*-]+)\s*\)\s*\{/g, 'for (let _loop_idx = 0; _loop_idx < $1; _loop_idx++) {');
  sanitizedCode = sanitizedCode.replace(/mientras\s*\(\s*([^\)]+)\s*\)\s*\{/g, 'while ($1) {');

  // Build the sandboxed context methods
  const api = {
    avanzar: (stepsCount?: number) => {
      const count = typeof stepsCount === 'number' && stepsCount > 0 ? stepsCount : 1;
      for (let i = 0; i < count; i++) {
        doAvanzar(ctx);
      }
    },
    caminar: (stepsCount?: number) => {
      const count = typeof stepsCount === 'number' && stepsCount > 0 ? stepsCount : 1;
      for (let i = 0; i < count; i++) {
        doAvanzar(ctx);
      }
    },
    girarDerecha: () => {
      doGirar(ctx, 'R');
    },
    girarIzquierda: () => {
      doGirar(ctx, 'L');
    },
    recogerGema: () => {
      doRecogerGema(ctx);
    },
    abrirPuerta: () => {
      doAbrirPuerta(ctx);
    },
    activarInterruptor: () => {
      doActivarInterruptor(ctx);
    },
    // Sensor functions
    hayObstaculo: () => {
      return checkObstacleAhead(ctx);
    },
    hayCaminoLibre: () => {
      return !checkObstacleAhead(ctx);
    },
    hayGema: () => {
      return checkGemAtCurrentPos(ctx);
    },
    enObjetivo: () => {
      return ctx.pos.x === ctx.goalPos.x && ctx.pos.y === ctx.goalPos.y;
    },
    noEnMeta: () => {
      return !(ctx.pos.x === ctx.goalPos.x && ctx.pos.y === ctx.goalPos.y);
    },
    // Variable sync helper
    _recordVar: (name: string, val: any) => {
      ctx.variables[name] = val;
    }
  };

  // Compile sandboxed function
  const functionBody = `
    "use strict";
    const { avanzar, caminar, girarDerecha, girarIzquierda, recogerGema, abrirPuerta, activarInterruptor, hayObstaculo, hayCaminoLibre, hayGema, enObjetivo, noEnMeta } = _api;
    ${sanitizedCode}
  `;

  const runSandbox = new Function('_api', functionBody);
  runSandbox(api);
}

function doAvanzar(ctx: InterpreterContext) {
  if (ctx.error) return;
  if (ctx.steps.length >= ctx.maxSteps) {
    throw new Error('Límite de pasos excedido (posible bucle infinito sin condición de salida).');
  }

  const offset = DIR_OFFSETS[ctx.dir];
  const newX = ctx.pos.x + offset.dx;
  const newY = ctx.pos.y + offset.dy;

  // 1. Check grid boundaries
  if (newX < 0 || newX >= ctx.gridSize.width || newY < 0 || newY >= ctx.gridSize.height) {
    const errorMsg = `¡El robot intentó salir del mapa por el límite (${newX}, ${newY})! Revisa los giros y la cantidad de pasos.`;
    recordStep(ctx, 'AVANZAR_FALLIDO', errorMsg, true);
    throw new Error(errorMsg);
  }

  // 2. Check wall collisions
  const targetKey = `${newX},${newY}`;
  if (ctx.walls.has(targetKey)) {
    const errorMsg = `¡Colisión con un muro en la casilla (${newX}, ${newY})! Gira antes de avanzar hacia la pared.`;
    recordStep(ctx, 'COLISION_MURO', errorMsg, true);
    throw new Error(errorMsg);
  }

  // 3. Check closed locked doors
  const door = ctx.items.find(i => i.type === 'door' && i.x === newX && i.y === newY && !ctx.doorsOpen.includes(i.id));
  if (door) {
    const errorMsg = `¡La compuerta láser en (${newX}, ${newY}) está bloqueada! Debes llamar a abrirPuerta() con el valor requerido antes de pasar.`;
    recordStep(ctx, 'BLOQUEO_PUERTA', errorMsg, true);
    throw new Error(errorMsg);
  }

  // Valid move
  ctx.pos = { x: newX, y: newY };
  recordStep(ctx, 'AVANZAR', `Avanzó hacia (${newX}, ${newY}) en dirección ${ctx.dir}`);
}

function doGirar(ctx: InterpreterContext, turn: 'R' | 'L') {
  if (ctx.error) return;
  if (ctx.steps.length >= ctx.maxSteps) {
    throw new Error('Límite de pasos excedido.');
  }

  ctx.dir = turn === 'R' ? RIGHT_ROTATIONS[ctx.dir] : LEFT_ROTATIONS[ctx.dir];
  const dirName = { N: 'Norte ↑', E: 'Este →', S: 'Sur ↓', W: 'Oeste ←' }[ctx.dir];
  recordStep(ctx, turn === 'R' ? 'GIRAR_DERECHA' : 'GIRAR_IZQUIERDA', `Giró a la ${turn === 'R' ? 'derecha' : 'izquierda'} (Mirando al ${dirName})`);
}

function doRecogerGema(ctx: InterpreterContext) {
  if (ctx.error) return;
  const gem = ctx.items.find(i => i.type === 'gem' && i.x === ctx.pos.x && i.y === ctx.pos.y && !ctx.collectedItems.includes(i.id));

  if (!gem) {
    // Friendly non-fatal note or feedback
    recordStep(ctx, 'RECOGER_VACIO', `Intentó recoger gema en (${ctx.pos.x}, ${ctx.pos.y}), pero no había ningún cristal disponible.`);
    return;
  }

  ctx.collectedItems.push(gem.id);
  recordStep(ctx, 'RECOGER_GEMA', `¡Cristal de energía recolectado en (${ctx.pos.x}, ${ctx.pos.y})!`, false, gem.id);
}

function doActivarInterruptor(ctx: InterpreterContext) {
  if (ctx.error) return;
  const sw = ctx.items.find(i => i.type === 'switch' && i.x === ctx.pos.x && i.y === ctx.pos.y);
  if (!sw) {
    recordStep(ctx, 'INTERRUPTOR_VACIO', `No hay ningún interruptor en (${ctx.pos.x}, ${ctx.pos.y}).`);
    return;
  }

  if (!ctx.switchesActive.includes(sw.id)) {
    ctx.switchesActive.push(sw.id);
  }
  recordStep(ctx, 'ACTIVAR_INTERRUPTOR', `¡Interruptor activado en (${ctx.pos.x}, ${ctx.pos.y})!`, false, undefined, sw.id);
}

function doAbrirPuerta(ctx: InterpreterContext) {
  if (ctx.error) return;
  // Unlock all doors in adjacent/view or level
  const doors = ctx.items.filter(i => i.type === 'door');
  doors.forEach(d => {
    if (!ctx.doorsOpen.includes(d.id)) {
      ctx.doorsOpen.push(d.id);
    }
  });
  recordStep(ctx, 'ABRIR_PUERTA', `Compuertas digitales desbloqueadas.`);
}

function checkObstacleAhead(ctx: InterpreterContext): boolean {
  const offset = DIR_OFFSETS[ctx.dir];
  const nextX = ctx.pos.x + offset.dx;
  const nextY = ctx.pos.y + offset.dy;

  // Grid boundary is obstacle
  if (nextX < 0 || nextX >= ctx.gridSize.width || nextY < 0 || nextY >= ctx.gridSize.height) {
    return true;
  }

  // Wall is obstacle
  if (ctx.walls.has(`${nextX},${nextY}`)) {
    return true;
  }

  // Closed door is obstacle
  const closedDoor = ctx.items.find(i => i.type === 'door' && i.x === nextX && i.y === nextY && !ctx.doorsOpen.includes(i.id));
  if (closedDoor) {
    return true;
  }

  return false;
}

function checkGemAtCurrentPos(ctx: InterpreterContext): boolean {
  return ctx.items.some(i => i.type === 'gem' && i.x === ctx.pos.x && i.y === ctx.pos.y && !ctx.collectedItems.includes(i.id));
}

function recordStep(
  ctx: InterpreterContext,
  action: string,
  description: string,
  isError = false,
  collectedItemId?: string,
  activatedSwitchId?: string
) {
  ctx.steps.push({
    stepNumber: ctx.steps.length,
    action,
    description,
    pos: { ...ctx.pos },
    dir: ctx.dir,
    collectedItemId,
    activatedSwitchId,
    variables: { ...ctx.variables },
    isError,
    errorMessage: isError ? description : undefined,
  });
}
