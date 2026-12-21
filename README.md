# Developer Portfolio — Antonio Ramos

A bilingual portfolio built with Astro, TypeScript and Tailwind CSS, with the
compact visual identity, system-default theme toggle and static pages.

## Current status

- Package version: **0.2.0**. Version 0.3.0 has not been released or tagged.
- Phase 05: project presentation and mobile refinements accepted by Antonio;
  integration into main remains pending.
- Phase 06: bilingual profile and background implemented in the review branch;
  content and visual acceptance pending.
- Visual redesign: compact mobile header, image-led project cards, original project
  logos, shorter profile and public email contact. Awaiting mobile/desktop review.
- Production: [GitHub Pages](https://antoniox36.github.io/).
- Review: [PR #1](https://github.com/Antoniox36/antoniox36.github.io/pull/1).
  A separate private Sites copy supports phone review; it is not production hosting.
- License: not yet defined.

## Content

| Project          | Presentation                                                                          |
| ---------------- | ------------------------------------------------------------------------------------- |
| PREVEX           | Occupational risk management; simplified interactive risk matrix                      |
| Sistema Atenea   | Tutoring management; original application screenshots                                 |
| AireCentinela AI | Environmental monitoring; explicitly synthetic demo data                              |
| DexNova          | Personal Android project in development; technical overview, no private source or APK |

The homepage features two projects and compact links to the remaining two. Full
demos and galleries belong to case pages. It also contains an academic profile, working approach, education and
learning milestones, and technologies used in projects. It does not assign skill
percentages or claim unverified employment, qualifications or product releases.

Spanish routes use `/` and `/proyectos/`; English routes use `/en/` and
`/en/projects/`. Four case studies in each language bring the total to 12 pages.
The language switch preserves the current project route.

## Development

Use the Node.js version in `.node-version` (24.24.0) and npm (validated with 11.21.3).

```bash
git clone https://github.com/Antoniox36/antoniox36.github.io.git
cd antoniox36.github.io
npm ci
npm run dev -- --background
```

Open http://localhost:4321. Manage the background server with:

```bash
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

| Command                | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| `npm run check`        | Astro and TypeScript diagnostics            |
| `npm run lint`         | ESLint checks                               |
| `npm run lint:fix`     | Apply supported lint fixes                  |
| `npm run format`       | Format source and documentation             |
| `npm run format:check` | Check formatting                            |
| `npm test`             | Seven motion regression tests using Node.js |
| `npm run build`        | Generate static output in `dist/`           |
| `npm run preview`      | Preview the production build locally        |
| `npm run validate`     | Check, lint, format, tests and build        |

## Architecture and delivery

Astro components render typed data from `src/data/`. Client JavaScript is limited
to themes, project demonstrations, galleries and progressive animations. Content
remains visible without the motion script. Reduced motion and keyboard focus are
handled explicitly. No backend or database is required.

Pull requests run `ci.yml` with read-only permissions. `deploy.yml` validates and
publishes main to GitHub Pages. Passing a build does not replace visual review or
prove that an unpublished branch is live.

## Documentation

- [Current context and next step](docs/CONTEXTO.md)
- [Progress and historical records](docs/PROGRESO.md)
- [Architecture](docs/ARQUITECTURA.md)
- [Technical decisions](docs/DECISIONES.md)
- [Review evidence and limitations](docs/REVISION_2026-12-19.md)
- [Changelog](CHANGELOG.md)

[Antonio Ramos on GitHub](https://github.com/Antoniox36)
