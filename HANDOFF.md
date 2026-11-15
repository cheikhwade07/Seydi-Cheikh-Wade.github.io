# Portfolio handoff

This repository contains Seydi Cheikh Wade's React portfolio, published at
`https://seydiwade.wiki` with GitHub Pages.

## Editing content

Most portfolio copy and links live in:

- `src/legacy-app/portfolio-data.js`

Theme-specific presentation lives in the adjacent `portfolio-heist.jsx`,
`portfolio-terminal.jsx`, and `portfolio-editorial.jsx` files. Edit source
files rather than the generated root `index.html` or `assets/` files.

The downloadable resume is `public/SeydiCheikhWade_resume.pdf`. The root copy
of that file, `Resume.jpg`, `index.html`, and `assets/` are deployment outputs.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The build script runs Vite and updates the root `index.html` and `assets/`
directory used by GitHub Pages. Keep `CNAME` set to `seydiwade.wiki`.

Pushing is intentionally separate from building. Review the generated diff,
then commit and push to `main` when the release is ready.
