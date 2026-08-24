import React, { useState } from 'react';
import { BookOpen, Sparkles, Code, Lightbulb, CheckCircle2, ArrowRight, Play, Terminal } from 'lucide-react';
import { UserProgress } from '../types/game';
import { playClickSound } from '../utils/audio';

interface LearnScreenProps {
  progress: UserProgress;
  onNavigateToWorld: (worldId: number) => void;
}

const LESSONS_DATA = [
  {
    id: 'secuencias',
    worldId: 1,
    title: '1. Secuencias de Instrucciones',
    subtitle: 'El orden de ejecución paso a paso',
    icon: '🚀',
    color: 'from-blue-600 to-cyan-500',
    summary: 'Una secuencia es una serie de órdenes ejecutadas en orden estricto de arriba hacia abajo.',
    theory: 'Las computadoras no pueden adivinar lo que quieres hacer: debes darles instrucciones precisas, claras y en el orden exacto. Cada línea de código representa un comando.',
    analogy: 'Como seguir una receta de cocina o dar indicaciones para llegar a tu casa: si dices "dobla a la izquierda" antes de llegar a la esquina, la persona chocará con la pared.',
    codeExample: `// Secuencia para recoger un cristal
avanzar();
avanzar();
girarDerecha();
avanzar();
recogerGema();`,
    tips: [
      'El punto y coma (;) indica el final de una instrucción.',
      'El orden altera el resultado: primero gira y luego avanza.',
    ],
  },
  {
    id: 'variables',
    worldId: 2,
    title: '2. El Poder de las Variables',
    subtitle: 'Almacenar y actualizar datos en memoria',
    icon: '📦',
    color: 'from-emerald-600 to-teal-500',
    summary: 'Una variable es un contenedor con nombre que guarda información que puede cambiar durante el programa.',
    theory: 'Con la palabra clave let creamos una variable en la memoria RAM de la computadora. Podemos guardar números, textos o booleanos y luego modificarlos mediante operaciones.',
    analogy: 'Como una caja con una etiqueta escrita: puedes guardar dentro tus monedas y cada vez que ganas una nueva, actualizas la cuenta.',
    codeExample: `// Crear y modificar variables
let puntos = 0;
let nivel = 1;

// Sumar puntos al recoger un cristal
puntos = puntos + 50;`,
    tips: [
      'let nombre = valor declara una nueva variable.',
      'x = x + 1 incrementa el valor de x en 1.',
      'Las variables te permiten reutilizar datos en múltiples lugares.',
    ],
  },
  {
    id: 'condicionales',
    worldId: 3,
    title: '3. Decisiones y Condicionales',
    subtitle: 'Estructuras if, else y operadores lógicos',
    icon: '🔀',
    color: 'from-amber-500 to-orange-500',
    summary: 'Permite que el programa tome caminos diferentes según si una condición es verdadera (true) o falsa (false).',
    theory: 'La computadora evalúa una pregunta con un sensor o variable. Si es cierta (if), ejecuta un bloque; si no lo es (else), ejecuta una alternativa.',
    analogy: 'Como mirar por la ventana antes de salir: SI está lloviendo, llevas paraguas; SI NO (else), llevas gafas de sol.',
    codeExample: `// Tomar decisiones con sensores
if (hayObstaculo()) {
  girarDerecha();
} else {
  avanzar();
}`,
    tips: [
      '=== compara si dos valores son exactamente iguales.',
      '> y < comparan si un número es mayor o menor.',
      'else es opcional y solo se ejecuta si la condición previa falló.',
    ],
  },
  {
    id: 'bucles',
    worldId: 4,
    title: '4. Bucles y Automatización',
    subtitle: 'Repeticiones con for y while',
    icon: '🔄',
    color: 'from-purple-600 to-indigo-600',
    summary: 'Los bucles permiten repetir un bloque de código automáticamente sin tener que escribirlo una y otra vez.',
    theory: 'El bucle for repite un número exacto de veces con un contador. El bucle while repite continuamente mientras una condición siga siendo verdadera.',
    analogy: 'Como dar 10 vueltas a la pista de atletismo: no necesitas 10 cerebros distintos, solo cuentas tus pasos hasta llegar a 10.',
    codeExample: `// Bucle for: repite exactamente 4 veces
for (let i = 0; i < 4; i++) {
  avanzar();
  recogerGema();
}

// Bucle while: repite hasta llegar a la meta
while (!enObjetivo()) {
  avanzar();
}`,
    tips: [
      'for (let i=0; i<N; i++) es la forma estándar de repetir N veces.',
      'Siempre asegúrate de que un bucle while tenga una forma de terminar para evitar que el programa se congele.',
    ],
  },
  {
    id: 'funciones',
    worldId: 5,
    title: '5. Fábrica de Funciones',
    subtitle: 'Modularidad, parámetros y reutilización',
    icon: '🧩',
    color: 'from-pink-600 to-rose-500',
    summary: 'Una función es una receta o herramienta con nombre que empaqueta varias instrucciones para reutilizarlas fácilmente.',
    theory: 'Crear funciones te ayuda a organizar tu código en módulos limpios. Puedes pasarle parámetros para cambiar su comportamiento.',
    analogy: 'Como presionar el botón "Descongelar" en el microondas: un solo clic ejecuta una rutina compleja preprogramada.',
    codeExample: `// Definir una función con parámetro
function caminar(pasos) {
  for (let i = 0; i < pasos; i++) {
    avanzar();
  }
}

// Invocar la función
caminar(3);
girarDerecha();
caminar(5);`,
    tips: [
      'function nombre() { ... } declara la función.',
      'nombre() la ejecuta (la llama).',
      'Las funciones hacen que los programas grandes sean fáciles de entender y arreglar.',
    ],
  },
  {
    id: 'algoritmos',
    worldId: 6,
    title: '6. Pensamiento Algorítmico',
    subtitle: 'Resolución de problemas y descomposición',
    icon: '👑',
    color: 'from-amber-600 via-rose-600 to-purple-700',
    summary: 'Un algoritmo es un conjunto ordenado de pasos para resolver cualquier problema de la vida o la tecnología.',
    theory: 'El pensamiento computacional consiste en descomponer un gran desafío en partes pequeñas, encontrar patrones y construir una solución elegante.',
    analogy: 'Como resolver un cubo de Rubik o planear una expedición espacial: paso a paso, con lógica y paciencia.',
    codeExample: `// Algoritmo completo de navegación
function resolverLaberinto() {
  while (!enObjetivo()) {
    if (hayCaminoLibre()) {
      avanzar();
    } else {
      girarDerecha();
    }
  }
}

resolverLaberinto();`,
    tips: [
      'Descompón el problema en pasos pequeños.',
      'Prueba tu código con frecuencia (prueba y depuración).',
      '¡No le temas a los errores, son la mejor manera de aprender!',
    ],
  },
];

export const LearnScreen: React.FC<LearnScreenProps> = ({
  progress,
  onNavigateToWorld,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<string>('secuencias');

  const currentLesson = LESSONS_DATA.find((l) => l.id === selectedTopic) || LESSONS_DATA[0];

  const handleSelectTopic = (id: string) => {
    playClickSound(progress.soundEnabled, progress.soundVolume);
    setSelectedTopic(id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 select-none">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8] text-xs font-black mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Academia del Código</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Aprende los Fundamentos de la Programación
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mt-1">
            Explora las guías interactivas con analogías de la vida real, ejemplos de sintaxis y buenas prácticas.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Topic Sidebar */}
        <div className="lg:col-span-4 space-y-3">
          {LESSONS_DATA.map((lesson) => {
            const isSelected = lesson.id === selectedTopic;

            return (
              <button
                key={lesson.id}
                onClick={() => handleSelectTopic(lesson.id)}
                className={`w-full p-4 rounded-2xl text-left transition-all duration-200 flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#1E293B] border-b-4 border-r-4 border-slate-900 border-t border-l border-[#38BDF8] shadow-lg text-white'
                    : 'bg-[#1E293B]/60 border-b-4 border-r-4 border-slate-900 border-t border-l border-slate-700/50 hover:border-slate-600 hover:bg-[#1E293B] text-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl shrink-0">{lesson.icon}</span>
                  <div>
                    <h4 className="text-sm font-black text-white leading-tight">{lesson.title}</h4>
                    <span className="text-[11px] text-slate-400 block mt-0.5">{lesson.subtitle}</span>
                  </div>
                </div>
                <ArrowRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-[#38BDF8] translate-x-1' : 'text-slate-600'}`} />
              </button>
            );
          })}
        </div>

        {/* Right Active Lesson Content */}
        <div className="lg:col-span-8 space-y-6 bg-[#1E293B] rounded-3xl border-b-8 border-r-8 border-slate-900 border-t border-l border-slate-700/50 p-6 sm:p-8 shadow-2xl">
          {/* Lesson Header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-wider text-[#38BDF8]">
                Guía Interactiva
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white">{currentLesson.title}</h2>
              <p className="text-xs text-slate-400">{currentLesson.subtitle}</p>
            </div>
            <span className="text-4xl p-3 bg-slate-950 rounded-2xl border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-800 shadow-inner">
              {currentLesson.icon}
            </span>
          </div>

          {/* Theory Section */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#38BDF8]" />
              ¿Qué es y para qué sirve?
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
              {currentLesson.theory}
            </p>
          </div>

          {/* Analogy Box */}
          <div className="p-4 rounded-2xl bg-amber-950/30 border-b-4 border-r-4 border-slate-950 border-t border-l border-amber-600/40 text-amber-200 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#FACC15]">
              <Lightbulb className="w-4 h-4" />
              <span>Analogía de la Vida Real</span>
            </div>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
              {currentLesson.analogy}
            </p>
          </div>

          {/* Code Example Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-black text-slate-300 uppercase tracking-wider">
              <span className="flex items-center gap-2">
                <Code className="w-4 h-4 text-[#38BDF8]" />
                Ejemplo en JavaScript
              </span>
            </div>
            <div className="rounded-2xl bg-slate-950 border-b-4 border-r-4 border-slate-950 border-t border-l border-slate-800 p-4 font-mono text-xs sm:text-sm text-[#38BDF8] overflow-x-auto shadow-inner">
              <pre className="whitespace-pre">{currentLesson.codeExample}</pre>
            </div>
          </div>

          {/* Key Tips */}
          <div className="space-y-2">
            <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider">Consejos Pro:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentLesson.tips.map((tip, i) => (
                <div key={i} className="flex items-start gap-2 p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">¿Listo para poner a prueba tus conocimientos?</span>
            <button
              onClick={() => {
                playClickSound(progress.soundEnabled, progress.soundVolume);
                onNavigateToWorld(currentLesson.worldId);
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#38BDF8] hover:bg-[#0284C7] text-slate-950 font-black text-xs border-b-4 border-[#0284C7] active:translate-y-0.5 active:border-b-0 transition-all cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <span>Ir a los Desafíos de este tema</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
