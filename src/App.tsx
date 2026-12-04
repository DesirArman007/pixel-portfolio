import { useCallback, useState } from 'react';
import type { RoomId } from './data/portfolioData';
import { getSeasonFromMonth, type SeasonKey } from './data/seasons';
import { usePlayerMovement } from './hooks/usePlayerMovement';
import { HeaderWall } from './components/HeaderWall';
import { Floorplan } from './components/Floorplan';
import GrassBackground from './components/GrassBackground';
import { InspectModal } from './components/InspectModal';
import { FooterHud } from './components/FooterHud';

export function App() {
  const [activeRoom, setActiveRoom] = useState<RoomId | null>(null);
  const [season, setSeason] = useState<SeasonKey>(() => getSeasonFromMonth());

  const handleInspect = useCallback((roomId: RoomId) => {
    setActiveRoom(roomId);
  }, []);

  const {
    pos,
    isMoving,
    direction,
    nearbyRoom,
    setVirtualKey,
  } = usePlayerMovement({
    paused: activeRoom !== null,
    onInspect: handleInspect,
  });

  return (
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
  );
}

export default App;
