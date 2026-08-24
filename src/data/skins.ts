import { SkinDef } from '../types/game';

export const SKINS_DATA: SkinDef[] = [
  {
    id: 'explorador',
    name: 'Explorador del Código',
    title: 'Aventurero Novato',
    description: 'Equipado con brújula lógica y mapa de algoritmos. ¡Listo para comenzar la expedición!',
    requiredXp: 0,
    avatarSvgType: 'explorer',
    badge: '🎒',
  },
  {
    id: 'hacker',
    name: 'Hacker Ético',
    title: 'Analista de Seguridad',
    description: 'Especialista en descubrir atajos lógicos y desentrañar sistemas complejos.',
    requiredXp: 400,
    avatarSvgType: 'hacker',
    badge: '💻',
  },
  {
    id: 'robot',
    name: 'Robot Cyber-01',
    title: 'Autómata Programable',
    description: 'Procesador cuántico optimizado para ejecutar bucles a velocidad supersónica.',
    requiredXp: 1000,
    avatarSvgType: 'robot',
    badge: '🤖',
  },
  {
    id: 'cientifico',
    name: 'Científico Loco',
    title: 'Maestro de Experimentos',
    description: 'Experimenta con funciones y algoritmos para inventar nuevas soluciones.',
    requiredXp: 1800,
    avatarSvgType: 'scientist',
    badge: '🧪',
  },
  {
    id: 'ninja',
    name: 'Ninja Digital',
    title: 'Sombra del Byte',
    description: 'Silencioso y preciso. Resuelve problemas en el menor número de líneas.',
    requiredXp: 2800,
    avatarSvgType: 'ninja',
    badge: '🥷',
  },
  {
    id: 'maestro',
    name: 'Maestro del Código',
    title: 'Gran Hechicero Algorítmico',
    description: 'Domina todas las estructuras del universo computacional. El máximo rango.',
    requiredXp: 4000,
    avatarSvgType: 'master',
    badge: '👑',
  },
];

export const CLOTHING_COLORS = [
  { id: 'blue', name: 'Azul Neón', hex: '#3B82F6', text: 'bg-blue-500' },
  { id: 'emerald', name: 'Verde Matrix', hex: '#10B981', text: 'bg-emerald-500' },
  { id: 'purple', name: 'Púrpura Cuántico', hex: '#8B5CF6', text: 'bg-purple-500' },
  { id: 'amber', name: 'Ámbar Solar', hex: '#F59E0B', text: 'bg-amber-500' },
  { id: 'rose', name: 'Rosa Láser', hex: '#F43F5E', text: 'bg-rose-500' },
  { id: 'cyan', name: 'Cian Cibernético', hex: '#06B6D4', text: 'bg-cyan-500' },
  { id: 'slate', name: 'Gris Oscuro', hex: '#334155', text: 'bg-slate-700' },
];

export const HAIR_COLORS = [
  { id: 'brown', name: 'Castaño', hex: '#78350F' },
  { id: 'black', name: 'Azabache', hex: '#18181B' },
  { id: 'blonde', name: 'Dorado', hex: '#FBBF24' },
  { id: 'cyan', name: 'Cian Neón', hex: '#22D3EE' },
  { id: 'magenta', name: 'Magenta Cyber', hex: '#EC4899' },
  { id: 'silver', name: 'Plata Titanio', hex: '#94A3B8' },
];

export const ACCESSORIES = [
  { id: 'none', name: 'Sin Accesorio', icon: '—' },
  { id: 'vr_glasses', name: 'Gafas VR Holográficas', icon: '🥽' },
  { id: 'cyber_headphones', name: 'Auriculares Neón', icon: '🎧' },
  { id: 'magic_wand', name: 'Puntero de Datos', icon: '🪄' },
  { id: 'medal', name: 'Medalla de Honor', icon: '🎖️' },
  { id: 'crown', name: 'Corona de Diamante', icon: '👑' },
];

export const BACKPACKS = [
  { id: 'none', name: 'Sin Mochila', icon: '—' },
  { id: 'explorer', name: 'Mochila de Aventurero', icon: '🎒' },
  { id: 'jetpack', name: 'Jetpack Turbo-Propulsado', icon: '🚀' },
  { id: 'solar', name: 'Batería Solar de Silicio', icon: '⚡' },
  { id: 'quantum_box', name: 'Almacén Cuántico', icon: '📦' },
];

export const HELMETS = [
  { id: 'none', name: 'Sin Casco', icon: '—' },
  { id: 'cap', name: 'Gorra Deportiva Tech', icon: '🧢' },
  { id: 'visor', name: 'Visor HUD Táctico', icon: '🕶️' },
  { id: 'space_helmet', name: 'Casco de Astronauta', icon: '👨‍🚀' },
  { id: 'wizard_hat', name: 'Sombrero de Archmago', icon: '🧙' },
  { id: 'ninja_mask', name: 'Máscara Shinobi', icon: '🥷' },
];

export const AVATAR_BACKGROUNDS = [
  { id: 'circuit', name: 'Circuito Azul', gradient: 'from-blue-600 via-indigo-700 to-slate-900', border: 'border-blue-500' },
  { id: 'matrix', name: 'Lluvia Digital Verde', gradient: 'from-emerald-600 via-teal-800 to-slate-950', border: 'border-emerald-500' },
  { id: 'galaxy', name: 'Nebulosa Cósmica', gradient: 'from-purple-600 via-pink-700 to-indigo-950', border: 'border-purple-500' },
  { id: 'sunset', name: 'Horizonte Ciberpunk', gradient: 'from-amber-500 via-rose-600 to-slate-900', border: 'border-rose-500' },
  { id: 'quantum', name: 'Cámara Cuántica', gradient: 'from-cyan-600 via-blue-800 to-slate-950', border: 'border-cyan-500' },
];
