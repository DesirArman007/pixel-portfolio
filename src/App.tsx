import { useCallback, useState } from 'react';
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
      </div>
    </SeasonContext.Provider>
  );
}

export default App;
