import React, { useEffect, useState } from 'react';
import type { SpriteSheetSpec } from './spriteSheets';

interface AnimatedSpriteProps {
  sheet: SpriteSheetSpec;
  flipX?: boolean;
  scale?: number;
  loop?: boolean;
  onComplete?: () => void;
  className?: string;
}

export const AnimatedSprite: React.FC<AnimatedSpriteProps> = ({
  sheet,
  flipX = false,
  scale = 1,
  loop = true,
  onComplete,
  className = '',
}) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    setFrame(0);
    if (sheet.frameCount <= 1) return;

    const id = window.setInterval(() => {
      setFrame((prev) => {
        const next = prev + 1;
        if (next >= sheet.frameCount) {
          if (!loop) {
            window.clearInterval(id);
            onComplete?.();
            return prev;
          }
          return 0;
        }
        return next;
      });
    }, sheet.frameDurationMs);

    return () => window.clearInterval(id);
  }, [sheet, loop, onComplete]);

  const col = frame % sheet.cols;
  const row = Math.floor(frame / sheet.cols);

  return (
    <div
      className={className}
      style={{
        width: sheet.frameWidth,
        height: sheet.frameHeight,
        backgroundImage: `url("${sheet.url}")`,
        backgroundPosition: `-${col * sheet.frameWidth}px -${row * sheet.frameHeight}px`,
        backgroundSize: `${sheet.cols * sheet.frameWidth}px ${sheet.rows * sheet.frameHeight}px`,
        backgroundRepeat: 'no-repeat',
        imageRendering: 'pixelated',
        transform: `scale(${flipX ? -scale : scale}, ${scale})`,
        transformOrigin: 'center bottom',
      }}
    />
  );
};
