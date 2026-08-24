import React from 'react';
import { BlockItem } from '../types/game';
import { Plus, Trash2, ArrowRight, RotateCw, RotateCcw, Gem, Lock, Sparkles, Repeat, Cpu, Play } from 'lucide-react';

interface BlockEditorProps {
  blocks: BlockItem[];
  onChange: (blocks: BlockItem[]) => void;
  allowedCommands: string[];
}

export const BlockEditor: React.FC<BlockEditorProps> = ({
  blocks,
  onChange,
  allowedCommands,
}) => {
  const addBlock = (item: BlockItem) => {
    onChange([...blocks, { ...item, id: `block-${Date.now()}-${Math.random().toString(36).substring(2, 6)}` }]);
  };

  const removeBlock = (id: string) => {
    onChange(blocks.filter((b) => b.id !== id));
  };

  const clearBlocks = () => {
    onChange([]);
  };

  return (
    <div className="flex flex-col h-full bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 overflow-hidden select-none">
      {/* Palette Toolbar */}
      <div className="p-3.5 bg-slate-950/80 border-b border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-black uppercase tracking-wider text-slate-400">
            Bloques de Código
          </span>
          {blocks.length > 0 && (
            <button
              onClick={clearBlocks}
              className="text-[11px] text-[#F43F5E] hover:text-white font-bold px-2.5 py-0.5 rounded-lg hover:bg-rose-950/40 border border-[#F43F5E]/30 transition-colors cursor-pointer"
            >
              Limpiar
            </button>
          )}
        </div>

        {/* Categories Chips */}
        <div className="flex flex-wrap gap-2">
          {/* Movement */}
          <button
            onClick={() => addBlock({ id: '', type: 'command', name: 'Avanzar', action: 'avanzar()' })}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#38BDF8] hover:bg-[#0284C7] text-slate-950 border-b-3 border-[#0284C7] rounded-xl text-xs font-black active:translate-y-0.5 active:border-b-0 transition-all shadow-sm cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            Avanzar()
          </button>

          <button
            onClick={() => addBlock({ id: '', type: 'command', name: 'Girar Derecha', action: 'girarDerecha()' })}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-400 hover:bg-cyan-500 text-slate-950 border-b-3 border-cyan-600 rounded-xl text-xs font-black active:translate-y-0.5 active:border-b-0 transition-all shadow-sm cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            Girar Derecha()
          </button>

          <button
            onClick={() => addBlock({ id: '', type: 'command', name: 'Girar Izquierda', action: 'girarIzquierda()' })}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-400 hover:bg-cyan-500 text-slate-950 border-b-3 border-cyan-600 rounded-xl text-xs font-black active:translate-y-0.5 active:border-b-0 transition-all shadow-sm cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Girar Izquierda()
          </button>

          {/* Collect Gem */}
          <button
            onClick={() => addBlock({ id: '', type: 'command', name: 'Recoger Gema', action: 'recogerGema()' })}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FACC15] hover:bg-amber-400 text-slate-950 border-b-3 border-amber-600 rounded-xl text-xs font-black active:translate-y-0.5 active:border-b-0 transition-all shadow-sm cursor-pointer"
          >
            <Gem className="w-3.5 h-3.5" />
            Recoger Gema()
          </button>

          {/* Loop Block */}
          <button
            onClick={() =>
              addBlock({
                id: '',
                type: 'loop',
                name: 'Repetir 4 veces',
                action: 'repetir(4)',
                param: 4,
                children: [
                  { id: `c-${Date.now()}-1`, type: 'command', name: 'Avanzar', action: 'avanzar()' },
                ],
              })
            }
            className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-500 hover:bg-purple-600 text-white border-b-3 border-purple-800 rounded-xl text-xs font-black active:translate-y-0.5 active:border-b-0 transition-all shadow-sm cursor-pointer"
          >
            <Repeat className="w-3.5 h-3.5" />
            Repetir (4)
          </button>

          {/* If Block */}
          <button
            onClick={() =>
              addBlock({
                id: '',
                type: 'if',
                name: 'Si hay gema',
                action: 'if (hayGema())',
                condition: 'hayGema()',
                children: [
                  { id: `c-${Date.now()}-2`, type: 'command', name: 'Recoger Gema', action: 'recogerGema()' },
                ],
              })
            }
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F43F5E] hover:bg-rose-600 text-white border-b-3 border-rose-900 rounded-xl text-xs font-black active:translate-y-0.5 active:border-b-0 transition-all shadow-sm cursor-pointer"
          >
            <Cpu className="w-3.5 h-3.5" />
            Si (hayGema())
          </button>
        </div>
      </div>

      {/* Program Workspace (Block Sequence) */}
      <div className="flex-1 p-4 overflow-y-auto space-y-2.5 bg-slate-950/60 shadow-inner">
        {blocks.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-slate-800 rounded-2xl text-slate-500">
            <Plus className="w-8 h-8 mb-2 opacity-40 text-[#38BDF8]" />
            <p className="text-sm font-bold text-slate-300">¡Tu programa está vacío!</p>
            <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">
              Haz clic en los bloques de colores arriba para agregarlos a la secuencia de ejecución de tu robot.
            </p>
          </div>
        ) : (
          blocks.map((block, index) => (
            <div
              key={block.id}
              className="flex items-center justify-between p-3 rounded-2xl border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-700/60 transition-all shadow-sm bg-slate-900 hover:border-slate-600"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-lg bg-slate-950 font-mono text-xs font-black text-slate-400 flex items-center justify-center border border-slate-800">
                  {index + 1}
                </span>

                <div className="flex items-center gap-2">
                  {block.action.includes('avanzar') && <ArrowRight className="w-4 h-4 text-[#38BDF8]" />}
                  {block.action.includes('girarDerecha') && <RotateCw className="w-4 h-4 text-cyan-400" />}
                  {block.action.includes('girarIzquierda') && <RotateCcw className="w-4 h-4 text-cyan-400" />}
                  {block.action.includes('recoger') && <Gem className="w-4 h-4 text-[#FACC15]" />}
                  {block.action.includes('repetir') && <Repeat className="w-4 h-4 text-purple-400" />}
                  {block.action.includes('if') && <Cpu className="w-4 h-4 text-[#F43F5E]" />}

                  <span className="font-mono text-xs font-bold text-slate-200">
                    {block.action}
                  </span>
                </div>
              </div>

              <button
                onClick={() => removeBlock(block.id)}
                className="p-1.5 text-slate-500 hover:text-[#F43F5E] hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                title="Eliminar bloque"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export function blocksToCode(blocks: BlockItem[]): string {
  if (!blocks || blocks.length === 0) return '';
  return blocks
    .map((b) => {
      if (b.type === 'loop' && b.children) {
        return `repetir(${b.param || 4}) {\n  ${b.children.map((c) => c.action + ';').join('\n  ')}\n}`;
      }
      if (b.type === 'if' && b.children) {
        return `if (${b.condition || 'hayGema()'}) {\n  ${b.children.map((c) => c.action + ';').join('\n  ')}\n}`;
      }
      return b.action.endsWith(';') ? b.action : `${b.action};`;
    })
    .join('\n');
}
