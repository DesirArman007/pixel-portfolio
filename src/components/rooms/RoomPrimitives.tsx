import React from 'react';

export const RoomSconce: React.FC = () => (
  <div className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
    <div className="h-2.5 w-6 rounded-t-md border-2 border-stone-900 bg-[#8b522a]" />
    <div className="h-4 w-7 rounded-b-lg border-2 border-stone-900 bg-amber-300 shadow-[0_4px_14px_rgba(251,191,36,0.9)] flex items-center justify-center">
      <div className="h-2 w-3.5 rounded-full bg-amber-50" />
    </div>
  </div>
);

export const CornerPlant: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`pointer-events-none flex flex-col items-center z-10 ${className}`}>
    <div className="flex items-end -space-x-1">
      <span className="h-3.5 w-2 rounded-t-full border border-stone-900 bg-emerald-500 -rotate-18" />
      <span className="h-5 w-2.5 rounded-t-full border border-stone-900 bg-emerald-400" />
      <span className="h-3.5 w-2 rounded-t-full border border-stone-900 bg-emerald-600 rotate-18" />
    </div>
    <div className="h-3.5 w-4.5 rounded-b-md border-2 border-stone-900 bg-[#c26338] shadow-[1px_1px_0_#1c1917]" />
  </div>
);

interface RoomTitlePillProps {
  title: string;
  icon: React.ReactNode;
}

export const RoomTitlePill: React.FC<RoomTitlePillProps> = ({ title, icon }) => (
  <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-stone-900 bg-[#fffaf0] px-3 py-0.5 shadow-[0_2px_0_#1c1917]">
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
