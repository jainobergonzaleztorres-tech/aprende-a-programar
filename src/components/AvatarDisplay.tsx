import React from 'react';
import { CharacterConfig } from '../types/game';

interface AvatarDisplayProps {
  config: CharacterConfig;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  direction?: 'N' | 'E' | 'S' | 'W';
  isMoving?: boolean;
  isCelebrating?: boolean;
  className?: string;
}

export const AvatarDisplay: React.FC<AvatarDisplayProps> = ({
  config,
  size = 'md',
  direction = 'S',
  isMoving = false,
  isCelebrating = false,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-36 h-36',
  }[size];

  // Colors
  const clothColor = config.clothingColor || '#3B82F6';
  const hairColor = config.hairColor || '#78350F';
  const skinId = config.skinId || 'explorador';

  // Rotation based on direction
  const rotationDeg = {
    N: 180,
    E: 270,
    S: 0,
    W: 90,
  }[direction];

  return (
    <div
      className={`relative flex items-center justify-center select-none ${sizeClasses} ${className} ${
        isMoving ? 'animate-bounce' : ''
      } ${isCelebrating ? 'animate-pulse scale-105' : ''}`}
      style={{ transition: 'transform 0.25s ease-out' }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Backpack / Back attachment */}
        {config.backpack === 'jetpack' && (
          <g id="jetpack">
            <rect x="22" y="38" width="12" height="28" rx="6" fill="#475569" stroke="#0F172A" strokeWidth="2" />
            <rect x="66" y="38" width="12" height="28" rx="6" fill="#475569" stroke="#0F172A" strokeWidth="2" />
            <path d="M 28 66 Q 28 78 24 82" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" className="animate-pulse" />
            <path d="M 72 66 Q 72 78 76 82" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" className="animate-pulse" />
          </g>
        )}
        {config.backpack === 'explorer' && (
          <rect x="26" y="42" width="48" height="26" rx="6" fill="#92400E" stroke="#451A03" strokeWidth="2" />
        )}
        {config.backpack === 'solar' && (
          <g>
            <rect x="30" y="36" width="40" height="20" rx="4" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
            <line x1="40" y1="36" x2="40" y2="56" stroke="#BAE6FD" strokeWidth="1.5" />
            <line x1="50" y1="36" x2="50" y2="56" stroke="#BAE6FD" strokeWidth="1.5" />
            <line x1="60" y1="36" x2="60" y2="56" stroke="#BAE6FD" strokeWidth="1.5" />
          </g>
        )}

        {/* Body Base */}
        {skinId === 'robot' ? (
          // Cyber Robot Body
          <g id="robot-body">
            <rect x="32" y="46" width="36" height="34" rx="8" fill="#334155" stroke="#06B6D4" strokeWidth="2.5" />
            {/* Core Reactor */}
            <circle cx="50" cy="62" r="7" fill="#06B6D4" className="animate-pulse" />
            <circle cx="50" cy="62" r="4" fill="#E0F2FE" />
            {/* Limbs */}
            <rect x="22" y="48" width="8" height="24" rx="4" fill="#475569" stroke="#1E293B" strokeWidth="1.5" />
            <rect x="70" y="48" width="8" height="24" rx="4" fill="#475569" stroke="#1E293B" strokeWidth="1.5" />
            {/* Legs */}
            <rect x="36" y="80" width="10" height="14" rx="3" fill="#1E293B" />
            <rect x="54" y="80" width="10" height="14" rx="3" fill="#1E293B" />
          </g>
        ) : (
          // Humanoid Body
          <g id="human-body">
            {/* Legs */}
            <rect x="37" y="76" width="11" height="18" rx="4" fill="#1E293B" />
            <rect x="52" y="76" width="11" height="18" rx="4" fill="#1E293B" />
            {/* Shoes */}
            <ellipse cx="42" cy="94" rx="7" ry="4" fill="#0F172A" />
            <ellipse cx="58" cy="94" rx="7" ry="4" fill="#0F172A" />
            {/* Torso */}
            <rect x="32" y="44" width="36" height="34" rx="8" fill={clothColor} stroke="#0F172A" strokeWidth="2" />
            {/* Arms */}
            <rect x="22" y="46" width="9" height="22" rx="4" fill={clothColor} stroke="#0F172A" strokeWidth="1.5" />
            <rect x="69" y="46" width="9" height="22" rx="4" fill={clothColor} stroke="#0F172A" strokeWidth="1.5" />
            {/* Hands */}
            <circle cx="26" cy="70" r="4" fill="#FBBF24" />
            <circle cx="74" cy="70" r="4" fill="#FBBF24" />
            {/* Chest Emblem */}
            <path d="M 45 54 L 55 54 L 52 64 L 48 64 Z" fill="#F8FAFC" opacity="0.9" />
          </g>
        )}

        {/* Head and Face */}
        {skinId === 'robot' ? (
          // Robot Head
          <g id="robot-head">
            {/* Antenna */}
            <line x1="50" y1="20" x2="50" y2="10" stroke="#06B6D4" strokeWidth="3" />
            <circle cx="50" cy="8" r="4" fill="#22D3EE" className="animate-ping" />
            <rect x="28" y="18" width="44" height="30" rx="8" fill="#1E293B" stroke="#06B6D4" strokeWidth="2.5" />
            {/* Visor Screen */}
            <rect x="34" y="24" width="32" height="14" rx="4" fill="#082F49" />
            {/* Digital Eyes */}
            <rect x="38" y="28" width="8" height="6" rx="2" fill="#22D3EE" />
            <rect x="54" y="28" width="8" height="6" rx="2" fill="#22D3EE" />
            {/* Audio vents */}
            <line x1="38" y1="42" x2="62" y2="42" stroke="#64748B" strokeWidth="2" strokeDasharray="3 2" />
          </g>
        ) : (
          // Human Head
          <g id="human-head">
            {/* Head Base */}
            <circle cx="50" cy="30" r="18" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
            
            {/* Hair */}
            <path
              d="M 32 26 C 32 16 40 12 50 12 C 60 12 68 16 68 26 C 68 28 65 24 60 22 C 55 20 45 20 40 22 C 35 24 32 28 32 26 Z"
              fill={hairColor}
            />
            {skinId === 'ninja' && (
              <path d="M 32 22 L 68 22 L 68 38 L 32 38 Z" fill="#0F172A" />
            )}
            {skinId === 'cientifico' && (
              <g>
                <circle cx="32" cy="20" r="8" fill="#E2E8F0" />
                <circle cx="68" cy="20" r="8" fill="#E2E8F0" />
                <path d="M 30 18 Q 50 8 70 18" fill="#E2E8F0" />
              </g>
            )}

            {/* Eyes */}
            <circle cx="44" cy="30" r="2.5" fill="#0F172A" />
            <circle cx="56" cy="30" r="2.5" fill="#0F172A" />
            <circle cx="45" cy="29" r="0.8" fill="#FFFFFF" />
            <circle cx="57" cy="29" r="0.8" fill="#FFFFFF" />

            {/* Smile / Expression */}
            <path d="M 46 38 Q 50 42 54 38" stroke="#78350F" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            {/* Cheeks */}
            <circle cx="40" cy="34" r="2" fill="#F87171" opacity="0.5" />
            <circle cx="60" cy="34" r="2" fill="#F87171" opacity="0.5" />
          </g>
        )}

        {/* Helmets & Hats */}
        {config.helmet === 'cap' && (
          <g id="cap">
            <path d="M 30 24 C 30 14 70 14 70 24 Z" fill="#DC2626" />
            <path d="M 50 24 L 78 26 L 76 30 L 50 27 Z" fill="#B91C1C" />
          </g>
        )}
        {config.helmet === 'visor' && (
          <rect x="36" y="26" width="28" height="9" rx="3" fill="#06B6D4" opacity="0.85" stroke="#0891B2" strokeWidth="1" />
        )}
        {config.helmet === 'wizard_hat' && (
          <g id="wizard">
            <polygon points="50,2 32,24 68,24" fill="#6D28D9" />
            <ellipse cx="50" cy="24" rx="22" ry="4" fill="#4C1D95" />
            <polygon points="50,10 52,14 48,14" fill="#FBBF24" />
          </g>
        )}
        {config.helmet === 'space_helmet' && (
          <ellipse cx="50" cy="28" rx="22" ry="20" fill="none" stroke="#E2E8F0" strokeWidth="3.5" />
        )}

        {/* Accessories */}
        {config.accessory === 'vr_glasses' && (
          <g id="vr">
            <rect x="36" y="24" width="28" height="12" rx="3" fill="#4F46E5" stroke="#312E81" strokeWidth="1.5" />
            <line x1="38" y1="30" x2="62" y2="30" stroke="#38BDF8" strokeWidth="2" />
          </g>
        )}
        {config.accessory === 'cyber_headphones' && (
          <g id="headphones">
            <path d="M 30 30 C 30 12 70 12 70 30" stroke="#EC4899" strokeWidth="3" fill="none" />
            <rect x="26" y="24" width="6" height="12" rx="3" fill="#DB2777" />
            <rect x="68" y="24" width="6" height="12" rx="3" fill="#DB2777" />
          </g>
        )}
        {config.accessory === 'crown' && (
          <polygon points="38,16 42,10 50,14 58,10 62,16" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        )}
      </svg>
    </div>
  );
};
