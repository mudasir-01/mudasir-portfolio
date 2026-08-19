# Muhammad Mudasir — Portfolio

A premium, modern frontend developer portfolio built with React, Vite, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production build is output to `dist/`.

## Project structure

```
src/
├── components/       # One component per section (Navbar, Hero, About, ...)
├── data/
│   └── portfolioData.js   # All editable content: profile info, projects, skills, etc.
├── App.jsx
├── main.jsx
└── index.css          # Design tokens + all styles
```

## Editing content

Almost everything on the site (name, links, projects, skills, education, experience)
lives in `src/data/portfolioData.js`. To add a new project, add another object to the
`projects` array — the Projects section renders them automatically.

## Resume

Add your resume PDF at `public/resume.pdf` — the "Download Resume" button in the hero
links to `/resume.pdf`.

## Contact form

The contact form validates input client-side but is not wired to a backend yet.
To make it send real emails, connect a service like [EmailJS](https://www.emailjs.com/)
or [Formspree](https://formspree.io/) inside `handleSubmit` in
`src/components/Contact.jsx`.

## Notes

- Fonts (Space Grotesk, Inter, JetBrains Mono) are loaded from Google Fonts in `index.html`.
- Respects `prefers-reduced-motion` for users who prefer reduced animation.
- Fully responsive: desktop, tablet, and mobile.
