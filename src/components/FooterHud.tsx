import React from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PORTFOLIO_DATA, type RoomId } from '../data/portfolioData';
import { ROOM_ZONES } from '../hooks/usePlayerMovement';

interface FooterHudProps {
  currentRoomLabel: string;
  onJumpToRoom: (id: Exclude<RoomId, 'corkboard'>) => void;
  onInspect: (id: RoomId) => void;
  onVirtualKey: (key: string, pressed: boolean) => void;
}

export const FooterHud: React.FC<FooterHudProps> = ({
  currentRoomLabel,
  onJumpToRoom,
  onInspect,
  onVirtualKey,
}) => {
  return (
    <footer className="mx-auto w-full max-w-[1120px] px-2 sm:px-0 pb-6 space-y-3">
      {/* HUD & Quick-Jump Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-4 border-stone-900 bg-[#f6efe2] px-4 py-2.5 shadow-[4px_4px_0_#1c1917]">
        <div className="flex items-center gap-2.5">
          <MapPin className="h-4 w-4 text-amber-700" />
          <span className="font-pixel text-xs font-bold text-stone-900">
            Location: <span className="text-amber-800">{currentRoomLabel}</span>
          </span>
        </div>

        {/* Quick-Jump Room Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {ROOM_ZONES.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => {
                onJumpToRoom(room.id);
                onInspect(room.id);
              }}
              className="rounded-md border-2 border-stone-900 bg-white px-2 py-0.5 font-pixel text-[10px] font-bold text-stone-900 shadow-[2px_2px_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-amber-200 cursor-pointer"
            >
              {room.label}
            </button>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2 text-xs text-stone-700">
          <kbd className="rounded border border-stone-900 bg-white px-1.5 py-0.5 font-pixel text-[10px]">
            WASD
          </kbd>
          <span>/ Arrows to walk</span>
          <kbd className="rounded border border-stone-900 bg-white px-1.5 py-0.5 font-pixel text-[10px]">
            E
          </kbd>
          <span>to inspect</span>
        </div>
      </div>

      {/* Touch D-Pad for mobile */}
      <div className="flex sm:hidden items-center justify-center gap-2">
        <div className="grid grid-cols-3 gap-1.5 rounded-xl border-2 border-stone-900 bg-stone-900/90 p-2">
          <div />
          <button
            type="button"
            aria-label="Move up"
            onPointerDown={() => onVirtualKey('w', true)}
            onPointerUp={() => onVirtualKey('w', false)}
            onPointerLeave={() => onVirtualKey('w', false)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-stone-700 bg-amber-300 text-stone-900 active:scale-95"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <div />
          <button
            type="button"
            aria-label="Move left"
            onPointerDown={() => onVirtualKey('a', true)}
            onPointerUp={() => onVirtualKey('a', false)}
            onPointerLeave={() => onVirtualKey('a', false)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-stone-700 bg-amber-300 text-stone-900 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Move down"
            onPointerDown={() => onVirtualKey('s', true)}
            onPointerUp={() => onVirtualKey('s', false)}
            onPointerLeave={() => onVirtualKey('s', false)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-stone-700 bg-amber-300 text-stone-900 active:scale-95"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Move right"
            onPointerDown={() => onVirtualKey('d', true)}
            onPointerUp={() => onVirtualKey('d', false)}
            onPointerLeave={() => onVirtualKey('d', false)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-stone-700 bg-amber-300 text-stone-900 active:scale-95"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Reference-style bottom social pills */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <a
          href={PORTFOLIO_DATA.owner.socials.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border-2 border-stone-900 bg-amber-100 px-3.5 py-1.5 font-pixel text-xs font-bold text-stone-900 shadow-[3px_3px_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-amber-200"
        >
          <Github className="h-3.5 w-3.5" />
          GitHub
        </a>
        <a
          href={PORTFOLIO_DATA.owner.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border-2 border-stone-900 bg-amber-100 px-3.5 py-1.5 font-pixel text-xs font-bold text-stone-900 shadow-[3px_3px_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-amber-200"
        >
          <Linkedin className="h-3.5 w-3.5 text-sky-700" />
          LinkedIn
        </a>
        <button
          type="button"
          onClick={() => onInspect('contact')}
          className="inline-flex items-center gap-2 rounded-lg border-2 border-stone-900 bg-amber-300 px-3.5 py-1.5 font-pixel text-xs font-bold text-stone-900 shadow-[3px_3px_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-amber-400 cursor-pointer"
        >
          <Mail className="h-3.5 w-3.5" />
          Say Hello
        </button>
        <a
          href={PORTFOLIO_DATA.owner.socials.resume}
          download={PORTFOLIO_DATA.owner.resumeFileName}
          className="inline-flex items-center gap-2 rounded-lg border-2 border-stone-900 bg-emerald-200 px-3.5 py-1.5 font-pixel text-xs font-bold text-stone-900 shadow-[3px_3px_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-emerald-300"
        >
          <FileDown className="h-3.5 w-3.5 text-emerald-800" />
          Resume PDF
        </a>
      </div>
    </footer>
  );
};
