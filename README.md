# Jonah's Personal Website &amp; Portfolio
Link: [jonahjlee.github.io](https://jonahjlee.github.io/)

Built with [Astro](https://astro.build).

## Local preview
Needs Node.js 22.23.4 or newer (`nvm install` picks up the version in `.nvmrc`).

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # writes the published site to dist/

## Editing
- Links and courses: `src/data.ts`
- Updates (projects and posts): `src/content/updates/<slug>/index.md`. `summary` and `photo` are optional; without a photo an icon is shown (`src/components/PlaceholderIcon.astro`). `draft: true` hides an update from the published site
- Resume: replace `public/resume.pdf`
- Colours and type: `src/styles/global.css`

## Deploying
Pushing to `main` runs `.github/workflows/deploy.yml`. The repository's
Settings → Pages → Source must be set to **GitHub Actions**.

The previous site is kept in `archive/` and is not published.
