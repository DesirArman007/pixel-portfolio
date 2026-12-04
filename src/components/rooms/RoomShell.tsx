import React from 'react';
import type { RoomId } from '../../data/portfolioData';
import { CornerPlant, RoomTitlePill } from './RoomPrimitives';

interface RoomShellProps {
  id: Exclude<RoomId, 'corkboard'>;
  title: string;
  icon: React.ReactNode;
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
  icon,
  floorClass,
  doorPosition,
  doorOffsetPercent,
  isActive,
  noPadding = false,
  onInspect,
  style,
  children,
}) => {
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
      className={`group absolute cursor-pointer select-none rounded-lg border-[6px] border-[#8b522a] outline-2 outline-stone-900 ${floorClass} transition-shadow duration-150 ${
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
      <div
        className={`relative h-full w-full overflow-hidden ${
          noPadding ? '' : doorPosition === 'bottom' ? 'p-3 pt-8' : 'p-3 pb-8'
        }`}
      >
        {children}
      </div>

      {/* Room Title Pill (top for top-row rooms, bottom for bottom-row rooms) */}
      <RoomTitlePill
        title={title}
        icon={icon}
        position={doorPosition === 'bottom' ? 'top' : 'bottom'}
      />
    </div>
  );
};

export const PixelPlant = CornerPlant;
