import {
  PLAYER_COLLIDER_HEIGHT,
  PLAYER_COLLIDER_OFFSET_Y,
  PLAYER_COLLIDER_WIDTH,
  PLAYER_SIZE,
  ROOM_ZONES,
  WALL_COLLIDERS,
  type Rect,
  type RoomZone,
} from '../config/worldConfig';

export function rectsIntersect(a: Rect, b: Rect): boolean {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

export function collidesWithWalls(
  x: number,
  y: number,
  size = PLAYER_SIZE,
  colliders: Rect[] = WALL_COLLIDERS
): boolean {
  const half = size / 2;
  const entityRect: Rect = {
    x: x - half,
    y: y - half,
    w: size,
    h: size,
  };
  return colliders.some((wall) => rectsIntersect(entityRect, wall));
}

export function collidesWithPlayerWalls(
  x: number,
  y: number,
  colliders: Rect[] = WALL_COLLIDERS
): boolean {
  const entityRect: Rect = {
    x: x - PLAYER_COLLIDER_WIDTH / 2,
    y: y + PLAYER_COLLIDER_OFFSET_Y - PLAYER_COLLIDER_HEIGHT / 2,
    w: PLAYER_COLLIDER_WIDTH,
    h: PLAYER_COLLIDER_HEIGHT,
  };
  return colliders.some((wall) => rectsIntersect(entityRect, wall));
}

export function findNearestHotspot(
  x: number,
  y: number,
  zones: RoomZone[] = ROOM_ZONES
): RoomZone | null {
  let closest: RoomZone | null = null;
  let bestDist = Infinity;

  for (const room of zones) {
    const dist = Math.hypot(x - room.hotspot.x, y - room.hotspot.y);
    if (dist <= room.hotspot.radius && dist < bestDist) {
      bestDist = dist;
      closest = room;
    }
  }
  return closest;
}
