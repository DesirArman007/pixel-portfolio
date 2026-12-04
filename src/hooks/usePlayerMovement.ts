import { useCallback, useEffect, useRef, useState } from 'react';
import type { RoomId } from '../data/portfolioData';

export const FLOOR_WIDTH = 1120;
export const FLOOR_HEIGHT = 580;
export const PLAYER_SIZE = 28;
const PLAYER_SPEED = 240; // px per second

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface RoomZone {
  id: Exclude<RoomId, 'corkboard'>;
  label: string;
  bounds: Rect;
  hotspot: { x: number; y: number; radius: number };
}

export const ROOM_ZONES: RoomZone[] = [
  {
    id: 'intro',
    label: 'Coffee & Intro',
    bounds: { x: 36, y: 20, w: 274, h: 245 },
    hotspot: { x: 173, y: 145, radius: 105 },
  },
  {
    id: 'projects',
    label: 'Command Center',
    bounds: { x: 332, y: 20, w: 380, h: 245 },
    hotspot: { x: 522, y: 145, radius: 120 },
  },
  {
    id: 'skills',
    label: 'The Tech Lab',
    bounds: { x: 734, y: 20, w: 350, h: 245 },
    hotspot: { x: 909, y: 145, radius: 115 },
  },
  {
    id: 'experiments',
    label: 'Side Quests Nook',
    bounds: { x: 36, y: 335, w: 256, h: 225 },
    hotspot: { x: 164, y: 450, radius: 100 },
  },
  {
    id: 'experience',
    label: 'The Timeline Room',
    bounds: { x: 314, y: 335, w: 424, h: 225 },
    hotspot: { x: 526, y: 450, radius: 125 },
  },
  {
    id: 'contact',
    label: 'Comms Booth',
    bounds: { x: 760, y: 335, w: 324, h: 225 },
    hotspot: { x: 922, y: 450, radius: 110 },
  },
];

// Wall segments with doorway gaps so the player walks cleanly through doors
const WALL_COLLIDERS: Rect[] = [
  // Outer boundary
  { x: 0, y: 0, w: FLOOR_WIDTH, h: 16 },
  { x: 0, y: FLOOR_HEIGHT - 16, w: FLOOR_WIDTH, h: 16 },
  { x: 0, y: 0, w: 16, h: FLOOR_HEIGHT },
  { x: FLOOR_WIDTH - 16, y: 0, w: 16, h: FLOOR_HEIGHT },

  // Room 1 (Intro): x 36..310, y 20..265, door at x 138..208
  { x: 36, y: 257, w: 102, h: 10 },
  { x: 208, y: 257, w: 102, h: 10 },
  { x: 306, y: 20, w: 10, h: 245 },

  // Room 2 (Projects): x 332..712, y 20..265, door at x 487..557
  { x: 328, y: 20, w: 10, h: 245 },
  { x: 332, y: 257, w: 155, h: 10 },
  { x: 557, y: 257, w: 155, h: 10 },
  { x: 708, y: 20, w: 10, h: 245 },

  // Room 3 (Skills): x 734..1084, y 20..265, door at x 874..944
  { x: 730, y: 20, w: 10, h: 245 },
  { x: 734, y: 257, w: 140, h: 10 },
  { x: 944, y: 257, w: 140, h: 10 },

  // Room 4 (Experiments): x 36..292, y 335..560, door at x 129..199
  { x: 36, y: 333, w: 93, h: 10 },
  { x: 199, y: 333, w: 93, h: 10 },
  { x: 288, y: 335, w: 10, h: 225 },

  // Room 5 (Experience): x 314..738, y 335..560, door at x 491..561
  { x: 310, y: 335, w: 10, h: 225 },
  { x: 314, y: 333, w: 177, h: 10 },
  { x: 561, y: 333, w: 177, h: 10 },
  { x: 734, y: 335, w: 10, h: 225 },

  // Room 6 (Contact): x 760..1084, y 335..560, door at x 887..957
  { x: 756, y: 335, w: 10, h: 225 },
  { x: 760, y: 333, w: 127, h: 10 },
  { x: 957, y: 333, w: 127, h: 10 },
];

function intersects(a: Rect, b: Rect): boolean {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function collidesWithWalls(x: number, y: number): boolean {
  const half = PLAYER_SIZE / 2;
  const playerRect: Rect = {
    x: x - half,
    y: y - half,
    w: PLAYER_SIZE,
    h: PLAYER_SIZE,
  };
  return WALL_COLLIDERS.some((wall) => intersects(playerRect, wall));
}

export type Direction = 'up' | 'down' | 'left' | 'right';

interface UsePlayerMovementOptions {
  paused: boolean;
  onInspect: (roomId: RoomId) => void;
}

export function usePlayerMovement({ paused, onInspect }: UsePlayerMovementOptions) {
  const [pos, setPos] = useState({ x: 490, y: 298 });
  const [isMoving, setIsMoving] = useState(false);
  const [direction, setDirection] = useState<Direction>('down');
  const [nearbyRoom, setNearbyRoom] = useState<RoomZone | null>(null);
  const [currentRoomLabel, setCurrentRoomLabel] = useState<string>('Main Hallway');

  const keysRef = useRef<Set<string>>(new Set());
  const posRef = useRef(pos);
  posRef.current = pos;

  const nearbyRoomRef = useRef(nearbyRoom);
  nearbyRoomRef.current = nearbyRoom;

  const updateRoomAwareness = useCallback((x: number, y: number) => {
    const inside = ROOM_ZONES.find(
      (r) =>
        x >= r.bounds.x &&
        x <= r.bounds.x + r.bounds.w &&
        y >= r.bounds.y &&
        y <= r.bounds.y + r.bounds.h
    );
    setCurrentRoomLabel(inside ? inside.label : 'Main Hallway');

    let closest: RoomZone | null = null;
    let bestDist = Infinity;
    for (const room of ROOM_ZONES) {
      const dx = x - room.hotspot.x;
      const dy = y - room.hotspot.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= room.hotspot.radius && dist < bestDist) {
        bestDist = dist;
        closest = room;
      }
    }
    setNearbyRoom(closest);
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
    isMoving,
    direction,
    nearbyRoom,
    currentRoomLabel,
    teleportToRoom,
    setVirtualKey,
  };
}
