# Mother - The First Home

A cinematic Mother's Day tribute landing page built with Next.js. The page is designed as an emotional, premium storytelling experience with realistic mother-and-child imagery, smooth motion, glassmorphism panels, dark/light emotional modes, floating hearts, music controls, and responsive layouts.

## Features

- Fullscreen cinematic hero section
- Realistic generated image assets for hero, timeline, gallery, and final tribute
- Dark and light emotional mode toggle
- Smooth scrolling with Lenis
- Scroll progress indicator
- Floating music control
- Animated cursor glow
- Floating particles and click hearts
- Storytelling section about a mother's love and care
- Animated timeline cards for first words, first steps, feeding, sickness, and dreams
- Dark cinematic sacrifices section
- Responsive memories gallery
- Animated love counter
- Mobile-first responsive design

## Tech Stack

- React
- Next.js App Router
- Tailwind CSS
- Framer Motion
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- Lucide React icons
- CSS glassmorphism, gradients, particles, and custom animations

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Project Structure

```text
app/
  globals.css   Main theme, layout, animation, and responsive styles
  layout.js     Root metadata and layout
  page.jsx      Landing page sections and interactive behavior

public/images/
  Generated realistic visual assets used across the page
```

## Notes

The visual direction focuses on a warm, emotional Mother's Day experience using soft pink, cream, rose gold, and cinematic dark-mode contrast. The image assets are stored locally in `public/images`, so the page does not depend on external image URLs.
