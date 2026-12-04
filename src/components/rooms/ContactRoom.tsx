import React from 'react';
import { Mail } from 'lucide-react';
import { CornerPlant, PixelActionButton, RoomCard } from './RoomPrimitives';

export const ContactRoom: React.FC = () => {
  return (
    <div className="relative flex h-full w-full items-center justify-center px-3 pt-2">
      {/* Center Invite Card */}
      <RoomCard
        variant="light"
        className="flex w-[80%] flex-col items-center px-4 py-3 text-center"
      >
        <div className="flex h-8 w-10 items-center justify-center rounded-md border-2 border-stone-900 bg-amber-300 shadow-[0_2px_0_#1c1917]">
          <Mail className="h-4 w-4 text-stone-900" />
        </div>
        <h3 className="mt-2 font-display text-xs font-bold text-stone-900">
          Let&apos;s Build Together!
        </h3>
        <p className="mt-0.5 text-[9px] leading-snug text-stone-600">
          Have a role, backend challenge, or just want to say hi?
        </p>
        <PixelActionButton variant="amber" className="mt-2.5">
          Email Me ✉
        </PixelActionButton>
      </RoomCard>

      {/* Cute red pixel mailbox on the right */}
      <div className="pointer-events-none absolute right-1 top-14 flex flex-col items-center">
        <div className="relative h-6 w-5 rounded-t-full border-2 border-stone-900 bg-rose-500">
          <span className="absolute -right-1 top-2 h-2 w-1 border border-stone-900 bg-amber-300" />
        </div>
        <div className="h-5 w-1.5 border-x-2 border-stone-900 bg-[#7a4826]" />
      </div>

      <CornerPlant className="absolute bottom-0 left-0" />
      <CornerPlant className="absolute bottom-0 right-0" />
    </div>
  );
};
