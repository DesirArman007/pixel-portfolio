import React from 'react';
import { CornerPlant, PixelActionButton, RoomCard } from './RoomPrimitives';

const TECH_BADGES = [
  { label: 'TS', bg: 'bg-sky-100 text-sky-700 border-sky-300' },
  { label: 'Go', bg: 'bg-cyan-100 text-cyan-800 border-cyan-300' },
  { label: 'Node', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  { label: 'Next', bg: 'bg-stone-900 text-white border-stone-700' },
  { label: 'Docker', bg: 'bg-blue-100 text-blue-700 border-blue-300' },
  { label: 'K8s', bg: 'bg-indigo-100 text-indigo-700 border-indigo-300' },
  { label: 'Azure', bg: 'bg-sky-200 text-sky-900 border-sky-400' },
  { label: 'Redis', bg: 'bg-rose-100 text-rose-700 border-rose-300' },
];

export const TechLabRoom: React.FC = () => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-3">
      {/* Left mini monitor desk */}
      <div className="pointer-events-none absolute left-1 top-14 flex flex-col items-center">
        <div className="h-7 w-9 rounded-sm border-2 border-stone-900 bg-stone-800 p-0.5">
          <div className="h-full w-full rounded-[1px] bg-emerald-400/80" />
        </div>
        <div className="h-4 w-11 rounded-sm border-2 border-stone-900 bg-[#9e6237]" />
      </div>

      {/* Right server rack */}
      <div className="pointer-events-none absolute right-0.5 top-4 flex h-28 w-5 flex-col justify-around rounded border-2 border-stone-900 bg-slate-800 p-1">
        {[1, 2, 3, 4, 5].map((slot) => (
          <div key={slot} className="flex items-center justify-between">
            <span className="h-1 w-2 bg-slate-500" />
            <span className="h-1 w-1 rounded-full bg-emerald-400" />
          </div>
        ))}
      </div>

      {/* Center Tech Stack Board */}
      <RoomCard variant="light" className="w-[74%] p-2.5">
        <div className="grid grid-cols-4 gap-1.5">
          {TECH_BADGES.map((badge) => (
            <div
              key={badge.label}
              className={`flex h-9 items-center justify-center rounded-lg border font-pixel text-[9px] font-bold shadow-[0_1px_0_rgba(0,0,0,0.1)] ${badge.bg}`}
            >
              {badge.label}
            </div>
          ))}
        </div>
      </RoomCard>

      {/* CTA Button */}
      <PixelActionButton variant="amber" className="mt-2.5">
        Explore My Skills →
      </PixelActionButton>

      <CornerPlant className="absolute bottom-0 left-0" />
      <CornerPlant className="absolute bottom-0 right-0" />
    </div>
  );
};
