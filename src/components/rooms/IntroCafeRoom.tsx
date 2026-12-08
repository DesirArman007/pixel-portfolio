import React from 'react';
import { useSeason, type SeasonKey } from '../../game/config/seasons';
import { CornerPlant } from './RoomPrimitives';

const CAFE_SEASON_COLORS: Record<
  SeasonKey,
  { leafDark: string; leafMid: string; leafLight: string; ground: string; sky: string }
> = {
  spring: { leafDark: '#db2777', leafMid: '#f472b6', leafLight: '#fbcfe8', ground: '#68d391', sky: '#bae6fd' },
  summer: { leafDark: '#2d6a27', leafMid: '#469638', leafLight: '#68bf4b', ground: '#68d391', sky: '#bae6fd' },
  autumn: { leafDark: '#9a3412', leafMid: '#ea580c', leafLight: '#fbbf24', ground: '#d97706', sky: '#fed7aa' },
  winter: { leafDark: '#0369a1', leafMid: '#38bdf8', leafLight: '#e0f2fe', ground: '#e0f2fe', sky: '#cbd5e1' },
};

export const IntroCafeRoom: React.FC = () => {
  const season = useSeason();
  const sc = CAFE_SEASON_COLORS[season];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <svg
        viewBox="0 0 240 215"
        preserveAspectRatio="xMidYMid slice"
        className="block h-full w-full"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="cafeLampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lampBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Warm plaster & subtle brick wall */}
        <rect x="0" y="0" width="240" height="114" fill="#f7dec6" />
        <rect x="0" y="108" width="240" height="6" fill="#d9ad87" />
        <g fill="#ecc4a1" opacity="0.75">
          <rect x="14" y="18" width="22" height="7" rx="1" />
          <rect x="48" y="34" width="24" height="7" rx="1" />
          <rect x="162" y="20" width="22" height="7" rx="1" />
          <rect x="180" y="50" width="20" height="7" rx="1" />
          <rect x="74" y="80" width="24" height="7" rx="1" />
          <rect x="132" y="88" width="22" height="7" rx="1" />
        </g>

        {/* Warm wooden floor planks + baseboard shadow */}
        <rect x="0" y="114" width="240" height="101" fill="#d79c63" />
        <rect x="0" y="114" width="240" height="4" fill="#8b5529" opacity="0.28" />
        <g stroke="#b97b42" strokeWidth="1" opacity="0.55">
          <line x1="0" y1="132" x2="240" y2="132" />
          <line x1="0" y1="152" x2="240" y2="152" />
          <line x1="0" y1="172" x2="240" y2="172" />
          <line x1="0" y1="192" x2="240" y2="192" />
        </g>
        <line x1="0" y1="114" x2="240" y2="114" stroke="#5e3418" strokeWidth="2" />

        {/* Coral / terracotta rug under the table with soft shadow */}
        <rect x="18" y="150" width="208" height="54" rx="5" fill="#7c4220" opacity="0.25" />
        <rect x="16" y="148" width="208" height="54" rx="5" fill="#dd6b5a" stroke="#231812" strokeWidth="2" />
        <rect x="21" y="153" width="198" height="44" rx="3" fill="none" stroke="#f3a699" strokeWidth="1.5" strokeDasharray="4 2" />

        {/* Left Bookshelf + Lush Potted Plant on top */}
        <g>
          {/* Shelf shadow */}
          <rect x="8" y="114" width="24" height="4" fill="#4a2810" opacity="0.3" />
          {/* Layered leafy plant on shelf */}
          <rect x="9" y="43" width="18" height="7" rx="2" fill="#2d6a27" stroke="#231812" strokeWidth="1.4" />
          <rect x="12" y="37" width="12" height="7" rx="2" fill="#469638" stroke="#231812" strokeWidth="1.4" />
          <rect x="15" y="34" width="6" height="4" rx="1" fill="#68bf4b" />
          <rect x="12" y="50" width="12" height="6" fill="#a63030" stroke="#231812" strokeWidth="1.5" />
          {/* Bookshelf */}
          <rect x="6" y="56" width="24" height="60" fill="#7c4724" stroke="#231812" strokeWidth="2" />
          <rect x="9" y="60" width="18" height="15" fill="#422411" />
          <rect x="9" y="79" width="18" height="15" fill="#422411" />
          <rect x="9" y="98" width="18" height="14" fill="#422411" />
          <rect x="10" y="63" width="3" height="12" fill="#e05263" />
          <rect x="14" y="64" width="3" height="11" fill="#63b3ed" />
          <rect x="18" y="62" width="3" height="13" fill="#f6c453" />
          <rect x="22" y="64" width="4" height="11" fill="#68d391" />
          <rect x="10" y="82" width="4" height="12" fill="#f6ad55" />
          <rect x="15" y="83" width="3" height="11" fill="#b794f4" />
          <rect x="19" y="81" width="3" height="13" fill="#4fd1c5" />
          <rect x="23" y="84" width="3" height="10" fill="#fc8181" />
          <rect x="10" y="100" width="5" height="12" fill="#fbd38d" />
          <rect x="16" y="101" width="4" height="11" fill="#63b3ed" />
          <rect x="21" y="100" width="5" height="12" fill="#e05263" />
        </g>

        {/* Hanging Pendant Lamp with warm radial glow + light beam */}
        <g>
          <polygon points="36,31 52,31 68,108 20,108" fill="url(#lampBeam)" />
          <circle cx="44" cy="40" r="22" fill="url(#cafeLampGlow)" />
          <line x1="44" y1="0" x2="44" y2="25" stroke="#231812" strokeWidth="2" />
          <path d="M35 31 L53 31 L49 24 L39 24 Z" fill="#374151" stroke="#231812" strokeWidth="1.5" />
          <rect x="41" y="31" width="6" height="5" rx="2" fill="#fef08a" stroke="#231812" strokeWidth="1" />
        </g>

        {/* Center Chalkboard with chalk ledge */}
        <g>
          <rect x="70" y="36" width="104" height="44" rx="3" fill="#5e3418" opacity="0.25" />
          <rect x="68" y="34" width="104" height="42" rx="3" fill="#8b522a" stroke="#231812" strokeWidth="2" />
          <rect x="73" y="38" width="94" height="34" rx="1" fill="#262e29" stroke="#1c1917" strokeWidth="1.5" />
          {/* Chalk & eraser on ledge */}
          <rect x="82" y="72" width="8" height="2" fill="#f8fafc" />
          <rect x="94" y="71" width="10" height="3" fill="#fbbf24" stroke="#231812" strokeWidth="0.8" />
          <text
            x="120"
            y="52"
            textAnchor="middle"
            fill="#fef3c7"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="Fredoka, sans-serif"
          >
            Let&apos;s build
          </text>
          <text
            x="120"
            y="64"
            textAnchor="middle"
            fill="#fef3c7"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="Fredoka, sans-serif"
          >
            something great! :&gt;
          </text>
        </g>

        {/* Right Wall Framed Landscape Painting (reflects season) */}
        <g>
          <rect x="182" y="28" width="22" height="24" rx="2" fill="#8b522a" stroke="#231812" strokeWidth="1.8" />
          <rect x="185" y="31" width="16" height="18" fill={sc.sky} />
          <rect x="185" y="42" width="16" height="7" fill={sc.ground} />
          <circle cx="196" cy="35" r="2.5" fill="#fde047" />
          <rect x="189" y="38" width="5" height="6" rx="2" fill={sc.leafMid} />
          <rect x="191" y="43" width="2" height="3" fill="#7c4724" />
        </g>

        {/* Right Tall Leafy Fiddle-Leaf Plant (reflects season) */}
        <g>
          <rect x="213" y="78" width="14" height="4" fill="#4a2810" opacity="0.25" />
          {/* Stem */}
          <rect x="218" y="34" width="3" height="32" fill="#4a7c38" stroke="#231812" strokeWidth="1.2" />
          {/* Layered leaves */}
          <ellipse cx="214" cy="48" rx="6" ry="4" fill={sc.leafDark} stroke="#231812" strokeWidth="1.3" />
          <ellipse cx="225" cy="52" rx="6" ry="4" fill={sc.leafMid} stroke="#231812" strokeWidth="1.3" />
          <ellipse cx="215" cy="36" rx="6" ry="4" fill={sc.leafMid} stroke="#231812" strokeWidth="1.3" />
          <ellipse cx="224" cy="38" rx="6" ry="4" fill={sc.leafLight} stroke="#231812" strokeWidth="1.3" />
          <ellipse cx="220" cy="29" rx="5" ry="5" fill={sc.leafLight} stroke="#231812" strokeWidth="1.3" />
          {/* Terracotta pot */}
          <rect x="212" y="66" width="16" height="14" fill="#a63030" stroke="#231812" strokeWidth="1.8" />
          <rect x="210" y="64" width="20" height="4" fill="#c95c5d" stroke="#231812" strokeWidth="1.5" />
        </g>

        {/* Middle Developer (behind table, white shirt, expressive face) */}
        <g>
          <rect x="147" y="92" width="20" height="18" rx="4" fill="#f7cbb2" stroke="#231812" strokeWidth="1.8" />
          <path d="M146 95 Q146 87 157 87 Q168 87 168 95 L165 95 L163 92 L159 95 L154 92 L150 95 Z" fill="#1e1b18" stroke="#231812" strokeWidth="1.2" />
          <rect x="151" y="100" width="3" height="4" rx="1" fill="#1c1917" />
          <rect x="151" y="100" width="1" height="1" fill="#ffffff" />
          <rect x="160" y="100" width="3" height="4" rx="1" fill="#1c1917" />
          <rect x="160" y="100" width="1" height="1" fill="#ffffff" />
          <rect x="149" y="104" width="3" height="2" fill="#f48fb1" opacity="0.6" />
          <rect x="162" y="104" width="3" height="2" fill="#f48fb1" opacity="0.6" />
          <rect x="155" y="106" width="4" height="1.5" fill="#9c5a44" />
          <rect x="145" y="110" width="24" height="16" rx="3" fill="#f8fafc" stroke="#231812" strokeWidth="1.8" />
          <path d="M153 110 L157 115 L161 110" fill="none" stroke="#94a3b8" strokeWidth="1.2" />
        </g>

        {/* Long Wooden Table */}
        <g>
          {/* Table shadows */}
          <rect x="50" y="182" width="10" height="4" fill="#5e2d18" opacity="0.35" />
          <rect x="180" y="182" width="10" height="4" fill="#5e2d18" opacity="0.35" />
          <rect x="52" y="156" width="6" height="28" fill="#7c4724" stroke="#231812" strokeWidth="1.8" />
          <rect x="182" y="156" width="6" height="28" fill="#7c4724" stroke="#231812" strokeWidth="1.8" />
          {/* Table surface + bevel */}
          <rect x="46" y="126" width="148" height="30" rx="3" fill="#cf8b4f" stroke="#231812" strokeWidth="2" />
          <rect x="48" y="128" width="144" height="3" fill="#e0a46c" />
          <rect x="48" y="150" width="144" height="6" fill="#9c5e2e" />

          {/* Tiny notebook / sticky note */}
          <rect x="55" y="140" width="9" height="7" fill="#fef08a" stroke="#231812" strokeWidth="1" />

          {/* Coffee mug left + steam */}
          <rect x="92" y="136" width="7" height="7" rx="1" fill="#fef3c7" stroke="#231812" strokeWidth="1.2" />
          <rect x="93" y="137" width="5" height="2" fill="#78350f" />
          <rect x="94" y="131" width="1.5" height="3" fill="#ffffff" opacity="0.85" />
          <rect x="96" y="129" width="1.5" height="3" fill="#ffffff" opacity="0.65" />

          {/* Center table plant in white pot */}
          <rect x="114" y="114" width="12" height="9" rx="2" fill="#2d6a27" stroke="#231812" strokeWidth="1.3" />
          <rect x="112" y="118" width="16" height="5" rx="2" fill="#54a83d" stroke="#231812" strokeWidth="1.2" />
          <rect x="117" y="112" width="6" height="4" rx="1" fill="#68bf4b" />
          <rect x="115" y="124" width="10" height="9" rx="1" fill="#f8fafc" stroke="#231812" strokeWidth="1.4" />

          {/* Coffee mug right */}
          <rect x="138" y="136" width="6" height="6" rx="1" fill="#fde68a" stroke="#231812" strokeWidth="1.2" />
          <rect x="139" y="137" width="4" height="1.5" fill="#78350f" />

          {/* Left Laptop */}
          <polygon points="68,122 80,122 76,136 64,136" fill="#94a3b8" stroke="#231812" strokeWidth="1.5" />
          <polygon points="78,119 84,119 80,136 75,136" fill="#38bdf8" stroke="#231812" strokeWidth="1.4" />

          {/* Right Laptop */}
          <polygon points="150,122 162,122 166,136 154,136" fill="#94a3b8" stroke="#231812" strokeWidth="1.5" />
          <polygon points="146,119 152,119 156,136 151,136" fill="#38bdf8" stroke="#231812" strokeWidth="1.4" />
        </g>

        {/* Left Developer (dark navy hoodie, seated on chair, expressive profile) */}
        <g>
          <rect x="26" y="126" width="8" height="26" rx="2" fill="#8d7b68" stroke="#231812" strokeWidth="1.6" />
          <rect x="28" y="150" width="16" height="6" fill="#6b5b4b" stroke="#231812" strokeWidth="1.5" />
          <rect x="30" y="156" width="4" height="14" fill="#4a3f35" stroke="#231812" strokeWidth="1.2" />
          <rect x="33" y="142" width="14" height="12" fill="#2b598a" stroke="#231812" strokeWidth="1.6" />
          <rect x="31" y="120" width="19" height="24" rx="4" fill="#283149" stroke="#231812" strokeWidth="1.8" />
          <rect x="29" y="119" width="7" height="9" rx="2" fill="#1f273b" stroke="#231812" strokeWidth="1.4" />
          <rect x="46" y="128" width="14" height="6" rx="2" fill="#3a4668" stroke="#231812" strokeWidth="1.5" />
          <rect x="33" y="99" width="19" height="20" rx="4" fill="#f7cbb2" stroke="#231812" strokeWidth="1.8" />
          <path d="M31 105 Q31 94 42 94 Q53 94 53 102 L48 102 L44 99 L38 104 L35 107 Z" fill="#3b261d" stroke="#231812" strokeWidth="1.2" />
          <rect x="37" y="97" width="8" height="2" fill="#5c3d2e" />
          <rect x="46" y="106" width="3" height="4" rx="1" fill="#1c1917" />
          <rect x="46" y="106" width="1" height="1" fill="#ffffff" />
          <rect x="43" y="111" width="3" height="2" fill="#f48fb1" opacity="0.65" />
          <rect x="48" y="113" width="3" height="1.5" fill="#9c5a44" />
        </g>

        {/* Right Developer (coral-red sweater, seated on chair, expressive profile) */}
        <g>
          <rect x="206" y="126" width="8" height="26" rx="2" fill="#8d7b68" stroke="#231812" strokeWidth="1.6" />
          <rect x="196" y="150" width="16" height="6" fill="#6b5b4b" stroke="#231812" strokeWidth="1.5" />
          <rect x="206" y="156" width="4" height="14" fill="#4a3f35" stroke="#231812" strokeWidth="1.2" />
          <rect x="193" y="142" width="14" height="12" fill="#2b598a" stroke="#231812" strokeWidth="1.6" />
          <rect x="190" y="120" width="19" height="24" rx="4" fill="#e5534b" stroke="#231812" strokeWidth="1.8" />
          <rect x="180" y="128" width="13" height="6" rx="2" fill="#f06860" stroke="#231812" strokeWidth="1.5" />
          <rect x="188" y="99" width="19" height="20" rx="4" fill="#f7cbb2" stroke="#231812" strokeWidth="1.8" />
          <path d="M187 102 Q187 94 198 94 Q208 94 208 106 L204 106 L200 100 L193 102 Z" fill="#1e1b18" stroke="#231812" strokeWidth="1.2" />
          <circle cx="209" cy="104" r="4" fill="#1e1b18" stroke="#231812" strokeWidth="1.4" />
          <rect x="192" y="106" width="3" height="4" rx="1" fill="#1c1917" />
          <rect x="192" y="106" width="1" height="1" fill="#ffffff" />
          <rect x="194" y="111" width="3" height="2" fill="#f48fb1" opacity="0.65" />
          <rect x="190" y="113" width="3" height="1.5" fill="#9c5a44" />
        </g>
      </svg>

      <CornerPlant className="absolute bottom-1 left-1 scale-90 origin-bottom-left" />
      <CornerPlant className="absolute bottom-1 right-1 scale-90 origin-bottom-right" />
    </div>
  );
};
