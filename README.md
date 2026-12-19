# Developer Portfolio — Antonio Ramos

Personal developer portfolio built with Astro, TypeScript and Tailwind CSS.

## Overview

A modern, responsive and accessible website designed to present my
software development projects, technical skills, academic experience
and professional growth.

## Project status

- Version: 0.2.0
- Status: Under development
- Deployment: GitHub Pages via GitHub Actions
- License: Not yet defined

## Technology stack

| Technology   | Purpose                           |
| ------------ | --------------------------------- |
| Astro        | Static site generation            |
| TypeScript   | Type safety and application logic |
| Tailwind CSS | Styling and responsive design     |
| Lucide       | Icon library                      |
| Node.js      | Development environment           |
| npm          | Dependency management             |
| ESLint       | Code quality                      |
| Prettier     | Code formatting                   |

## Requirements

- Node.js 24.24.0
- npm 11.21.3
- Git

## Getting started

Clone the repository:

```bash
git clone https://github.com/Antoniox36/antoniox36.github.io.git
cd antoniox36.github.io
npm ci
npm run dev
```

The development server is available at http://localhost:4321.

## Available commands

| Command              | Description                 |
| -------------------- | --------------------------- |
| npm run dev          | Start development server    |
| npm run build        | Generate production build   |
| npm run preview      | Preview production build    |
| npm run check        | Validate types              |
| npm run lint         | Analyze code quality        |
| npm run lint:fix     | Fix supported lint issues   |
| npm run format       | Format project files        |
| npm run format:check | Verify code formatting      |
| npm run validate     | Run all project validations |
| npm test             | Run motion regression tests |

## Implemented and planned features

- Responsive and minimalist interface.
- Light and dark themes.
- English and Spanish support.
- Software project showcase.
- Technical skills.
- Academic and professional trajectory.
- Accessibility and SEO.
- Automated deployment.

## Documentation

- [Development context](docs/CONTEXTO.md)

- [Development progress](docs/PROGRESO.md)
- [Architecture](docs/ARQUITECTURA.md)
- [Technical decisions](docs/DECISIONES.md)
- [Changelog](CHANGELOG.md)

## Author

Antonio Ramos

[GitHub — Antoniox36](https://github.com/Antoniox36)

---

Currently under development.

## Digital Workspace

The portfolio features a developer-oriented visual identity,
bilingual navigation, featured
projects and a categorized technology stack.

### Featured projects

- PREVEX
- Sistema Atenea
- AireCentinela AI

### Deployment

The website uses GitHub Actions to validate and build the
Astro project before publishing the generated static files
to GitHub Pages.

Production URL: https://antoniox36.github.io/

### Current development priorities

- Individual project case studies.
- Professional and academic journey.
- Light theme refinement.
- Responsive and accessibility improvements.
- Automated testing.

## Revision visual y funcional - 2026-12-15

### Current development status

The portfolio includes three individual product experiences:

- PREVEX: interactive risk assessment demonstration.
- Sistema Atenea: original application screenshots.
- AireCentinela AI: simulated environmental monitoring.

The website supports Spanish and English, light and dark
themes, and responsive layouts.

Demonstrations are simplified web implementations.
Environmental measurements are synthetic.

Version 0.2.0 remains active while the visual redesign
for version 0.3.0 is being developed.

## Review status — December 19, 2026

Version 0.2.0 remains active. The latest production workflow for main commit
`02432e8` succeeded. The current review fixes the previously empty motion component
and repairs historical documentation. Pull requests run validation without deploying.

`npm run validate` includes motion regression tests using Node.js. Browser acceptance
of layout, themes and animations remains required before releasing 0.3.0.
See [technical review](docs/REVISION_2026-12-19.md) for evidence and limitations.
