# Portfolio Generator

A small Next.js (13) project that generates a developer portfolio. It uses React, Tailwind CSS, and a few remark plugins for markdown processing.

**Live Demo:** https://portfoliogenerator-murex.vercel.app/

## Features
- Next.js 13 app
- TypeScript support
- Tailwind CSS for styling
- Markdown processing with remark, remark-gfm, and remark-html
- Iconography via lucide-react

## Requirements
- Node.js (recommended v18+)
- npm (or your preferred package manager)

## Quick start (Windows PowerShell)
1. Install dependencies

```powershell
npm install
```

2. Run the development server

```powershell
npm run dev
```

3. Build for production

```powershell
npm run build
npm run start
```

4. Run the linter

```powershell
npm run lint
```

## Available scripts
The following npm scripts are defined in `package.json`:

- `dev` - Start Next.js in development mode (next dev)
- `build` - Build the production app (next build)
- `start` - Start the production server (next start)
- `lint` - Run Next.js' ESLint configuration (next lint)

## Project structure
```
pages/
  _app.tsx       # App entry
  index.tsx      # Home page
  api/
    hello.ts     # Example API route
public/          # Static assets
styles/          # Global CSS (includes Tailwind)
```

## Dependencies
Key dependencies:

- next ^13.5.11
- react ^18
- react-dom ^18
- tailwindcss ^3
- lucide-react ^0.545.0
- remark, remark-gfm, remark-html

Dev dependencies include TypeScript, ESLint, PostCSS, Autoprefixer, and types for React/Node.

## Developer notes
Small, non-functional improvements were made to improve readability and maintainability:
- `pages/index.tsx`: added TypeScript state types, helper functions, and friendly comments to make the code easier to scan and maintain.
- `pages/_app.tsx`, `pages/api/hello.ts`, `next.config.js`, `tailwind.config.ts`, and `styles/globals.css`: added brief comments explaining intent and where to extend functionality.

Run `npm run check` to run ESLint and TypeScript checks locally.

## Deploying to GitHub Pages (automatic)

This repository includes a GitHub Actions workflow that builds and exports the Next.js app (using `next export`) and publishes the generated static `out/` directory to the `gh-pages` branch.

How to use:

1. Commit and push your changes to the `main` branch.
2. Actions will run automatically and publish to the `gh-pages` branch when the workflow succeeds.
3. Enable GitHub Pages for the repository:
  - Go to repository Settings → Pages
  - Source: `gh-pages` branch
  - Save — the site will be served from the branch's root.

Notes:
- The workflow uses the built-in `GITHUB_TOKEN`, so no extra secrets are required for basic publishing.
- The `export` script (`npm run export`) runs `next build && next export` and produces a static `out/` directory.
- This approach works well for static Next.js sites that rely on `next export` friendly features.
