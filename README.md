# Ali Mohammad — Portfolio

A bilingual portfolio built with Next.js, TypeScript, and the App Router.

Includes Arabic and English content, Arabic RTL layout with Alexandria typography, dark/light themes, project filtering, and an EmailJS contact form. Language and theme preferences are saved locally as `portfolio-language` and `portfolio-theme`.

## Requirements

- Node.js 20.9 or newer
- pnpm

## Local development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server. |
| `pnpm typecheck` | Generate Next.js route types and check TypeScript. |
| `pnpm build` | Build for the Next.js server. |
| `pnpm start` | Run the production server after building. |
| `pnpm build:static` | Export the site to `out/` using `/my-portfolio` as the base path. |
| `pnpm run deploy` | Build the static export and publish `out/` through `gh-pages`. |

Run `pnpm run deploy` when you want to publish the site.

## Build configuration

`NEXT_PUBLIC_BASE_PATH` sets the URL prefix and defaults to an empty string.

`NEXT_STATIC_EXPORT=true` enables static export. The `build:static` script sets both this option and `NEXT_PUBLIC_BASE_PATH=/my-portfolio` for GitHub Pages. The export includes `.nojekyll` so GitHub Pages serves the `_next` assets.

The server-rendered page starts in English. After hydration, the saved language or browser language is applied, along with its layout direction. React controls the localized title, description, and theme-color tags. A small head script applies the document's saved language and theme before paint without reading browser APIs on the server.

## Project structure

```text
src/
├── app/
│   ├── layout.tsx       # Metadata, preference bootstrap, and global styles
│   ├── page.tsx         # Server entry point
│   └── providers.tsx    # Client language provider
├── components/
│   ├── Portfolio.tsx    # Interactive portfolio
│   └── ContactForm.tsx  # EmailJS contact form
├── lang/
│   ├── ar.ts            # Arabic content
│   ├── en.ts            # English content
│   └── index.tsx        # Language provider and helpers
├── data.ts              # Language-independent data
└── useTheme.ts          # Theme handling
public/cv.pdf            # Downloadable CV
```

Styling and interactions use Tailwind CSS 4, Motion, and Lucide icons.
