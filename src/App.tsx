import { useCallback, useState } from 'react';
import { Github, Monitor } from 'lucide-react';
import type { RoomId } from './data/portfolioData';
import { getSeasonFromMonth, SeasonContext, type SeasonKey } from './game/config/seasons';
import { usePlayerMovement } from './game/engine/usePlayerMovement';
import { HeaderWall } from './components/world/HeaderWall';
import { Floorplan } from './components/world/Floorplan';
import GrassBackground from './components/world/GrassBackground';
import { InspectModal } from './components/ui/InspectModal';
import { FooterHud } from './components/world/FooterHud';

export function App() {
  const [activeRoom, setActiveRoom] = useState<RoomId | null>(null);
  const [season, setSeason] = useState<SeasonKey>(() => getSeasonFromMonth());
  const [showMobileNotice, setShowMobileNotice] = useState(true);

  const handleInspect = useCallback((roomId: RoomId) => {
    setActiveRoom(roomId);
  }, []);

  const {
    pos,
    jumpHeight,
    blasts,
    isMoving,
    direction,
    nearbyRoom,
    setVirtualKey,
  } = usePlayerMovement({
    paused: activeRoom !== null,
    onInspect: handleInspect,
  });

  return (
    <SeasonContext.Provider value={season}>
      <div className="min-h-screen bg-[#559b49] flex flex-col">
        <HeaderWall
          season={season}
          onSeasonChange={setSeason}
          onOpenSection={handleInspect}
        />

        <GrassBackground season={season}>
          <main className="flex-1">
            <Floorplan
              playerPos={pos}
              jumpHeight={jumpHeight}
              blasts={blasts}
              isMoving={isMoving}
              direction={direction}
              nearbyRoom={nearbyRoom}
              onInspect={handleInspect}
            />
          </main>

          <FooterHud
            onInspect={handleInspect}
            onVirtualKey={setVirtualKey}
          />
        </GrassBackground>

        <InspectModal activeRoom={activeRoom} onClose={() => setActiveRoom(null)} />

        {showMobileNotice && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-950/75 p-4 backdrop-blur-sm sm:hidden">
            <section
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="mobile-notice-title"
              aria-describedby="mobile-notice-description"
              className="w-full max-w-sm rounded-2xl border-4 border-stone-900 bg-[#fbf7f0] p-5 text-center shadow-[8px_8px_0_#1c1917]"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border-2 border-stone-900 bg-amber-300 shadow-[3px_3px_0_#1c1917]">
                <Monitor className="h-6 w-6 text-stone-900" aria-hidden="true" />
              </div>
              <p className="font-pixel text-[10px] font-bold uppercase tracking-wide text-amber-800">
                Desktop recommended
              </p>
              <h2
                id="mobile-notice-title"
                className="mt-2 font-display text-2xl font-bold text-stone-900"
              >
                Best on a larger screen
              </h2>
              <p
                id="mobile-notice-description"
                className="mt-3 text-sm leading-relaxed text-stone-700"
              >
                For the full interactive studio, open this portfolio on a laptop or desktop, or
                switch your mobile browser to Desktop site. You can still continue here using the
                touch controls.
              </p>
              <button
                type="button"
                onClick={() => setShowMobileNotice(false)}
                className="mt-5 w-full rounded-xl border-2 border-stone-900 bg-amber-300 px-4 py-3 font-pixel text-xs font-bold text-stone-900 shadow-[3px_3px_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-amber-200"
              >
                Continue on mobile
              </button>
              <a
                href="https://github.com/DesirArman007/pixel-portfolio"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-stone-900 bg-white px-4 py-3 font-pixel text-xs font-bold text-stone-900 shadow-[3px_3px_0_#1c1917] transition hover:-translate-y-0.5 hover:bg-stone-100"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View GitHub repository
              </a>
            </section>
          </div>
        )}
      </div>
    </SeasonContext.Provider>
  );
}

export default App;
