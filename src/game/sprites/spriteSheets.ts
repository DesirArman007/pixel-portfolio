import idleSheetUrl from '../../assets/characters/player/idle.png';
import fromIdleSheetUrl from '../../assets/characters/player/from-idle.png';
import walkSheetUrl from '../../assets/characters/player/walk.png';
import groundTilesUrl from '../../assets/nature/ground-tiles.png';
import treesUrl from '../../assets/nature/trees.png';

export interface SpriteSheetSpec {
  url: string;
  frameWidth: number;
  frameHeight: number;
  cols: number;
  rows: number;
  frameCount: number;
  frameDurationMs: number;
}

export const PLAYER_SPRITES = {
  idle: {
    url: idleSheetUrl,
    frameWidth: 46,
    frameHeight: 55,
    cols: 10,
    rows: 1,
    frameCount: 10,
    frameDurationMs: 110,
  },
  fromIdle: {
    url: fromIdleSheetUrl,
    frameWidth: 45,
    frameHeight: 58,
    cols: 2,
    rows: 1,
    frameCount: 2,
    frameDurationMs: 45,
  },
  walk: {
    url: walkSheetUrl,
    frameWidth: 45,
    frameHeight: 58,
    cols: 4,
    rows: 6,
    frameCount: 24,
    frameDurationMs: 45,
  },
} satisfies Record<string, SpriteSheetSpec>;

export const NATURE_TILES = {
  groundTilesUrl,
  treesUrl,
};
