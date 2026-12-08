import type { RoomId } from '../../data/portfolioData';

export const PPU = 16; // Pixels Per Unit = 16x16
export const FLOOR_WIDTH = 1120;
export const FLOOR_HEIGHT = 580;
export const PLAYER_SIZE = 28;
export const PLAYER_COLLIDER_WIDTH = 42;
export const PLAYER_COLLIDER_HEIGHT = 12;
export const PLAYER_COLLIDER_OFFSET_Y = 23;
export const PLAYER_SPEED = 240; // px per second

export interface Rect {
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
    label: 'Side Quests',
    bounds: { x: 36, y: 335, w: 256, h: 225 },
    hotspot: { x: 164, y: 450, radius: 100 },
  },
  {
    id: 'experience',
    label: 'Timeline Room',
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

export const ROOM_BY_ID = Object.fromEntries(
  ROOM_ZONES.map((zone) => [zone.id, zone])
) as Record<RoomZone['id'], RoomZone>;

// Wall colliders with doorway gaps facing the central hallway
export const WALL_COLLIDERS: Rect[] = [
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
