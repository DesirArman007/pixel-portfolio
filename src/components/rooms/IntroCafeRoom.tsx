import React from 'react';
import { CornerPlant } from './RoomPrimitives';

export const IntroCafeRoom: React.FC = () => {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <svg
        viewBox="0 0 220 180"
        preserveAspectRatio="none"
        className="block h-full w-full"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Warm plaster / subtle brick wall */}
        <rect x="0" y="0" width="220" height="96" fill="#f5d9bf" />
        <g fill="#eac3a3" opacity="0.7">
          <rect x="12" y="14" width="22" height="8" rx="1" />
          <rect x="44" y="26" width="24" height="8" rx="1" />
          <rect x="148" y="18" width="22" height="8" rx="1" />
          <rect x="166" y="42" width="20" height="8" rx="1" />
          <rect x="64" y="64" width="26" height="8" rx="1" />
          <rect x="118" y="72" width="24" height="8" rx="1" />
        </g>

        {/* Warm wooden floor */}
        <rect x="0" y="96" width="220" height="84" fill="#d9a16c" />
        <line x1="0" y1="96" x2="220" y2="96" stroke="#6d4020" strokeWidth="2" />

        {/* Coral / terracotta rug under the table */}
        <rect x="16" y="124" width="188" height="48" rx="4" fill="#df6e5d" stroke="#231812" strokeWidth="2" />
        <rect x="20" y="128" width="180" height="40" rx="2" fill="none" stroke="#f09b8d" strokeWidth="1.5" />

        {/* Left Bookshelf + Potted Plant on top */}
        <g>
          {/* Plant on top of bookshelf */}
          <rect x="9" y="34" width="14" height="8" fill="#5b8e3f" stroke="#231812" strokeWidth="1.5" />
          <rect x="12" y="29" width="8" height="6" fill="#77b24d" stroke="#231812" strokeWidth="1.5" />
          <rect x="10" y="42" width="12" height="6" fill="#89a84f" stroke="#231812" strokeWidth="1.5" />
          {/* Bookshelf frame */}
          <rect x="4" y="48" width="24" height="54" fill="#7c4724" stroke="#231812" strokeWidth="2" />
          <rect x="7" y="52" width="18" height="13" fill="#472814" />
          <rect x="7" y="69" width="18" height="13" fill="#472814" />
          <rect x="7" y="86" width="18" height="12" fill="#472814" />
          {/* Books row 1 */}
          <rect x="8" y="54" width="3" height="11" fill="#e05263" />
          <rect x="12" y="55" width="3" height="10" fill="#63b3ed" />
          <rect x="16" y="53" width="3" height="12" fill="#f6c453" />
          <rect x="20" y="55" width="4" height="10" fill="#68d391" />
          {/* Books row 2 */}
          <rect x="8" y="71" width="4" height="11" fill="#f6ad55" />
          <rect x="13" y="72" width="3" height="10" fill="#b794f4" />
          <rect x="17" y="70" width="3" height="12" fill="#4fd1c5" />
          <rect x="21" y="73" width="3" height="9" fill="#fc8181" />
          {/* Books row 3 */}
          <rect x="8" y="88" width="5" height="10" fill="#fbd38d" />
          <rect x="14" y="89" width="4" height="9" fill="#63b3ed" />
          <rect x="19" y="88" width="5" height="10" fill="#e05263" />
        </g>

        {/* Hanging Pendant Lamp */}
        <g>
          <line x1="40" y1="0" x2="40" y2="20" stroke="#231812" strokeWidth="2" />
          <circle cx="40" cy="30" r="11" fill="#fde68a" opacity="0.45" />
          <path d="M31 25 L49 25 L45 19 L35 19 Z" fill="#44403c" stroke="#231812" strokeWidth="1.5" />
          <rect x="37" y="25" width="6" height="5" rx="2" fill="#fef08a" stroke="#231812" strokeWidth="1" />
        </g>

        {/* Center Chalkboard */}
        <g>
          <rect x="58" y="16" width="96" height="44" rx="3" fill="#8b522a" stroke="#231812" strokeWidth="2" />
          <rect x="63" y="21" width="86" height="34" rx="1" fill="#29302c" stroke="#1c1917" strokeWidth="1.5" />
          <text
            x="106"
            y="35"
            textAnchor="middle"
            fill="#fef3c7"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="Fredoka, sans-serif"
          >
            Let&apos;s build
          </text>
          <text
            x="106"
            y="47"
            textAnchor="middle"
            fill="#fef3c7"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="Fredoka, sans-serif"
          >
            something great! :&gt;
          </text>
        </g>

        {/* Right Wall Framed Art */}
        <g>
          <rect x="168" y="18" width="22" height="24" rx="2" fill="#8b522a" stroke="#231812" strokeWidth="1.8" />
          <rect x="171" y="21" width="16" height="18" fill="#fef3c7" />
          <circle cx="179" cy="29" r="5" fill="#48bb78" />
          <rect x="177" y="33" width="4" height="4" fill="#9c5a2d" />
        </g>

        {/* Right Tall Potted Plant */}
        <g>
          <rect x="200" y="22" width="10" height="36" fill="#5fa043" stroke="#231812" strokeWidth="1.5" />
          <rect x="194" y="32" width="8" height="14" fill="#77b856" stroke="#231812" strokeWidth="1.5" />
          <rect x="208" y="34" width="8" height="14" fill="#4c8734" stroke="#231812" strokeWidth="1.5" />
          <rect x="197" y="56" width="16" height="14" fill="#b95a32" stroke="#231812" strokeWidth="1.8" />
          <rect x="195" y="54" width="20" height="4" fill="#cf6c42" stroke="#231812" strokeWidth="1.5" />
        </g>

        {/* Middle Developer (behind table, white shirt) */}
        <g>
          {/* Hair & Head */}
          <rect x="137" y="78" width="18" height="16" rx="3" fill="#f7cbb2" stroke="#231812" strokeWidth="1.8" />
          <rect x="136" y="75" width="20" height="8" rx="2" fill="#231812" />
          {/* Eyes */}
          <rect x="141" y="86" width="2" height="3" fill="#231812" />
          <rect x="148" y="86" width="2" height="3" fill="#231812" />
          {/* White shirt */}
          <rect x="135" y="94" width="22" height="14" rx="2" fill="#f8fafc" stroke="#231812" strokeWidth="1.8" />
        </g>

        {/* Long Wooden Table */}
        <g>
          {/* Table legs */}
          <rect x="46" y="132" width="6" height="24" fill="#7c4724" stroke="#231812" strokeWidth="1.8" />
          <rect x="168" y="132" width="6" height="24" fill="#7c4724" stroke="#231812" strokeWidth="1.8" />
          {/* Table top */}
          <rect x="42" y="106" width="136" height="26" rx="2" fill="#cf8b4f" stroke="#231812" strokeWidth="2" />
          <rect x="44" y="127" width="132" height="5" fill="#9c5e2e" />

          {/* Tiny coffee mug left */}
          <rect x="86" y="114" width="6" height="6" fill="#fef3c7" stroke="#231812" strokeWidth="1.2" />

          {/* Center table plant in white pot */}
          <rect x="105" y="96" width="10" height="9" fill="#5fa043" stroke="#231812" strokeWidth="1.4" />
          <rect x="102" y="99" width="16" height="5" fill="#77b856" stroke="#231812" strokeWidth="1.2" />
          <rect x="105" y="105" width="10" height="9" fill="#f8fafc" stroke="#231812" strokeWidth="1.4" />

          {/* Tiny mug right */}
          <rect x="124" y="115" width="5" height="5" fill="#fde68a" stroke="#231812" strokeWidth="1.2" />

          {/* Left Laptop */}
          <polygon points="62,102 74,102 70,115 58,115" fill="#94a3b8" stroke="#231812" strokeWidth="1.5" />
          <polygon points="72,100 77,100 73,115 69,115" fill="#cbd5e1" stroke="#231812" strokeWidth="1.4" />

          {/* Right Laptop */}
          <polygon points="136,102 148,102 152,115 140,115" fill="#94a3b8" stroke="#231812" strokeWidth="1.5" />
          <polygon points="133,100 138,100 142,115 137,115" fill="#cbd5e1" stroke="#231812" strokeWidth="1.4" />
        </g>

        {/* Left Developer (dark navy hoodie, seated on chair) */}
        <g>
          {/* Chair */}
          <rect x="24" y="106" width="8" height="24" rx="2" fill="#8d7b68" stroke="#231812" strokeWidth="1.6" />
          <rect x="26" y="128" width="16" height="6" fill="#6b5b4b" stroke="#231812" strokeWidth="1.5" />
          <rect x="28" y="134" width="4" height="12" fill="#4a3f35" stroke="#231812" strokeWidth="1.2" />
          {/* Jeans */}
          <rect x="31" y="120" width="14" height="12" fill="#2b598a" stroke="#231812" strokeWidth="1.6" />
          {/* Hoodie */}
          <rect x="29" y="100" width="18" height="22" rx="3" fill="#2c334a" stroke="#231812" strokeWidth="1.8" />
          {/* Arm typing */}
          <rect x="43" y="108" width="14" height="6" rx="2" fill="#3a435e" stroke="#231812" strokeWidth="1.5" />
          {/* Head & hair */}
          <rect x="31" y="82" width="18" height="18" rx="3" fill="#f7cbb2" stroke="#231812" strokeWidth="1.8" />
          <rect x="29" y="79" width="20" height="9" rx="3" fill="#3b2820" />
          <rect x="43" y="90" width="2" height="3" fill="#231812" />
        </g>

        {/* Right Developer (coral-red sweater, seated on chair) */}
        <g>
          {/* Chair */}
          <rect x="188" y="106" width="8" height="24" rx="2" fill="#8d7b68" stroke="#231812" strokeWidth="1.6" />
          <rect x="178" y="128" width="16" height="6" fill="#6b5b4b" stroke="#231812" strokeWidth="1.5" />
          <rect x="188" y="134" width="4" height="12" fill="#4a3f35" stroke="#231812" strokeWidth="1.2" />
          {/* Jeans */}
          <rect x="175" y="120" width="14" height="12" fill="#2b598a" stroke="#231812" strokeWidth="1.6" />
          {/* Red sweater */}
          <rect x="173" y="100" width="18" height="22" rx="3" fill="#e5534b" stroke="#231812" strokeWidth="1.8" />
          {/* Arm resting */}
          <rect x="164" y="108" width="13" height="6" rx="2" fill="#f06860" stroke="#231812" strokeWidth="1.5" />
          {/* Head & hair + bun */}
          <rect x="171" y="82" width="18" height="18" rx="3" fill="#f7cbb2" stroke="#231812" strokeWidth="1.8" />
          <rect x="171" y="79" width="20" height="9" rx="3" fill="#231812" />
          <rect x="188" y="88" width="5" height="6" rx="2" fill="#231812" />
          <rect x="175" y="90" width="2" height="3" fill="#231812" />
        </g>
      </svg>

      <CornerPlant className="absolute bottom-1.5 left-1.5" />
      <CornerPlant className="absolute bottom-1.5 right-1.5" />
    </div>
  );
};
