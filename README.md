# Abhishek's Studio — Interactive 2D Portfolio

An interactive, top-down 2D virtual studio portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. Visitors can walk around the floorplan using `WASD` / Arrow keys (or click rooms directly) to explore projects, skills, open-source work, career timeline, and contact details.

## Features

- **Walkable 2D Floorplan**: 60fps `requestAnimationFrame` movement (`WASD` / Arrow keys) with wall & doorway collision detection.
- **Proximity & Click Inspection**: Walk near any room to trigger an `[E] Inspect` prompt, click any room/card directly, or use the quick-jump pills in the HUD.
- **Mobile-Friendly Controls**: Responsive scaling, tap-to-inspect rooms, and an on-screen touch D-pad on smaller screens.
- **One-Click Resume Download**: Serves your PDF resume directly from `/resume.pdf` via the footer dock and Comms Booth / Notice Board modals.
- **Single-File Content Config**: All bio, projects, skills, open-source PRs, experience, and social links live in `src/data/portfolioData.ts`.

## Studio Rooms

| Zone | Represents |
| :--- | :--- |
| **Notice Board** *(Header)* | Availability, core stack, and navigation tips |
| **Coffee & Intro** | About Me, engineering philosophy, and quick facts |
| **Command Center** | Featured Projects (`GoTechy`, `E-Commerce Infra`, `WorkRaze`, `TAQA`, `Redis Rate Limiter`) & Open Source |
| **The Tech Lab** | Languages, Backend/Databases, DevOps/Cloud, and AI/Developer Tooling |
| **Side Quests** | Open-source PRs (`oxynote`, `gke-labs`) & experiments |
| **Timeline Room** | Work experience (`Tensorik`, Freelance) & journey |
| **Comms Booth** | Email copy, GitHub, LinkedIn, and Resume PDF download |

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Icons**: `lucide-react`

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

## Customization

- **Portfolio Content**: Edit `src/data/portfolioData.ts`.
- **Resume PDF**: Replace `public/resume.pdf` with your latest resume PDF (and optionally update `resumeFileName` in `src/data/portfolioData.ts`).
