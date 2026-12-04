import React from 'react';
import { PORTFOLIO_DATA, type RoomId } from '../../data/portfolioData';
import { SEASONS, type SeasonKey } from '../../game/config/seasons';
import { PLAYER_SPRITES } from '../../game/sprites/spriteSheets';

interface HeaderWallProps {
  season: SeasonKey;
  onSeasonChange: (season: SeasonKey) => void;
  onOpenSection: (id: RoomId) => void;
}

function ShelfPlants({ count = 3 }: { count?: number }) {
  return (
    <div className="hidden sm:flex flex-col items-center">
      <div className="flex items-end gap-2 px-2">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="flex gap-0.5">
              <span className="h-2.5 w-1.5 rounded-t-full bg-emerald-400 border border-stone-900 -rotate-12" />
              <span className="h-3 w-1.5 rounded-t-full bg-emerald-500 border border-stone-900" />
              <span className="h-2.5 w-1.5 rounded-t-full bg-emerald-400 border border-stone-900 rotate-12" />
            </div>
            <div className="h-2.5 w-3.5 bg-amber-700 border border-stone-900 rounded-b-sm" />
          </div>
        ))}
      </div>
      <div className="h-1.5 w-full bg-stone-900 rounded-full shadow-sm" />
    </div>
  );
}

export const HeaderWall: React.FC<HeaderWallProps> = ({
  season,
  onSeasonChange,
  onOpenSection,
}) => {
  return (
    <header className="relative w-full bg-brick-wall border-b-4 border-stone-900 px-4 py-4 sm:px-6">
      {/* Top string lights */}
      <div className="absolute inset-x-0 top-1.5 flex justify-between px-4 pointer-events-none">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full border border-stone-900 ${
              i % 2 === 0 ? 'bg-amber-300 shadow-[0_0_8px_#fcd34d]' : 'bg-orange-200'
            }`}
          />
        ))}
      </div>

      <div className="mx-auto mt-2 grid max-w-[1120px] grid-cols-1 items-center gap-4 md:grid-cols-12">
        {/* Left: Studio emblem & prompt */}
        <div className="flex items-center justify-between md:col-span-3 md:justify-start md:gap-4">
          <button
            type="button"
            onClick={() => onOpenSection('intro')}
            className="group flex flex-col items-center gap-1.5 rounded-xl bg-stone-900/25 px-3 py-2 transition hover:bg-stone-900/40 cursor-pointer"
          >
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border-2 border-stone-900 bg-amber-400 shadow-[3px_3px_0_#1c1917] transition group-hover:-translate-y-0.5">
              <div
                style={{
                  width: PLAYER_SPRITES.idle.frameWidth,
                  height: PLAYER_SPRITES.idle.frameHeight,
                  backgroundImage: `url("${PLAYER_SPRITES.idle.url}")`,
                  backgroundPosition: '0px 0px',
                  backgroundSize: `${PLAYER_SPRITES.idle.cols * PLAYER_SPRITES.idle.frameWidth}px ${PLAYER_SPRITES.idle.frameHeight}px`,
                  backgroundRepeat: 'no-repeat',
                  imageRendering: 'pixelated',
                  transform: 'scale(0.8)',
                }}
              />
            </div>
            <span className="rounded border border-stone-900 bg-amber-50 px-2 py-0.5 font-pixel text-[10px] text-stone-900 shadow-[2px_2px_0_#1c1917]">
              Abhishek&apos;s Studio
            </span>
          </button>
          <ShelfPlants count={3} />
        </div>

        {/* Center: Pinned Corkboard */}
        <div className="md:col-span-6">
          <button
            type="button"
            onClick={() => onOpenSection('corkboard')}
            className="group w-full text-left rounded-lg border-4 border-[#5c3a21] bg-[#c98f5b] p-2.5 shadow-[4px_4px_0_#1c1917] transition hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="rounded border-2 border-stone-900 bg-amber-100 px-2.5 py-0.5 font-pixel text-[11px] font-bold text-stone-900 shadow-[2px_2px_0_#1c1917]">
                Notice Board: {PORTFOLIO_DATA.owner.title}
              </span>
              <span className="font-pixel text-[10px] text-stone-900/80 group-hover:text-stone-900">
                Click to expand →
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PORTFOLIO_DATA.corkboardNotes.map((note) => (
                <div
                  key={note.title}
                  className={`${note.color} relative rounded-sm border border-stone-800/40 p-2 shadow-[2px_2px_0_rgba(0,0,0,0.22)]`}
                >
                  <span className="mx-auto mb-1 block h-1.5 w-1.5 rounded-full bg-rose-600" />
                  <p className="text-[10px] font-bold leading-tight text-stone-900">
                    {note.title}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[9px] leading-snug text-stone-700">
                    {note.body}
                  </p>
                </div>
              ))}
            </div>
          </button>
        </div>

        {/* Right: Neon Sign + Plants */}
        <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-4">
          <ShelfPlants count={2} />
          <div className="relative flex flex-col items-center rounded-xl border-2 border-stone-900 bg-stone-950/75 px-4 py-2.5 shadow-[4px_4px_0_#1c1917]">
            <span className="neon-sign font-display text-lg sm:text-xl font-bold tracking-wide text-pink-100 text-center leading-tight">
              {PORTFOLIO_DATA.owner.neonSign}
            </span>
            <span className="mt-1 font-pixel text-[9px] uppercase tracking-wider text-amber-200/80">
              Full-Stack Craft
            </span>
          </div>
        </div>
      </div>

      {/* Season Switcher */}
      <div className="mx-auto mt-3 flex max-w-[1120px] justify-center">
        <div className="flex flex-wrap items-center justify-center gap-1 rounded-full border-2 border-stone-900 bg-[#fffaf0]/95 px-2.5 py-1 shadow-[2px_2px_0_#1c1917]">
          <span className="px-1.5 font-pixel text-[9px] font-bold text-stone-700">
            Season (Auto):
          </span>
          {SEASONS.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => onSeasonChange(s.key)}
              className={`rounded-full px-2 py-0.5 font-pixel text-[9px] font-bold transition cursor-pointer ${
                season === s.key
                  ? 'border border-stone-900 bg-amber-300 text-stone-900 shadow-[1px_1px_0_#1c1917]'
                  : 'text-stone-700 hover:bg-stone-200/70'
              }`}
            >
              {s.emoji} {s.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
