import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Github } from 'lucide-react';
import { PORTFOLIO_DATA, type RoomId } from '../../data/portfolioData';
import { getSeasonFromMonth, SEASONS, type SeasonKey } from '../../game/config/seasons';
import { PLAYER_SPRITES } from '../../game/sprites/spriteSheets';
import { CornerPlant } from '../rooms/RoomPrimitives';

interface HeaderWallProps {
  season: SeasonKey;
  onSeasonChange: (season: SeasonKey) => void;
  onOpenSection: (id: RoomId) => void;
}

function ShelfPlants({ count = 3 }: { count?: number }) {
  return (
    <div className="hidden sm:flex flex-col items-center">
      <div className="flex items-end gap-1 px-2 -mb-1">
        {Array.from({ length: count }).map((_, idx) => (
          <CornerPlant key={idx} className="scale-75 origin-bottom" />
        ))}
      </div>
      <div className="h-2 w-full rounded-sm border-2 border-stone-900 bg-[#5c3a21] shadow-[0_2px_0_#1c1917]" />
    </div>
  );
}

export const HeaderWall: React.FC<HeaderWallProps> = ({
  season,
  onSeasonChange,
  onOpenSection,
}) => {
  const [seasonOpen, setSeasonOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const autoSeason = getSeasonFromMonth();
  const activeSeason = SEASONS.find((s) => s.key === season) ?? SEASONS[0];

  useEffect(() => {
    if (!seasonOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSeasonOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSeasonOpen(false);
    };
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [seasonOpen]);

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

      <div className="mx-auto mt-2 grid max-w-[1240px] grid-cols-1 items-center gap-4 md:grid-cols-12">
        {/* Left: Studio emblem & prompt */}
        <div className="flex items-center justify-between md:col-span-3 md:justify-start md:gap-3">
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
            className="group w-full text-left rounded-xl border-4 border-[#5c3a21] bg-[#c98f5b] bg-[radial-gradient(rgba(92,58,33,0.18)_1px,transparent_1px)] [background-size:10px_10px] p-3 shadow-[4px_4px_0_#1c1917,inset_0_2px_0_rgba(255,255,255,0.2)] transition hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="rounded-md border-2 border-stone-900 bg-amber-100 px-2.5 py-0.5 font-pixel text-[10px] font-bold text-stone-900 shadow-[2px_2px_0_#1c1917]">
                📌 Notice Board · {PORTFOLIO_DATA.owner.title}
              </span>
              <span className="rounded-full border border-stone-900/40 bg-amber-50/70 px-2 py-0.5 font-pixel text-[9px] font-bold text-stone-900 transition group-hover:bg-amber-200">
                Expand →
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PORTFOLIO_DATA.corkboardNotes.map((note, idx) => {
                const tilt =
                  idx === 0
                    ? '-rotate-1'
                    : idx === 1
                    ? 'rotate-1'
                    : idx === 2
                    ? '-rotate-1'
                    : 'rotate-1';
                return (
                  <div
                    key={note.title}
                    className={`${note.color} ${tilt} relative rounded-sm border border-stone-900/30 p-2.5 shadow-[2px_3px_0_rgba(28,25,23,0.28)] transition duration-150 group-hover:rotate-0`}
                  >
                    {/* 3D Pushpin */}
                    <span className="mx-auto mb-1.5 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-rose-950 bg-rose-500 shadow-[0_1px_1px_rgba(0,0,0,0.45)]">
                      <span className="h-0.5 w-0.5 rounded-full bg-rose-100" />
                    </span>
                    <p className="font-display text-[10.5px] font-bold leading-tight text-stone-900">
                      {note.title}
                    </p>
                    <p className="mt-1 text-[9.5px] leading-snug text-stone-700">
                      {note.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </button>
        </div>

        {/* Right: Neon Sign + Plants + Season Dropdown */}
        <div className="flex flex-col items-end gap-2 md:col-span-3">
          <div className="flex w-full items-center justify-between md:justify-end md:gap-3">
            <ShelfPlants count={2} />
            <div
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                backgroundSize: '12px 12px',
              }}
              className="relative flex flex-col items-center rounded-xl border-2 border-pink-400/80 bg-[#17121b] px-4 py-2 shadow-[0_0_16px_rgba(244,114,182,0.4),4px_4px_0_#1c1917]"
            >
              <span className="neon-sign font-display text-lg sm:text-xl font-bold tracking-wide text-pink-100 text-center leading-tight">
                {PORTFOLIO_DATA.owner.neonSign}
              </span>
              <span className="mt-1 font-display text-[11px] font-semibold uppercase tracking-widest text-amber-200">
                Full-Stack Craft
              </span>
            </div>
          </div>

          {/* Upgraded Season Dropdown on Right Side */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/DesirArman007/pixel-portfolio"
              target="_blank"
              rel="noreferrer"
              aria-label="View GitHub repository"
              title="View GitHub repository"
              className="hidden h-9 w-9 items-center justify-center rounded-xl border-2 border-stone-900 bg-[#fffaf0] text-stone-900 shadow-[3px_3px_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-amber-50 sm:inline-flex"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <div ref={dropdownRef} className="relative z-40">
              <button
                type="button"
                onClick={() => setSeasonOpen((prev) => !prev)}
                aria-expanded={seasonOpen}
                aria-haspopup="listbox"
                className="flex items-center gap-2 rounded-xl border-2 border-stone-900 bg-[#fffaf0] px-3 py-1.5 shadow-[3px_3px_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-amber-50 cursor-pointer"
              >
                <span className="text-sm leading-none">{activeSeason.emoji}</span>
                <span className="font-display text-xs font-bold text-stone-900">
                  {activeSeason.label}
                </span>
                {season === autoSeason && (
                  <span className="rounded-full border border-emerald-700/30 bg-emerald-100 px-1.5 py-0.2 font-display text-[9px] font-bold text-emerald-800">
                    Auto
                  </span>
                )}
                <ChevronDown
                  className={`h-3.5 w-3.5 text-stone-700 transition-transform ${
                    seasonOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {seasonOpen && (
                <div
                  role="listbox"
                  aria-label="Select season"
                  className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border-2 border-stone-900 bg-[#fffaf0] p-1 shadow-[4px_4px_0_#1c1917]"
                >
                  {SEASONS.map((s) => {
                    const isSelected = season === s.key;
                    const isCurrentMonth = autoSeason === s.key;
                    return (
                      <button
                        key={s.key}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onSeasonChange(s.key);
                          setSeasonOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition cursor-pointer ${
                          isSelected
                            ? 'bg-amber-300 text-stone-950 font-bold'
                            : 'text-stone-800 hover:bg-amber-100/80'
                        }`}
                      >
                        <span className="flex items-center gap-2 font-display text-xs">
                          <span>{s.emoji}</span>
                          <span>{s.label}</span>
                          {isCurrentMonth && (
                            <span className="text-[9px] font-semibold text-emerald-700">
                              (Now)
                            </span>
                          )}
                        </span>
                        {isSelected && <Check className="h-3.5 w-3.5 text-stone-900" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
