import React from 'react';
import { CornerPlant, PixelActionButton, RoomCard } from './RoomPrimitives';

const TECH_BADGES = [
  {
    label: 'TypeScript',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    bg: 'bg-sky-50 border-sky-200',
  },
  {
    label: 'Go',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
    bg: 'bg-cyan-50 border-cyan-200',
  },
  {
    label: 'Node.js',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    bg: 'bg-emerald-50 border-emerald-200',
  },
  {
    label: 'Next.js',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    bg: 'bg-stone-100 border-stone-300',
  },
  {
    label: 'Docker',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    bg: 'bg-blue-50 border-blue-200',
  },
  {
    label: 'Kubernetes',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',
    bg: 'bg-indigo-50 border-indigo-200',
  },
  {
    label: 'Azure',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
    bg: 'bg-sky-50 border-sky-300',
  },
  {
    label: 'Redis',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
    bg: 'bg-rose-50 border-rose-200',
  },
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
              title={badge.label}
              className={`flex h-9 items-center justify-center rounded-lg border p-1.5 shadow-[0_1px_0_rgba(0,0,0,0.1)] ${badge.bg}`}
            >
              <img
                src={badge.logo}
                alt={badge.label}
                loading="lazy"
                className="h-6 w-6 object-contain"
              />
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
