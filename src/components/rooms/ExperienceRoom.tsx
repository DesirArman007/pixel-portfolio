import React from 'react';
import { CornerPlant, PixelActionButton } from './RoomPrimitives';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

const TIMELINE_NODES = [
  ...PORTFOLIO_DATA.education.map((education) => ({
    label: education.title,
    sub: education.subtitle,
    image: 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f393.svg',
    bg: 'bg-sky-100',
  })),
  {
    label: 'Freelance',
    sub: 'TAQA & GoTechy',
    image: 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f4bb.svg',
    bg: 'bg-indigo-100',
  },
  {
    label: 'Backend Intern',
    sub: '@ Tensorik',
    image: 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f4bc.svg',
    bg: 'bg-amber-100',
  },
  {
    label: 'Open to',
    sub: 'Exciting Roles!',
    image: 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f680.svg',
    bg: 'bg-rose-100',
  },
];

export const ExperienceRoom: React.FC = () => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-4 pt-2">
      {/* Horizontal Connected Timeline */}
      <div className="relative flex w-full items-start justify-between">
        {/* Connecting emerald track */}
        <div className="pointer-events-none absolute left-8 right-8 top-6 h-1 rounded-full bg-emerald-600" />

        {TIMELINE_NODES.map((node) => (
          <div key={node.label} className="relative z-10 flex flex-1 flex-col items-center text-center">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full border-2 border-stone-900 p-2 shadow-[0_2px_0_#1c1917] ${node.bg}`}
            >
              <img
                src={node.image}
                alt={node.label}
                loading="lazy"
                className="h-7 w-7 object-contain"
              />
            </div>
            <span className="mt-1.5 font-display text-[10px] font-bold leading-tight text-stone-900">
              {node.label}
            </span>
            <span className="text-[8px] font-medium text-stone-600">{node.sub}</span>
          </div>
        ))}
      </div>

      <PixelActionButton variant="amber" className="mt-3">
        View Full Journey →
      </PixelActionButton>

      <CornerPlant className="absolute bottom-0 left-0" />
      <CornerPlant className="absolute bottom-0 right-0" />
    </div>
  );
};
