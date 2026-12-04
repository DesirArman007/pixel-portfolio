import React from 'react';
import type { EnergyBlastEntity } from '../engine/usePlayerMovement';

interface EnergyBlastProps {
  blast: EnergyBlastEntity;
}

export const EnergyBlast: React.FC<EnergyBlastProps> = ({ blast }) => {
  const angle = Math.atan2(blast.vy, blast.vx) * (180 / Math.PI);

  return (
    <div
      style={{
        left: blast.x,
        top: blast.y,
        transform: `translate(-50%, -50%) rotate(${angle}deg)`,
      }}
      className="pointer-events-none absolute z-30 flex items-center"
    >
      {/* Trailing energy tail */}
      <div className="h-2 w-4 -mr-1 rounded-l-full bg-gradient-to-r from-transparent via-sky-400/80 to-cyan-300 blur-[0.5px]" />
      {/* Pixel energy core */}
      <div className="relative flex h-4 w-4 items-center justify-center rounded-full border border-sky-900 bg-sky-400 shadow-[0_0_12px_#38bdf8,0_0_22px_#0284c7]">
        <div className="h-2 w-2 rounded-full bg-sky-50" />
      </div>
    </div>
  );
};
