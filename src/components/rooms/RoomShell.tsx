import React from 'react';
import type { RoomId } from '../../data/portfolioData';
import { useSeason, type SeasonKey } from '../../game/config/seasons';

const SEASON_ROOM_STYLES: Record<
  SeasonKey,
  { border: string; tint: string }
> = {
  spring: { border: 'border-[#8b522a]', tint: 'bg-pink-300/10' },
  summer: { border: 'border-[#8b522a]', tint: 'bg-transparent' },
  autumn: { border: 'border-[#7a3e1c]', tint: 'bg-amber-400/10' },
  winter: { border: 'border-[#5a6d80]', tint: 'bg-sky-300/15' },
};

interface RoomShellProps {
  id: Exclude<RoomId, 'corkboard'>;
  title: string;
  icon?: React.ReactNode;
  floorClass: string;
  doorPosition: 'top' | 'bottom';
  doorOffsetPercent: number;
  isActive: boolean;
  noPadding?: boolean;
  onInspect: (id: RoomId) => void;
  style: React.CSSProperties;
  children: React.ReactNode;
}

export const RoomShell: React.FC<RoomShellProps> = ({
  id,
  title,
  floorClass,
  doorPosition,
  doorOffsetPercent,
  isActive,
  noPadding = false,
  onInspect,
  style,
  children,
}) => {
  const season = useSeason();
  const seasonStyle = SEASON_ROOM_STYLES[season];

  return (
    <div
      style={style}
      onClick={() => onInspect(id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect(id);
        }
      }}
      aria-label={`Inspect ${title}`}
      className={`group absolute cursor-pointer select-none rounded-lg border-[6px] ${seasonStyle.border} outline-2 outline-stone-900 ${floorClass} transition-shadow duration-150 ${
        isActive
          ? 'ring-4 ring-amber-400 shadow-[0_0_26px_rgba(251,191,36,0.55)]'
          : 'hover:ring-2 hover:ring-amber-300/90 shadow-[0_6px_0_rgba(28,25,23,0.45)]'
      }`}
    >
      {/* Doorway cutout facing the central hallway */}
      <div
        style={{ left: `${doorOffsetPercent}%` }}
        className={`absolute -translate-x-1/2 h-3.5 w-16 bg-wood-floor z-10 ${
          doorPosition === 'bottom' ? '-bottom-2.5' : '-top-2.5'
        }`}
      />

      {/* Room Interior */}
      <div className={`relative h-full w-full overflow-hidden ${noPadding ? '' : 'p-3'}`}>
        {children}
        {/* Subtle seasonal atmosphere tint */}
        <div className={`pointer-events-none absolute inset-0 ${seasonStyle.tint}`} />
        {season === 'winter' && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-sky-100/75" />
        )}
      </div>
    </div>
  );
};

export { CornerPlant as PixelPlant } from './RoomPrimitives';
