import React, { useEffect, useRef } from 'react';
import groundTilesUrl from '../16x16 TopDown Nature/4_Seasons_Ground_Tiles.png';
import treesUrl from '../16x16 TopDown Nature/4_Seasons_Trees.png';
import { SEASONS, type SeasonKey } from '../data/seasons';
import './GrassBackground.css';

const PPU = 16; // Pixels Per Unit = 16x16
const GROUND_SCALE = 3; // 48px per 16x16 ground tile
const TILE_PX = PPU * GROUND_SCALE;
const TREE_SCALE = 2; // 64x96px per 32x48 (2x3 PPU) tree sprite

// Deterministic pseudo-random helper so tile decorations stay stable
function hashTile(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

interface GrassBackgroundProps {
  season: SeasonKey;
  children: React.ReactNode;
}

export default function GrassBackground({ season, children }: GrassBackgroundProps) {
  const worldRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const worldEl = worldRef.current;
    const canvas = canvasRef.current;
    if (!worldEl || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    const groundImg = new Image();
    const treesImg = new Image();
    let loadedCount = 0;

    const activeSeason = SEASONS.find((s) => s.key === season) ?? SEASONS[0];

    const renderScene = () => {
      if (cancelled || loadedCount < 2) return;

      const width = worldEl.clientWidth;
      const height = worldEl.clientHeight;
      if (width === 0 || height === 0) return;

      canvas.width = width;
      canvas.height = height;
      ctx.imageSmoothingEnabled = false;

      const bandY = activeSeason.groundBand * (3 * PPU);
      const cols = Math.ceil(width / TILE_PX) + 1;
      const rows = Math.ceil(height / TILE_PX) + 1;

      // 1. Tile 16x16 ground (pure grass at col 5, plus tufts/flowers/rocks in cols 6..8)
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const rnd = hashTile(c, r);
          let srcCol = 5;
          let srcRow = 0;

          if (rnd > 0.88) {
            srcCol = 6 + (Math.floor(rnd * 100) % 3);
            srcRow = 0;
          } else if (rnd > 0.84) {
            srcCol = 6 + (Math.floor(rnd * 100) % 3);
            srcRow = 2;
          }

          ctx.drawImage(
            groundImg,
            srcCol * PPU,
            bandY + srcRow * PPU,
            PPU,
            PPU,
            c * TILE_PX,
            r * TILE_PX,
            TILE_PX,
            TILE_PX
          );
        }
      }

      // 2. Draw smaller (64x96px) season trees in natural, organic clusters around the studio clearing
      const treeSrcX = activeSeason.treeIndex * (2 * PPU);
      const treeW = 2 * PPU * TREE_SCALE; // 64px
      const treeH = 3 * PPU * TREE_SCALE; // 96px

      const treePositions: { x: number; y: number }[] = [];
      const studioWidth = Math.min(1160, width);
      const sideSpace = Math.max(0, (width - studioWidth) / 2);

      // Organic side groves (left & right margins outside the main floorplan)
      if (sideSpace > 24) {
        const groveRows = Math.ceil(height / 85);
        for (let i = 0; i < groveRows; i++) {
          const jxL = hashTile(i, 11);
          const jyL = hashTile(i, 23);
          const jxR = hashTile(i, 37);
          const jyR = hashTile(i, 51);

          // Left side cluster (1-2 staggered trees with organic jitter)
          const baseY = i * 82 + jyL * 32 - 10;
          const xL1 = Math.max(-10, sideSpace - treeW - 6 - jxL * Math.min(70, sideSpace * 0.55));
          treePositions.push({ x: xL1, y: baseY });

          if (sideSpace > 110 && jxL > 0.32) {
            const xL2 = Math.max(-14, xL1 - 44 - jyL * 36);
            treePositions.push({ x: xL2, y: baseY + 26 - jxL * 18 });
          }

          // Right side cluster
          const baseYR = i * 82 + jyR * 32 - 10;
          const xR1 = Math.min(
            width - treeW + 10,
            width - sideSpace + 6 + jxR * Math.min(70, sideSpace * 0.55)
          );
          treePositions.push({ x: xR1, y: baseYR });

          if (sideSpace > 110 && jxR > 0.32) {
            const xR2 = Math.min(width - treeW + 14, xR1 + 44 + jyR * 36);
            treePositions.push({ x: xR2, y: baseYR + 24 - jxR * 18 });
          }
        }
      }

      // Natural corner & bottom-edge clusters (non-uniform spacing, skipping center footer pills)
      const bottomClusters = [
        { x: 0.04, yOff: 12 },
        { x: 0.09, yOff: -14 },
        { x: 0.16, yOff: 18 },
        { x: 0.25, yOff: 6 },
        { x: 0.72, yOff: 10 },
        { x: 0.81, yOff: -12 },
        { x: 0.88, yOff: 16 },
        { x: 0.94, yOff: 4 },
      ];
      bottomClusters.forEach((pt, idx) => {
        const jx = (hashTile(idx, 71) - 0.5) * 26;
        const jy = (hashTile(idx, 89) - 0.5) * 14;
        treePositions.push({
          x: pt.x * width - treeW / 2 + jx,
          y: height - treeH + pt.yOff + jy,
        });
      });

      // Sort by Y so lower trees naturally overlap upper trees
      treePositions.sort((a, b) => a.y - b.y);

      for (const pos of treePositions) {
        ctx.drawImage(
          treesImg,
          treeSrcX,
          0,
          2 * PPU,
          3 * PPU,
          Math.round(pos.x),
          Math.round(pos.y),
          treeW,
          treeH
        );
      }
    };

    const onAssetLoad = () => {
      loadedCount += 1;
      renderScene();
    };

    groundImg.onload = onAssetLoad;
    treesImg.onload = onAssetLoad;
    groundImg.src = groundTilesUrl;
    treesImg.src = treesUrl;

    const observer = new ResizeObserver(renderScene);
    observer.observe(worldEl);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [season]);

  const currentSeasonMeta = SEASONS.find((s) => s.key === season) ?? SEASONS[0];

  return (
    <div
      ref={worldRef}
      style={{ backgroundColor: currentSeasonMeta.fallbackBg }}
      className="grass-world"
    >
      <canvas ref={canvasRef} className="grass-canvas" aria-hidden="true" />

      <div className="grass-content">{children}</div>
    </div>
  );
}
