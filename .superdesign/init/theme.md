# Theme

## Compact token summary

- Primary blue: `#0066ff`
- Brand orange: `#ff5421` / `#f58634`
- Dark background: `#0c1222`
- Surface light: `#f8fafc`
- Body font: Plus Jakarta Sans
- Brand font: Michroma
- Breakpoints: xs 440px; Tailwind defaults for sm/md/lg/xl
- Radius: Tailwind rounded-xl/2xl/3xl
- Shadow: layered blue/slate shadows

## Raw sources

### `tailwind.config.js`

```tsx
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '440px',
      },
      colors: {
        brand: {
          orange: '#ff5421',
          'orange-bright': '#ff6f04',
          'orange-deep': '#ae500a',
          'orange-subtle': '#fae3d2',
          blue: '#0066ff',
          'blue-dark': '#0052cc',
          'blue-light': '#eff6ff',
          cyan: '#38bdf8',
        },
        navy: {
          deep: '#060c18',
          card: '#0a1224',
          surface: '#0f1b33',
          border: '#1a2847',
        },
        dark: {
          pure: '#000000',
          charcoal: '#090f1d',
          surface: '#111927',
          card: '#152033',
          border: '#1f2e48',
        },
        surface: {
          light: '#f4f7fb',
          muted: '#eef2f6',
          secondary: '#f9fbfd',
        }
      },
      fontFamily: {
        brand: ['Michroma', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'sonar-ping': 'sonarPing 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'orbit': 'orbit 6s linear infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        sonarPing: {
          '75%, 100%': { transform: 'scale(2)', opacity: '0' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        }
      }
    }
  },
  plugins: [],
}

```

### `src/index.css`

```tsx
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --brand-orange: #f58634;
    --brand-orange-bright: #ff6f04;
    --brand-orange-deep: #ae500a;
    --brand-orange-subtle: #fae3d2;
  }

  html, body {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background-color: #0c1222;
    color: #ffffff;
    overflow-x: clip;
    max-width: 100%;
    width: 100%;
  }

  #root {
    overflow-x: clip;
    max-width: 100%;
    width: 100%;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-track {
    background: #131313;
  }
  ::-webkit-scrollbar-thumb {
    background: #2a2a2a;
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #f58634;
  }
}

/* Glassmorphism utilities */
.glass-panel {
  background: rgba(19, 19, 19, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.glass-panel-hover {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.glass-panel-hover:hover {
  background: rgba(30, 30, 30, 0.85);
  border-color: rgba(245, 134, 52, 0.3);
  transform: translateY(-3px);
  box-shadow: 0 12px 30px -10px rgba(245, 134, 52, 0.15);
}

.glass-card-bright {
  background: linear-gradient(135deg, rgba(33, 37, 41, 0.85) 0%, rgba(19, 19, 19, 0.95) 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.6);
}

/* AI Sonar & Radar Animation */
.ai-sonar {
  position: relative;
}
.ai-sonar::before,
.ai-sonar::after {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 9999px;
  border: 2px solid #ff6f04;
  opacity: 0.8;
  animation: sonarWave 2.5s cubic-bezier(0, 0.2, 0.8, 1) infinite;
}
.ai-sonar::after {
  animation-delay: 1.25s;
}

@keyframes sonarWave {
  0% {
    transform: scale(0.9);
    opacity: 0.9;
  }
  50% {
    opacity: 0.5;
  }
  100% {
    transform: scale(1.85);
    opacity: 0;
  }
}

/* Floating particles animation */
@keyframes floatParticle {
  0% {
    transform: translateY(0) scale(0.8);
    opacity: 0;
  }
  50% {
    opacity: 0.9;
  }
  100% {
    transform: translateY(-24px) scale(1.2);
    opacity: 0;
  }
}

.particle-spark {
  position: absolute;
  pointer-events: none;
  animation: floatParticle 2s ease-in-out infinite;
}

/* Gradient text helpers */
.text-gradient-orange {
  background: linear-gradient(135deg, #ff6f04 0%, #f58634 50%, #fcd34d 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.text-gradient-silver {
  background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 50%, #94a3b8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Marquee infinite scroll container */
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 35s linear infinite;
}

.marquee-track:hover {
  animation-play-state: paused;
}

@keyframes marquee {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Universal Typography: Plus Jakarta Sans across the entire project */
html, body, button, input, select, textarea {
  font-family: 'Plus Jakarta Sans', sans-serif;
}

/* Brand Typography: Preserved for Asthasoft name exclusively */
.brand-text, .brand-text * {
  font-family: 'Michroma', sans-serif !important;
  letter-spacing: 1px;
}

/* Hero Section Typography (Plus Jakarta Sans) */
.hero-title-light {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 2.75rem;
  font-weight: 400; /* Regular */
  letter-spacing: -0.02em;
  margin-bottom: 0.25rem;
}

@media (max-width: 640px) {
  .hero-title-light {
    font-size: 1.85rem;
  }
}

@media (max-width: 380px) {
  .hero-title-light {
    font-size: 1.6rem;
  }
}

.hero-title-bold {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 3.5rem;
  font-weight: 800; /* Extra Bold */
  letter-spacing: -0.03em;
  line-height: 1.1;
}

@media (max-width: 640px) {
  .hero-title-bold {
    font-size: 2.35rem;
  }
}

@media (max-width: 380px) {
  .hero-title-bold {
    font-size: 1.95rem;
  }
}

.hero-description {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 1rem;
  font-weight: 400;
  color: #cbd5e1; /* Soft muted white */
  line-height: 1.6;
  max-width: 540px;
}

.cta-button {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  padding: 12px 24px;
  border-radius: 4px;
}

/* Tech Stack Domain Cards Stacking on Mobile and Desktop */
.tech-domain-card {
  position: -webkit-sticky;
  position: sticky;
  top: calc(6.75rem + var(--card-index, 0) * 6px);
  z-index: calc(10 + var(--card-index, 0));
  will-change: transform;
}

@media (min-width: 1024px) {
  .tech-domain-card {
    top: calc(6.8rem + var(--card-index, 0) * 14px);
  }
}

```
