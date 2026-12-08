import React from 'react';
import { PORTFOLIO_DATA, type RoomId } from '../../data/portfolioData';
import { CornerPlant, PixelActionButton, RoomCard } from './RoomPrimitives';

interface ProjectsRoomProps {
  onOpenSection?: (id: RoomId) => void;
}

export const ProjectsRoom: React.FC<ProjectsRoomProps> = ({ onOpenSection }) => {
  const projectSummary = PORTFOLIO_DATA.projects
    .slice(0, 3)
    .map((p) => p.title.split(' ')[0])
    .join(' · ');

  return (
    <div className="relative flex h-full w-full items-start justify-center px-4 pt-1">
      {/* Subtle decorative sparkles */}
      <span className="pointer-events-none absolute left-3 top-2 text-xs text-amber-400">✦</span>
      <span className="pointer-events-none absolute right-3 top-2 text-xs text-amber-400">✦</span>

      <div className="grid w-full grid-cols-2 gap-3">
        {/* Left Card: Featured Projects */}
        <RoomCard
          variant="dark"
          className="flex flex-col items-center justify-between px-3 py-2.5 text-center transition hover:border-amber-400"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-stone-900 bg-amber-400 p-1.5 shadow-[0_2px_0_#141418]">
            <img
              src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f4c2.svg"
              alt="Featured Projects"
              loading="lazy"
              className="h-6 w-6 object-contain"
            />
          </div>
          <div className="mt-1.5">
            <h3 className="font-display text-xs font-bold text-white">Featured Projects</h3>
            <p className="mt-0.5 line-clamp-2 max-w-[140px] text-[9px] leading-tight text-stone-300">
              {projectSummary}
            </p>
          </div>
          <PixelActionButton variant="emerald" className="mt-2">
            Explore →
          </PixelActionButton>
        </RoomCard>

        {/* Right Card: Open Source */}
        <div
          onClick={(e) => {
            if (onOpenSection) {
              e.stopPropagation();
              onOpenSection('experiments');
            }
          }}
          className="contents"
        >
          <RoomCard
            variant="dark"
            className="flex flex-col items-center justify-between px-3 py-2.5 text-center transition hover:border-emerald-400"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-stone-900 bg-stone-100 p-1.5 shadow-[0_2px_0_#141418]">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                alt="Open Source"
                loading="lazy"
                className="h-6 w-6 object-contain"
              />
            </div>
            <div className="mt-1.5">
              <h3 className="font-display text-xs font-bold text-white">Open Source</h3>
              <p className="mt-0.5 text-[9px] leading-tight text-stone-300">
                Contributions · PRs · Community
              </p>
            </div>
            <PixelActionButton variant="emerald" className="mt-2">
              Explore →
            </PixelActionButton>
          </RoomCard>
        </div>
      </div>

      <CornerPlant className="absolute -bottom-1 -left-1 scale-75 origin-bottom-left" />
      <CornerPlant className="absolute -bottom-1 -right-1 scale-75 origin-bottom-right" />
    </div>
  );
};
