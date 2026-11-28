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

### Adding an update
Create `src/content/updates/my-update/index.md`:

    ---
    title: My update
    date: 2026-11-28
    summary: One line shown in lists
    photo: ./photo.jpg
    draft: true
    ---

    Text in Markdown. Math goes between `$` or `$$`. Images use relative paths:
    ![Description](./photo.jpg)

For video, put short clips in `public/media/` and use
`<video controls src="/media/clip.mp4"></video>`, or embed a YouTube video with an
`<iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Description" allowfullscreen></iframe>`.

## Deploying
Pushing to `main` runs `.github/workflows/deploy.yml`. The repository's
Settings → Pages → Source must be set to **GitHub Actions**.

The previous site is kept in `archive/` and is not published.
