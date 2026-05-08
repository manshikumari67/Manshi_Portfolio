# Manshi Kumari — Portfolio

[![Built with Vite](https://img.shields.io/badge/built%20with-Vite-646cff.svg)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-17.0.0-blue.svg)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4.svg)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer--Motion-Production-orange.svg)](https://www.framer.com/motion/)

A professional developer portfolio showcasing projects, skills, and achievements with a modern dark futuristic UI, built with React, Tailwind CSS, Framer Motion and Vite.

---

## Live Demo

- Live: https://your-live-demo-url.example.com (replace with actual URL)

---

## Project Title

Manshi Kumari — Personal Portfolio

---

## Features

- Smooth scrolling navigation with active section indicator
- Glassmorphism navbar with blur and shadow
- Animated loading screen
- Framer Motion powered animations and transitions
- Interactive project cards with "Learn More" modals
- Responsive, mobile-first layout across common breakpoints
- Modern dark futuristic visual identity with animated cards and hover effects

---

## Tech Stack

- React.js
- Tailwind CSS
- Framer Motion
- Vite

---

## Sections Included

- Hero (intro with profile card)
- About
- Experience / Timeline
- Skills & Core Concepts
- Projects Showcase (featured projects + modals)
- Achievements / Stats
- Contact & Social Links
- Footer

---

## Projects Showcase

Each project entry includes:

- Title and short description
- Tech stack used
- Live / GitHub links
- Learn More modal with full description, architecture, features and visual media

---

## Responsive Design

This portfolio follows a mobile-first, responsive approach with Tailwind responsive utilities. It is optimized for common widths including:

- 320px (small mobile)
- 375px (mobile)
- 768px (tablet)
- 1024px (laptop)
- 1440px+ (large desktop)

Spacing conventions used:

- Mobile: `px-4`
- Tablet: `sm:px-6`
- Desktop: `lg:px-12` / `xl` when needed

Typography scales follow the pattern: `text-5xl` → `md:text-6xl` → `lg:text-7xl` for major headings.

---

## Performance & Animations

- Lightweight Vite build for fast dev HMR and production bundling
- Framer Motion for smooth, interruptible animations that preserve performance
- Lazy-loaded project images and optimized media sizing in modals
- Minimal layout shifts and carefully tuned animation durations for a premium feel

---

## Installation & Setup

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview production build

```bash
npm run preview
```

---

## Folder Structure

A clean, focused structure used by this project:

```
Manshi_Portfolio/
├─ public/
│  └─ resume.pdf
├─ src/
│  ├─ main.jsx
│  ├─ index.css
│  ├─ App.jsx
│  ├─ components/
│  │  ├─ NavBar.jsx
│  │  ├─ HeroSection.jsx
│  │  ├─ FloatingCard.jsx
│  │  ├─ AboutSection.jsx
│  │  ├─ ExperienceSection.jsx
│  │  ├─ SkillSection.jsx
│  │  ├─ ProjectsSection.jsx
│  │  ├─ Achievements.jsx
│  │  ├─ ContactSection.jsx
│  │  └─ Footer.jsx
│  └─ image/
├─ package.json
├─ vite.config.js
└─ README.md
```

> Note: keep components self-contained and prefer small, reusable presentational components.

---

## Future Improvements

- Add automated visual regression tests for responsive breakpoints
- Improve accessibility (ARIA, keyboard navigation for modals, skip links)
- Add unit / integration tests for critical UI components
- Add CMS or headless backend to manage project content dynamically
- Add image optimization pipeline / CDN for faster worldwide delivery

---

## Contact

- GitHub: https://github.com/your-github-username
- LinkedIn: https://www.linkedin.com/in/your-linkedin/
- Email: your-email@example.com

---

Built with passion for modern web experiences.
