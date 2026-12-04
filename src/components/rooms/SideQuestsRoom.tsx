import React from 'react';
import { BookOpen, ChevronRight, Github } from 'lucide-react';
import { CornerPlant, RoomCard } from './RoomPrimitives';

export const SideQuestsRoom: React.FC = () => {
  return (
    <div className="relative flex h-full w-full flex-col justify-center gap-2.5 px-1 pt-2">
      {/* Row 1: Open Source Contributions */}
      <RoomCard
        variant="light"
        className="flex items-center justify-between gap-2 px-2.5 py-2 transition group-hover:border-stone-900"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-stone-900 bg-stone-900 text-white">
            <Github className="h-4 w-4" />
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
        className="flex items-center justify-between gap-2 px-2.5 py-2 transition group-hover:border-stone-900"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-stone-900 bg-violet-100 text-violet-700">
            <BookOpen className="h-4 w-4" />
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

      <CornerPlant className="absolute bottom-0 left-0" />
      <CornerPlant className="absolute bottom-0 right-0" />
    </div>
  );
};
