# Interactive 2D Portfolio

An interactive, top-down 2D virtual studio portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. Visitors can walk around the studio floorplan using `WASD` / Arrow keys (or click rooms directly) to explore projects, skills, open-source work, career timeline, and contact details.

## Features

- **Animated Pixel Character**: Custom spritesheet-driven character with 10-frame idle, 2-frame idle-to-walk transition, and 24-frame walk cycle (`WASD` / Arrow keys + directional flipping), `Space` to jump, and `J` / `F` to fire a glowing blue energy blast.
- **Walkable 2D Floorplan**: 60fps `requestAnimationFrame` movement with AABB wall & doorway collision detection and proximity `[E] Inspect` prompts.
- **Dynamic 4-Season World (`PPU = 16`)**: `16×16` ground tiles and seasonal trees rendered on a pixel-crisp canvas around the studio, automatically matched to the current month (`Spring`, `Summer`, `Autumn`, `Winter`) via a right-side header dropdown. All 6 rooms, corner plants, studio frame, and café artwork dynamically adapt to the active season via `SeasonContext`.
- **Mobile-Friendly Controls**: Responsive floorplan scaling, tap-to-inspect rooms, and an on-screen touch D-pad on smaller screens.
- **One-Click Resume Download**: Serves your PDF resume from `public/resume.pdf` using `import.meta.env.BASE_URL` via the footer dock and Comms Booth / Notice Board modals. The Vite base path is `/` for deployments hosted at the domain root.
- **Modular 2D Game Architecture**: Separated `config/`, `engine/`, `sprites/`, and `entities/` layers so new NPCs, pets, or mini-game mechanics can be added cleanly.

## Studio Rooms

| Zone | Represents |
| :--- | :--- |
| **Notice Board** *(Header)* | Availability, core stack, navigation tips, neon sign, and Season Dropdown |
| **Coffee & Intro** | About Me, engineering philosophy, and quick facts |
| **Command Center** | Featured Projects (`GoTechy`, `E-Commerce Infra`, `WorkRaze`, `TAQA`, `Redis Rate Limiter`) & Open Source |
| **The Tech Lab** | Languages, Backend/Databases, DevOps/Cloud, and AI/Developer Tooling |
| **Side Quests** | Open-source PRs (`oxynote`, `gke-labs`) & experiments |
| **Timeline Room** | Work experience (`Tensorik`, Freelance) & journey |
| **Comms Booth** | Email copy, GitHub, LinkedIn, and Resume PDF download |

## Project Structure

```text
public/
└── resume.pdf               # Static resume served at /resume.pdf
src/
├── assets/
│   ├── characters/player/   # Idle, transition & walk spritesheets
│   └── nature/              # 16×16 4-season ground & tree tilesets
├── game/
│   ├── config/
│   │   ├── worldConfig.ts   # PPU, floorplan dimensions, room bounds, hotspots & colliders
│   │   └── seasons.ts       # Season metadata, SeasonContext & month-based auto-detection
│   ├── engine/
│   │   ├── collision.ts     # AABB intersection, wall collision & hotspot proximity
│   │   └── usePlayerMovement.ts
│   ├── sprites/
│   │   ├── spriteSheets.ts  # Centralized spritesheet specs (frame sizes, counts, fps)
│   │   └── AnimatedSprite.tsx
│   └── entities/
│       ├── EnergyBlast.tsx  # Blue energy blast projectile entity
│       └── Player.tsx       # Playable character entity
├── data/
│   └── portfolioData.ts     # Bio, projects, skills, experience & social links
└── components/
    ├── world/               # HeaderWall, Floorplan, GrassBackground, FooterHud
    ├── rooms/               # RoomPrimitives, RoomShell & 6 room interiors
    └── ui/                  # InspectModal
```

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Icons**: `lucide-react`

## Fork or Clone

To create your own repository, fork this project on GitHub, then clone your fork. Replace `YOUR-USERNAME` with your GitHub username:

```bash
git clone https://github.com/YOUR-USERNAME/pixel-portfolio.git
cd pixel-portfolio
```

To clone the original repository instead:

```bash
git clone https://github.com/DesirArman007/pixel-portfolio.git
cd pixel-portfolio
```

## Getting Started

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```

## Customization & Adding 2D Assets

- **Portfolio Content**: Edit `src/data/portfolioData.ts`.
- **Resume PDF**: Replace `public/resume.pdf` with your latest PDF (and optionally update `resumeFileName` in `src/data/portfolioData.ts`).
- **New 2D Sprites / Entities**: Place spritesheets in `src/assets/`, register their frame dimensions in `src/game/sprites/spriteSheets.ts`, and render them with `<AnimatedSprite />`.
