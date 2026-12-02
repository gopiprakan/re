# Gopiprakan S — Personal Portfolio

A React and TypeScript portfolio based on the content of Gopiprakan’s existing portfolio. The portrait, biography, résumé, education, skills, experience, achievements, certificates, coding profiles and case studies are carried over from the original site.

The hero uses scroll-linked portrait, background and orbit layers. Project images move within clipped frames in browsers with CSS view timeline support. Visitors can search projects, open case studies, navigate through the command palette (Ctrl/Cmd + K) and view or download the original résumé. Project enquiries open an email draft in the visitor’s mail app.

## Development

Use Node.js 22. Install dependencies with `npm ci` and run `npm run dev`. The production command `npm run build` checks TypeScript and writes the static site to `dist/`. Run `npm run preview` to inspect the build.

Portfolio records are in `src/data/`. The original profile photograph and résumé are in `public/`. Hero and project depth styles are in `src/styles/depth.css`.

GitHub Pages builds and deploys the site from `main`. Relative asset paths also work on a Vercel project using the Vite preset.
