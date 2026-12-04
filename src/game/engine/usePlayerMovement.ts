import { useCallback, useEffect, useRef, useState } from 'react';
import type { RoomId } from '../../data/portfolioData';
import {
  PLAYER_SPEED,
  ROOM_ZONES,
  type RoomZone,
} from '../config/worldConfig';
import { collidesWithWalls, findNearestHotspot } from './collision';

export const PLAYER_SPEED_DEFAULT = 240;
const JUMP_VELOCITY = 290;
const GRAVITY = 1200;

export type Direction = 'up' | 'down' | 'left' | 'right';

interface UsePlayerMovementOptions {
  paused: boolean;
  onInspect: (roomId: RoomId) => void;
}

export function usePlayerMovement({ paused, onInspect }: UsePlayerMovementOptions) {
  const [pos, setPos] = useState({ x: 490, y: 298 });
  const [jumpHeight, setJumpHeight] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [direction, setDirection] = useState<Direction>('down');
  const [nearbyRoom, setNearbyRoom] = useState<RoomZone | null>(null);
  const [currentRoomLabel, setCurrentRoomLabel] = useState<string>('Main Hallway');

  const keysRef = useRef<Set<string>>(new Set());
  const posRef = useRef(pos);
  posRef.current = pos;

  const jumpZRef = useRef(0);
  const jumpVelRef = useRef(0);

  const nearbyRoomRef = useRef(nearbyRoom);
  nearbyRoomRef.current = nearbyRoom;

  const triggerJump = useCallback(() => {
    if (paused) return;
    if (jumpZRef.current <= 0.5) {
      jumpVelRef.current = JUMP_VELOCITY;
    }
  }, [paused]);

  const updateRoomAwareness = useCallback((x: number, y: number) => {
    const inside = ROOM_ZONES.find(
      (r) =>
        x >= r.bounds.x &&
        x <= r.bounds.x + r.bounds.w &&
        y >= r.bounds.y &&
        y <= r.bounds.y + r.bounds.h
    );
    setCurrentRoomLabel(inside ? inside.label : 'Main Hallway');
    setNearbyRoom(findNearestHotspot(x, y));
  }, []);

  const teleportToRoom = useCallback(
    (roomId: Exclude<RoomId, 'corkboard'>) => {
      const target = ROOM_ZONES.find((r) => r.id === roomId);
      if (!target) return;
      const next = { x: target.hotspot.x, y: target.hotspot.y + 30 };
      posRef.current = next;
      setPos(next);
      updateRoomAwareness(next.x, next.y);
    },
    [updateRoomAwareness]
  );

  const setVirtualKey = useCallback((key: string, pressed: boolean) => {
    if (pressed) {
      keysRef.current.add(key);
    } else {
      keysRef.current.delete(key);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        if (!paused) {
          e.preventDefault();
        }
        keysRef.current.add(key);
      }

      if (e.code === 'Space' && !paused) {
        e.preventDefault();
        if (jumpZRef.current <= 0.5) {
          jumpVelRef.current = JUMP_VELOCITY;
        }
      }

      if ((key === 'e' || key === 'enter') && !paused && nearbyRoomRef.current) {
        e.preventDefault();
        onInspect(nearbyRoomRef.current.id);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };

    const handleBlur = () => {
      keysRef.current.clear();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [paused, onInspect]);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!paused) {
        // Jump physics
        if (jumpZRef.current > 0 || jumpVelRef.current > 0) {
          jumpZRef.current += jumpVelRef.current * dt;
          jumpVelRef.current -= GRAVITY * dt;
          if (jumpZRef.current <= 0) {
            jumpZRef.current = 0;
            jumpVelRef.current = 0;
          }
          setJumpHeight(jumpZRef.current);
        }

        const keys = keysRef.current;
        let vx = 0;
        let vy = 0;

        if (keys.has('w') || keys.has('arrowup')) vy -= 1;
        if (keys.has('s') || keys.has('arrowdown')) vy += 1;
        if (keys.has('a') || keys.has('arrowleft')) vx -= 1;
        if (keys.has('d') || keys.has('arrowright')) vx += 1;

        if (vx !== 0 || vy !== 0) {
          const len = Math.hypot(vx, vy);
          vx /= len;
          vy /= len;

          if (Math.abs(vx) > Math.abs(vy)) {
            setDirection(vx < 0 ? 'left' : 'right');
          } else {
            setDirection(vy < 0 ? 'up' : 'down');
          }

          const stepX = vx * PLAYER_SPEED * dt;
          const stepY = vy * PLAYER_SPEED * dt;

          let nextX = posRef.current.x;
          let nextY = posRef.current.y;

          if (!collidesWithWalls(nextX + stepX, nextY)) {
            nextX += stepX;
          }
          if (!collidesWithWalls(nextX, nextY + stepY)) {
            nextY += stepY;
          }

          if (nextX !== posRef.current.x || nextY !== posRef.current.y) {
            posRef.current = { x: nextX, y: nextY };
            setPos({ x: nextX, y: nextY });
            updateRoomAwareness(nextX, nextY);
          }
          setIsMoving(true);
        } else {
          setIsMoving(false);
        }
      } else {
        setIsMoving(false);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, updateRoomAwareness]);

  return {
    pos,
    jumpHeight,
    isMoving,
    direction,
    nearbyRoom,
    currentRoomLabel,
    teleportToRoom,
    triggerJump,
    setVirtualKey,
  };
}
