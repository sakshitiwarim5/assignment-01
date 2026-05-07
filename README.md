# Frontend Developer Assignment - TechniDox

Recreation of the TechniDox home page design using Nuxt 3, Vue 3, and TailwindCSS.

## Project Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

## Tech Stack
- **Framework**: Nuxt 3 (Vue 3)
- **Styling**: TailwindCSS
- **Icons**: Custom SVG icons
- **Fonts**: Inter (via Google Fonts)

## Features & Implementation Notes
- **Visual Fidelity**: Used exact hex codes and font weights from the design. Implemented a custom CSS grid background.
- **Interactivity**: 
  - Responsive Navbar with mobile toggle.
  - Floating "glass" cards with slow-pulse animations.
  - Interactive buttons with hover states.
- **Responsiveness**: Fully fluid layout from mobile (375px) to ultra-wide desktop.

## Tradeoffs & Shortcuts
- **Floating Cards**: Used CSS animations for the floating effect to keep it lightweight without external libraries.
- **Assets**: Created custom SVG versions of the icons and cards to ensure high-resolution scaling and fast load times.
