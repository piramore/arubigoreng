# arubigoreng

Personal site. Pixel / console / scratchpad theme. Vite + React.

## Edit content

All text, links, publications, projects, notes and the pixel avatar live in `src/content.js`.
Static files (e.g. `cv.pdf`) go in `public/`.

## Develop

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs dist/
npm run preview   # serve dist/ locally
```

## ExifLab at `/exiflab/`

`npm run build` also builds the sibling project `../exiflab` into `dist/exiflab/`.
It must be cloned next to this folder, with `npm install` already run in it.
Rebuild only ExifLab with `npm run build:exiflab`.
`npm run dev` and `npm run preview` serve that build, so rebuild after changing ExifLab.

## Deploy

Upload `dist/` to any static host: GitHub Pages, Netlify, Cloudflare Pages, Vercel.
`base: "./"` in `vite.config.js` keeps paths relative, so subpath hosting works.

## Layout

- `src/content.js`: your content
- `src/styles.css`: theme (light = graph-paper scratchpad, dark = CRT console)
- `src/App.jsx`: page composition
- `src/components/`: TopBar, Tabs, Hero (avatar + boot typing), Links, Publications, Projects, Notes, Shell
- `src/lib/`: hooks (theme, toast, copy, scroll spy) and utils
