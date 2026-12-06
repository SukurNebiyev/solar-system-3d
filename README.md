# Interactive 3D Solar System

An interactive 3D Solar System visualizer built with **React 19**, **Three.js**, **React Three Fiber**, **Framer Motion**, and **Tailwind CSS**.

**Live Demo:** [3dgezegen-menim-ilk-kodum.vercel.app](https://3dgezegen-menim-ilk-kodum.vercel.app)

## Features

- **3D Orbital Simulation:** All 8 planets (Mercury through Neptune) orbiting the Sun inside a 5,000-star procedural starfield (`@react-three/drei`).
- **Smooth Camera Tracking:** Click any planet to smoothly focus and follow it with interpolated camera transitions (`OrbitControls` + `useFrame` lerp).
- **Animated Planet Info Panel:** Glassmorphic sidebar powered by Framer Motion displaying each planet's overview, distance from the Sun, orbital speed, and relative scale.
- **Interactive Controls:** Full orbit rotation, zoom, pan, and a one-click **Reset View** control.

## Tech Stack

- **Frontend:** React 19, Vite 7, Tailwind CSS v4
- **3D Graphics:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animations:** Framer Motion
- **Deployment:** Vercel

## Project Structure

```text
src/
├── components/
│   ├── Scene.jsx       # Three.js Canvas, Starfield, OrbitControls & CameraController
│   ├── Sun.jsx         # Central Sun mesh and lighting
│   ├── Planet.jsx      # Individual planet meshes & orbital motion
│   └── UIOverlay.jsx   # HUD header, Reset View button & Framer Motion detail sidebar
├── data/
│   └── planets.js      # Solar system planet parameters and descriptions
└── App.jsx             # Root state management (selected planet & view reset)
```

## Getting Started

```bash
git clone https://github.com/SukurNebiyev/solar-system-3d.git
cd solar-system-3d
npm install
npm run dev
```
