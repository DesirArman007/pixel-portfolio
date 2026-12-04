import React from 'react';
import { FolderCode, Github } from 'lucide-react';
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
    <div className="relative flex h-full w-full items-center justify-center px-2">
      {/* Subtle decorative sparkles */}
      <span className="pointer-events-none absolute left-4 top-4 text-xs text-amber-400">✦</span>
      <span className="pointer-events-none absolute right-4 top-4 text-xs text-amber-400">✦</span>

      <div className="grid w-full grid-cols-2 gap-3 pt-1">
        {/* Left Card: Featured Projects */}
        <RoomCard
          variant="dark"
          className="flex flex-col items-center justify-between p-3 text-center transition hover:border-amber-400"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-stone-900 bg-amber-400 text-stone-900 shadow-[0_2px_0_#141418]">
            <FolderCode className="h-5 w-5" />
          </div>
          <div className="mt-2">
            <h3 className="font-display text-xs font-bold text-white">Featured Projects</h3>
            <p className="mt-0.5 truncate max-w-[150px] text-[9px] text-stone-300">
              {projectSummary}
            </p>
          </div>
          <PixelActionButton variant="emerald" className="mt-2.5">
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
            className="flex flex-col items-center justify-between p-3 text-center transition hover:border-emerald-400"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-stone-900 bg-stone-100 text-stone-900 shadow-[0_2px_0_#141418]">
              <Github className="h-5 w-5" />
            </div>
            <div className="mt-2">
              <h3 className="font-display text-xs font-bold text-white">Open Source</h3>
              <p className="mt-0.5 text-[9px] text-stone-300">
                Contributions · PRs · Community
              </p>
            </div>
            <PixelActionButton variant="emerald" className="mt-2.5">
              Explore →
            </PixelActionButton>
          </RoomCard>
        </div>
      </div>

      <CornerPlant className="absolute bottom-0 left-0" />
      <CornerPlant className="absolute bottom-0 right-0" />
    </div>
  );
};
