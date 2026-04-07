# Website

Vite + React app deployed to GitHub Pages.

## Why the MIME error happened

If GitHub Pages serves `src/main.jsx` directly, the browser receives `text/jsx` instead of compiled JavaScript and blocks the module script.

This repo now includes a Pages workflow that builds Vite and publishes the `dist` output.

## Deployment setup

1. Push to the `main` branch.
2. In GitHub, open `Settings -> Pages`.
3. Set `Source` to `GitHub Actions`.
4. Wait for the `Deploy Vite Site to GitHub Pages` workflow to finish.

## Local commands

- `npm run dev` starts local development.
- `npm run build` creates production files in `dist`.
- `npm run preview` previews the production build locally.
