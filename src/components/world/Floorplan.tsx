import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Coffee,
  FlaskConical,
  MessageCircle,
  Star,
  Zap,
} from 'lucide-react';
import type { RoomId } from '../../data/portfolioData';
import { useSeason, type SeasonKey } from '../../game/config/seasons';
import {
  FLOOR_HEIGHT,
  FLOOR_WIDTH,
  ROOM_BY_ID,
  type RoomZone,
} from '../../game/config/worldConfig';
import type { Direction, EnergyBlastEntity } from '../../game/engine/usePlayerMovement';
import { EnergyBlast } from '../../game/entities/EnergyBlast';
import { Player } from '../../game/entities/Player';
import { RoomShell } from '../rooms/RoomShell';
import { HallwayLantern } from '../rooms/RoomPrimitives';
import { IntroCafeRoom } from '../rooms/IntroCafeRoom';
import { ProjectsRoom } from '../rooms/ProjectsRoom';
import { TechLabRoom } from '../rooms/TechLabRoom';
import { SideQuestsRoom } from '../rooms/SideQuestsRoom';
import { ExperienceRoom } from '../rooms/ExperienceRoom';
import { ContactRoom } from '../rooms/ContactRoom';

interface FloorplanProps {
  playerPos: { x: number; y: number };
  jumpHeight: number;
  blasts: EnergyBlastEntity[];
  isMoving: boolean;
  direction: Direction;
  nearbyRoom: RoomZone | null;
  onInspect: (id: RoomId) => void;
}

const GARDEN_FRAME_BG: Record<SeasonKey, string> = {
  spring: 'bg-[#4d8c3a]',
  summer: 'bg-[#3a6b2c]',
  autumn: 'bg-[#8c5222]',
  winter: 'bg-[#5e7f8e]',
};

export const Floorplan: React.FC<FloorplanProps> = ({
  playerPos,
  jumpHeight,
  blasts,
  isMoving,
  direction,
  nearbyRoom,
  onInspect,
}) => {
  const season = useSeason();
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const availableWidth = el.clientWidth;
      setScale(Math.min(1, availableWidth / FLOOR_WIDTH));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto w-full max-w-[1160px] px-2 sm:px-0 py-3">
      {/* Seasonal garden frame around the studio */}
      <div
        className={`rounded-2xl border-4 border-stone-900 ${GARDEN_FRAME_BG[season]} p-2 sm:p-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.5)] transition-colors duration-300`}
      >
        <div
          ref={containerRef}
          style={{
            height: FLOOR_HEIGHT * scale,
          }}
          className="relative w-full overflow-hidden rounded-xl border-4 border-[#5c3518] outline-2 outline-stone-900"
        >
          <div
            style={{
              width: FLOOR_WIDTH,
              height: FLOOR_HEIGHT,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className="relative bg-wood-floor"
          >
            {/* Central hallway glowing lanterns */}
            <HallwayLantern left={325} top={298} />
            <HallwayLantern left={415} top={298} />
            <HallwayLantern left={645} top={298} />
            <HallwayLantern left={755} top={298} />

            {/* Room 1: Coffee & Intro */}
            <RoomShell
              id="intro"
              title="Coffee & Intro"
              icon={<Coffee className="h-3.5 w-3.5 text-amber-700" />}
              floorClass="bg-[#d9a16c]"
              doorPosition="bottom"
              doorOffsetPercent={50}
              isActive={nearbyRoom?.id === 'intro'}
              noPadding
              onInspect={onInspect}
              style={{
                left: ROOM_BY_ID.intro.bounds.x,
                top: ROOM_BY_ID.intro.bounds.y,
                width: ROOM_BY_ID.intro.bounds.w,
                height: ROOM_BY_ID.intro.bounds.h,
              }}
            >
              <IntroCafeRoom />
            </RoomShell>

            {/* Room 2: Command Center (Projects) */}
            <RoomShell
              id="projects"
              title="Command Center"
              icon={<Zap className="h-3.5 w-3.5 text-amber-500" />}
              floorClass="bg-[#232329]"
              doorPosition="bottom"
              doorOffsetPercent={50}
              isActive={nearbyRoom?.id === 'projects'}
              onInspect={onInspect}
              style={{
                left: ROOM_BY_ID.projects.bounds.x,
                top: ROOM_BY_ID.projects.bounds.y,
                width: ROOM_BY_ID.projects.bounds.w,
                height: ROOM_BY_ID.projects.bounds.h,
              }}
            >
              <ProjectsRoom onOpenSection={onInspect} />
            </RoomShell>

            {/* Room 3: The Tech Lab (Skills) */}
            <RoomShell
              id="skills"
              title="The Tech Lab"
              icon={<FlaskConical className="h-3.5 w-3.5 text-emerald-600" />}
              floorClass="bg-tile-stripes"
              doorPosition="bottom"
              doorOffsetPercent={50}
              isActive={nearbyRoom?.id === 'skills'}
              onInspect={onInspect}
              style={{
                left: ROOM_BY_ID.skills.bounds.x,
                top: ROOM_BY_ID.skills.bounds.y,
                width: ROOM_BY_ID.skills.bounds.w,
                height: ROOM_BY_ID.skills.bounds.h,
              }}
            >
              <TechLabRoom />
            </RoomShell>

            {/* Room 4: Side Quests */}
            <RoomShell
              id="experiments"
              title="Side Quests"
              icon={<Star className="h-3.5 w-3.5 text-amber-500 fill-amber-400" />}
              floorClass="bg-[#faf0e2]"
              doorPosition="top"
              doorOffsetPercent={50}
              isActive={nearbyRoom?.id === 'experiments'}
              onInspect={onInspect}
              style={{
                left: ROOM_BY_ID.experiments.bounds.x,
                top: ROOM_BY_ID.experiments.bounds.y,
                width: ROOM_BY_ID.experiments.bounds.w,
                height: ROOM_BY_ID.experiments.bounds.h,
              }}
            >
              <SideQuestsRoom />
            </RoomShell>

            {/* Room 5: Timeline Room (Experience) */}
            <RoomShell
              id="experience"
              title="Timeline Room"
              icon={<Calendar className="h-3.5 w-3.5 text-sky-700" />}
              floorClass="bg-tile-grid"
              doorPosition="top"
              doorOffsetPercent={50}
              isActive={nearbyRoom?.id === 'experience'}
              onInspect={onInspect}
              style={{
                left: ROOM_BY_ID.experience.bounds.x,
                top: ROOM_BY_ID.experience.bounds.y,
                width: ROOM_BY_ID.experience.bounds.w,
                height: ROOM_BY_ID.experience.bounds.h,
              }}
            >
              <ExperienceRoom />
            </RoomShell>

            {/* Room 6: Comms Booth (Contact) */}
            <RoomShell
              id="contact"
              title="Comms Booth"
              icon={<MessageCircle className="h-3.5 w-3.5 text-violet-600" />}
              floorClass="bg-[#faf0e2]"
              doorPosition="top"
              doorOffsetPercent={50}
              isActive={nearbyRoom?.id === 'contact'}
              onInspect={onInspect}
              style={{
                left: ROOM_BY_ID.contact.bounds.x,
                top: ROOM_BY_ID.contact.bounds.y,
                width: ROOM_BY_ID.contact.bounds.w,
                height: ROOM_BY_ID.contact.bounds.h,
              }}
            >
              <ContactRoom />
            </RoomShell>

            {/* Active Blue Energy Blasts */}
            {blasts.map((blast) => (
              <EnergyBlast key={blast.id} blast={blast} />
            ))}

            {/* Controllable Player Sprite */}
            <Player
              x={playerPos.x}
              y={playerPos.y}
              jumpHeight={jumpHeight}
              isMoving={isMoving}
              direction={direction}
              nearbyRoom={nearbyRoom}
              onInspect={onInspect}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
