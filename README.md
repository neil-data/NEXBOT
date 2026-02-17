NexBot

NexBot is a futuristic AI automation landing page built using modern frontend technologies and immersive 3D elements. The project focuses on delivering a premium startup-level user interface with smooth animations and optimized performance.

Overview

NexBot represents a next-generation AI bot platform concept. This frontend-only implementation demonstrates advanced UI/UX design, 3D integration, and modern web architecture.

Tech Stack

Core:

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

3D and Animation:

- Spline
- @react-three/fiber
- @react-three/drei
- Three.js
- GSAP (ScrollTrigger)
- Lenis (Smooth Scrolling)

Design System

Theme: Dark Futuristic

Primary Background: #000000  
Secondary Background: #0F0F14  
Accent Purple: #8A2BE2  
Accent Pink: #FF2D95  
Text: #FFFFFF

Project Structure

/app
/components
Hero.tsx
Features.tsx
Timeline.tsx
Pricing.tsx
Footer.tsx
ThreeScene.tsx
/lib
animations.ts
/styles
globals.css
page.tsx

Features

- Full-screen 3D hero section with Spline integration
- Scroll-triggered animations
- Interactive timeline section
- Glassmorphism UI components
- Neon accent hover effects
- Smooth scrolling experience
- Fully responsive layout

Performance Considerations

- Dynamic imports for 3D components
- Lazy loading of heavy assets
- Optimized animations
- Clean and modular structure

Getting Started

1. Clone the repository

git clone https://github.com/your-username/nexbot.git
cd nexbot

2. Install dependencies

npm install

3. Run the development server

npm run dev

Open http://localhost:3000 in your browser.

Deployment

Recommended platforms:

- Vercel
- Netlify

Ensure 3D assets are optimized before deploying to production.

Author

Neil
