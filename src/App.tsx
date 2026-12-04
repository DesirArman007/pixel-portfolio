import { useCallback, useState } from 'react';
import type { RoomId } from './data/portfolioData';
import { usePlayerMovement } from './hooks/usePlayerMovement';
import { HeaderWall } from './components/HeaderWall';
import { Floorplan } from './components/Floorplan';
import { InspectModal } from './components/InspectModal';
import { FooterHud } from './components/FooterHud';

export function App() {
  const [activeRoom, setActiveRoom] = useState<RoomId | null>(null);

  const handleInspect = useCallback((roomId: RoomId) => {
    setActiveRoom(roomId);
  }, []);

  const {
    pos,
    isMoving,
    direction,
    nearbyRoom,
    currentRoomLabel,
    teleportToRoom,
    setVirtualKey,
  } = usePlayerMovement({
    paused: activeRoom !== null,
    onInspect: handleInspect,
  });

  return (
    <div className="min-h-screen bg-[#3e291b] bg-wood-floor flex flex-col">
      <HeaderWall onOpenSection={handleInspect} />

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
        currentRoomLabel={currentRoomLabel}
        onJumpToRoom={teleportToRoom}
        onInspect={handleInspect}
        onVirtualKey={setVirtualKey}
      />

      <InspectModal activeRoom={activeRoom} onClose={() => setActiveRoom(null)} />
    </div>
  );
}

export default App;
