import React from 'react';
import { ChevronRight } from 'lucide-react';
import { CornerPlant, RoomCard } from './RoomPrimitives';

export const SideQuestsRoom: React.FC = () => {
  return (
    <div className="relative flex h-full w-full flex-col justify-start gap-2 px-1 pt-2">
      {/* Row 1: Open Source Contributions */}
      <RoomCard
        variant="light"
        className="flex items-center justify-between gap-2 px-2.5 py-1.5 transition group-hover:border-stone-900"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-stone-900 bg-white p-1">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
              alt="GitHub"
              loading="lazy"
              className="h-5 w-5 object-contain"
            />
          </div>
          <div className="min-w-0">
            <h3 className="truncate font-display text-[11px] font-bold text-stone-900">
              Open Source PRs
            </h3>
            <p className="truncate text-[9px] text-stone-600">
              oxynote &amp; gke-labs merged PRs
            </p>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-stone-500" />
      </RoomCard>

      {/* Row 2: Infra & Middleware Labs */}
      <RoomCard
        variant="light"
        className="flex items-center justify-between gap-2 px-2.5 py-1.5 transition group-hover:border-stone-900"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-stone-900 bg-violet-100 p-1">
            <img
              src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f4d6.svg"
              alt="Notes"
              loading="lazy"
              className="h-5 w-5 object-contain"
            />
          </div>
          <div className="min-w-0">
            <h3 className="truncate font-display text-[11px] font-bold text-stone-900">
              Infra &amp; Code Notes
            </h3>
            <p className="truncate text-[9px] text-stone-600">
              Redis Lua, K8s &amp; SSR fixes
            </p>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-stone-500" />
      </RoomCard>

      <CornerPlant className="absolute -bottom-1 left-0 scale-90 origin-bottom-left" />
      <CornerPlant className="absolute -bottom-1 right-0 scale-90 origin-bottom-right" />
    </div>
  );
};
