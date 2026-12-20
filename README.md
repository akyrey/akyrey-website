# akyrey-website

My home on the web: [akyrey-website.vercel.app](https://akyrey-website.vercel.app).

Built with Astro and Tailwind CSS. It's a static site with no client framework, and its only
JavaScript runs the theme toggle and the ⌘K command palette.

## Commands

| Command        | What it does                                   |
| -------------- | ---------------------------------------------- |
| `pnpm dev`     | Dev server on `localhost:4321`                 |
| `pnpm build`   | Type-check (`astro check`), then build `dist/` |
| `pnpm preview` | Serve the built site                           |
| `pnpm test`    | Unit tests (Vitest)                            |
| `pnpm lint`    | ESLint, including accessibility rules          |
| `pnpm format`  | Prettier                                       |
| `pnpm icons`   | Regenerate favicons and app icons in `public/` |

## Editing content

- **Add a project:** create `src/content/projects/<slug>.md`. The frontmatter is validated by
  `src/content.config.ts`. Set `featured: true` to show it on the home page (the first five by
  `order` are shown), and pick a `category` from `src/lib/projects.ts`.
- **Update the now page:** edit the entries in `src/pages/now.astro` and bump `NOW_UPDATED` in
  `src/data/site.ts`.
- **Links and contact details:** `src/data/site.ts`.
- **Favicon and app icons:** drawn in `scripts/generate-icons.mjs`; edit it and run `pnpm icons`.
- **Colours and fonts:** the design tokens at the top of `src/styles/global.css`, with light and
  dark values.

## Layout

```text
src/
├── content/projects/   one Markdown file per project
├── components/         header, footer, command palette, project rows
├── data/site.ts        name, nav, socials
├── layouts/            the single base layout
├── lib/                pure helpers (with tests) and the theme toggle
├── pages/              home, work, work/[slug], about, uses, now, 404
└── styles/global.css   tokens, base styles and the prose style
```
