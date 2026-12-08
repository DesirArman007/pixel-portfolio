import React from 'react';
import { useSeason, type SeasonKey } from '../../game/config/seasons';

const PLANT_PALETTES: Record<
  SeasonKey,
  { mid: string; side: string; light: string; dark: string }
> = {
  spring: { mid: '#ec4899', side: '#469638', light: '#f9a8d4', dark: '#be185d' },
  summer: { mid: '#398C2B', side: '#347D27', light: '#56A83C', dark: '#286C25' },
  autumn: { mid: '#ea580c', side: '#d97706', light: '#fbbf24', dark: '#9a3412' },
  winter: { mid: '#38bdf8', side: '#0284c7', light: '#e0f2fe', dark: '#0369a1' },
};

export const RoomSconce: React.FC = () => (
  <div className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
    <div className="h-2.5 w-6 rounded-t-md border-2 border-stone-900 bg-[#8b522a]" />
    <div className="h-4 w-7 rounded-b-lg border-2 border-stone-900 bg-amber-300 shadow-[0_4px_14px_rgba(251,191,36,0.9)] flex items-center justify-center">
      <div className="h-2 w-3.5 rounded-full bg-amber-50" />
    </div>
  </div>
);

export const CornerPlant: React.FC<{ className?: string }> = ({ className = '' }) => {
  const season = useSeason();
  const pal = PLANT_PALETTES[season];

  return (
    <div className={`pointer-events-none z-10 ${className}`}>
      <svg
        viewBox="0 0 283 347"
        className="h-12 w-10"
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Plant leaves - dark outlines */}
        <g stroke="#171717" strokeWidth="7" strokeLinejoin="miter">
          {/* Left leaf */}
          <path
            d="M105 202 H65 V189 H58 V180 H50 V145 H50 V111 H79 V119 H91 V133 H104 V149 H113 V202 Z"
            fill={pal.side}
          />

          {/* Right leaf */}
          <path
            d="M170 202 H170 V149 H179 V133 H192 V119 H204 V111 H230 V145 H230 V180 H222 V189 H215 V202 Z"
            fill={pal.side}
          />

          {/* Middle leaf */}
          <path
            d="M113 202 V151 H113 V124 H120 V94 H127 V77 H135 V72 H148 V77 H155 V94 H163 V124 H170 V151 V202 Z"
            fill={pal.mid}
          />
        </g>

        {/* Middle leaf details */}
        <g fill={pal.light}>
          <path d="M135 80 H148 V94 H155 V125 H148 V145 H135 V119 H127 V94 H135 Z" />
          <rect x="135" y="68" width="13" height="8" />
          <rect x="127" y="94" width="8" height="13" />
        </g>
        <g fill={pal.dark}>
          <rect x="155" y="111" width="8" height="27" />
          <rect x="148" y="145" width="14" height="22" />
          <rect x="120" y="125" width="8" height="26" />
          <rect x="135" y="158" width="13" height="35" />
        </g>

        {/* Left leaf details */}
        <g fill={pal.light}>
          <path d="M54 115 H77 V124 H91 V145 H105 V158 H93 V151 H78 V137 H65 V128 H54 Z" />
          <rect x="62" y="145" width="14" height="13" />
        </g>
        <g fill={pal.dark}>
          <rect x="78" y="132" width="13" height="21" />
          <rect x="91" y="153" width="14" height="27" />
          <rect x="64" y="163" width="14" height="20" />
          <rect x="78" y="183" width="27" height="14" />
        </g>

        {/* Right leaf details */}
        <g fill={pal.light}>
          <path d="M178 145 H192 V124 H205 V115 H227 V128 H215 V137 H201 V151 H187 V158 H178 Z" />
          <rect x="207" y="145" width="13" height="13" />
        </g>
        <g fill={pal.dark}>
          <rect x="179" y="153" width="14" height="27" />
          <rect x="193" y="132" width="13" height="21" />
          <rect x="207" y="163" width="14" height="20" />
          <rect x="179" y="183" width="27" height="14" />
        </g>

      {/* Pot body outline */}
      <path
        d="M64 242 H220 V258 H214 V278 H207 V293 H200 V306 H193 V313 H91 V306 H84 V293 H77 V278 H70 V258 H64 Z"
        fill="#8F2525"
        stroke="#171717"
        strokeWidth="7"
        strokeLinejoin="miter"
      />

      {/* Pot body */}
      <path
        d="M69 245 H214 V260 H207 V278 H200 V293 H193 V306 H91 V293 H84 V278 H77 V260 H69 Z"
        fill="#A62F30"
      />

      {/* Pot rim outline */}
      <rect
        x="50"
        y="204"
        width="181"
        height="34"
        fill="#A52E30"
        stroke="#171717"
        strokeWidth="7"
      />

      {/* Rim highlights and shadows */}
      <rect x="54" y="208" width="174" height="10" fill="#C95C5D" />
      <rect x="54" y="220" width="174" height="14" fill="#A93234" />
      <rect x="85" y="208" width="9" height="26" fill="#D06A69" />
      <rect x="163" y="208" width="8" height="26" fill="#7E2225" />

      {/* Pot shading */}
      <g fill="#7C2023">
        <rect x="65" y="246" width="14" height="32" />
        <rect x="193" y="246" width="14" height="32" />
        <rect x="84" y="278" width="8" height="21" />
        <rect x="185" y="278" width="8" height="21" />
        <rect x="92" y="306" width="99" height="7" />
      </g>

      {/* Pot highlights */}
      <g fill="#C85D5D">
        <rect x="85" y="262" width="24" height="24" />
        <rect x="85" y="262" width="15" height="15" fill="#D36B6A" />
        <rect x="116" y="294" width="8" height="8" />
      </g>

      {/* Vertical pixel shadows */}
      <g fill="#8D292B">
        <rect x="92" y="245" width="7" height="34" />
        <rect x="163" y="245" width="7" height="63" />
        <rect x="177" y="255" width="8" height="52" />
      </g>
    </svg>
  </div>
  );
};

interface RoomTitlePillProps {
  title: string;
  icon: React.ReactNode;
  position?: 'top' | 'bottom';
}

export const RoomTitlePill: React.FC<RoomTitlePillProps> = ({
  title,
  icon,
  position = 'bottom',
}) => (
  <div
    className={`pointer-events-none absolute left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-stone-900 bg-[#fffaf0] px-3 py-0.5 shadow-[0_2px_0_#1c1917] ${
      position === 'top' ? 'top-2' : 'bottom-2'
    }`}
  >
    <span className="flex items-center text-stone-800">{icon}</span>
    <span className="font-display text-[11px] font-bold tracking-tight text-stone-900">
      {title}
    </span>
    <span className="h-2 w-2 rounded-full border border-stone-900 bg-emerald-400 shadow-[0_0_5px_#34d399]" />
  </div>
);

interface RoomCardProps {
  variant?: 'dark' | 'light';
  className?: string;
  children: React.ReactNode;
}

export const RoomCard: React.FC<RoomCardProps> = ({
  variant = 'light',
  className = '',
  children,
}) => {
  const styles =
    variant === 'dark'
      ? 'border-2 border-stone-700 bg-[#2d2d34] text-white shadow-[0_4px_0_#141418]'
      : 'border-2 border-stone-800/80 bg-[#fffdf8] text-stone-900 shadow-[0_3px_0_rgba(28,25,23,0.22)]';

  return <div className={`rounded-xl ${styles} ${className}`}>{children}</div>;
};

interface PixelActionButtonProps {
  variant?: 'amber' | 'emerald';
  children: React.ReactNode;
  className?: string;
}

export const PixelActionButton: React.FC<PixelActionButtonProps> = ({
  variant = 'amber',
  children,
  className = '',
}) => {
  const palette =
    variant === 'emerald'
      ? 'bg-emerald-500 text-stone-950 hover:bg-emerald-400'
      : 'bg-amber-400 text-stone-950 hover:bg-amber-300';

  return (
    <span
      className={`inline-flex items-center justify-center gap-1 rounded-full border-2 border-stone-900 px-3 py-0.5 font-display text-[10px] font-bold shadow-[0_2px_0_#1c1917] transition group-hover:-translate-y-0.5 ${palette} ${className}`}
    >
      {children}
    </span>
  );
};

export const HallwayLantern: React.FC<{ left: number; top: number }> = ({ left, top }) => (
  <div
    style={{ left, top }}
    className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
  >
    <div className="h-3.5 w-3.5 rounded-t-md border-2 border-stone-900 bg-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.95)]" />
    <div className="h-1.5 w-4 rounded-b-sm border-2 border-t-0 border-stone-900 bg-[#6e3f1f]" />
  </div>
);

interface MiniCoderSpriteProps {
  hoodieColor: string;
  hairColor?: string;
}

export const MiniCoderSprite: React.FC<MiniCoderSpriteProps> = ({
  hoodieColor,
  hairColor = 'bg-stone-900',
}) => (
  <div className="flex flex-col items-center">
    {/* Head */}
    <div className="relative h-5 w-5 rounded-md border-2 border-stone-900 bg-[#f5cba7]">
      <div className={`absolute -top-0.5 inset-x-0 h-2 rounded-t-sm ${hairColor}`} />
      <div className="mt-2 flex justify-center gap-1">
        <span className="h-0.5 w-0.5 rounded-full bg-stone-900" />
        <span className="h-0.5 w-0.5 rounded-full bg-stone-900" />
      </div>
    </div>
    {/* Hoodie */}
    <div
      className={`-mt-0.5 h-3.5 w-5 rounded-b-md border-2 border-stone-900 ${hoodieColor}`}
    />
  </div>
);
