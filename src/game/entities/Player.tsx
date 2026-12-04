import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { RoomId } from '../../data/portfolioData';
import type { Direction } from '../engine/usePlayerMovement';
import { AnimatedSprite } from '../sprites/AnimatedSprite';
import { PLAYER_SPRITES } from '../sprites/spriteSheets';

type AnimPhase = 'idle' | 'transition' | 'walk';

interface PlayerProps {
  x: number;
  y: number;
  jumpHeight?: number;
  isMoving: boolean;
  direction: Direction;
  nearbyRoom: { id: Exclude<RoomId, 'corkboard'>; label: string } | null;
  onInspect: (id: RoomId) => void;
}

export const Player: React.FC<PlayerProps> = ({
  x,
  y,
  jumpHeight = 0,
  isMoving,
  direction,
  nearbyRoom,
  onInspect,
}) => {
  const [phase, setPhase] = useState<AnimPhase>('idle');
  const lastHorizontalRef = useRef<'left' | 'right'>('left');
  const prevMovingRef = useRef(false);

  if (direction === 'left' || direction === 'right') {
    lastHorizontalRef.current = direction;
  }

  useEffect(() => {
    if (isMoving && !prevMovingRef.current) {
      setPhase('transition');
    } else if (!isMoving && prevMovingRef.current) {
      setPhase('idle');
    }
    prevMovingRef.current = isMoving;
  }, [isMoving]);

  const handleTransitionComplete = useCallback(() => {
    setPhase((current) => (current === 'transition' ? 'walk' : current));
  }, []);

  const flipX = lastHorizontalRef.current === 'right';
  const activeSheet =
    phase === 'transition'
      ? PLAYER_SPRITES.fromIdle
      : phase === 'walk'
      ? PLAYER_SPRITES.walk
      : PLAYER_SPRITES.idle;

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
          className="pointer-events-auto animate-float-prompt absolute -top-12 left-1/2 flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-stone-900 bg-amber-300 px-2.5 py-0.5 font-pixel text-[10px] font-bold text-stone-900 shadow-[2px_2px_0_#1c1917] cursor-pointer"
        >
          <span className="rounded bg-stone-900 px-1 text-[9px] text-amber-300">E</span>
          <span>Inspect {nearbyRoom.label}</span>
        </button>
      )}

      {/* Animated Sprite + Ground Shadow */}
      <div className="relative flex flex-col items-center">
        <div
          style={{
            transform: `scale(${Math.max(0.55, 1 - jumpHeight / 70)})`,
            opacity: Math.max(0.18, 0.35 - jumpHeight / 150),
          }}
          className="absolute -bottom-0.5 h-2.5 w-8 rounded-full bg-stone-950"
        />
        <div style={{ transform: `translateY(-${jumpHeight}px)` }}>
          <AnimatedSprite
            sheet={activeSheet}
            flipX={flipX}
            scale={0.9}
            loop={phase !== 'transition'}
            onComplete={phase === 'transition' ? handleTransitionComplete : undefined}
          />
        </div>
      </div>
    </div>
  );
};
