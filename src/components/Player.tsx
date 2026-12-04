import React from 'react';
import type { Direction } from '../hooks/usePlayerMovement';
import type { RoomId } from '../data/portfolioData';

interface PlayerProps {
  x: number;
  y: number;
  isMoving: boolean;
  direction: Direction;
  nearbyRoom: { id: Exclude<RoomId, 'corkboard'>; label: string } | null;
  onInspect: (id: RoomId) => void;
}

export const Player: React.FC<PlayerProps> = ({
  x,
  y,
  isMoving,
  direction,
  nearbyRoom,
  onInspect,
}) => {
  return (
    <div
      style={{ left: x, top: y }}
      className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2"
    >
      {/* Floating [E] Inspect prompt when near a room hotspot */}
      {nearbyRoom && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onInspect(nearbyRoom.id);
          }}
          className="pointer-events-auto animate-float-prompt absolute -top-11 left-1/2 flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-stone-900 bg-amber-300 px-2.5 py-0.5 font-pixel text-[10px] font-bold text-stone-900 shadow-[2px_2px_0_#1c1917] cursor-pointer"
        >
          <span className="rounded bg-stone-900 px-1 text-[9px] text-amber-300">E</span>
          <span>Inspect {nearbyRoom.label}</span>
        </button>
      )}

      {/* Pixel character sprite */}
      <div className={`relative flex flex-col items-center ${isMoving ? 'animate-walk-bob' : ''}`}>
        {/* Ground shadow */}
        <div className="absolute -bottom-1 h-2 w-7 rounded-full bg-stone-950/35" />

        {/* Head */}
        <div className="relative flex h-6 w-6 flex-col items-center justify-center rounded-md border-2 border-stone-900 bg-[#f4c7a1]">
          {/* Hair */}
          <div className="absolute -top-1 inset-x-0 h-2.5 rounded-t-sm border-b border-stone-900 bg-stone-900" />
          {/* Eyes */}
          {direction !== 'up' && (
            <div
              className={`mt-1 flex gap-1.5 ${
                direction === 'left'
                  ? '-translate-x-0.5'
                  : direction === 'right'
                  ? 'translate-x-0.5'
                  : ''
              }`}
            >
              <span className="h-1 w-1 rounded-full bg-stone-900" />
              <span className="h-1 w-1 rounded-full bg-stone-900" />
            </div>
          )}
        </div>

        {/* Body / Hoodie */}
        <div className="h-3.5 w-6 rounded-b-md border-2 border-t-0 border-stone-900 bg-indigo-600 flex items-center justify-center">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
        </div>
      </div>
    </div>
  );
};
