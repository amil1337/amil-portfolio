# Amil Ibrahimli’s portfolio

A single-page portfolio for a Bilkent Computer Engineering student, with six chapters in order: Home, Projects, About, Photography, Books, and Contact. The header also opens the CV PDF. The site uses React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lenis, and OGL.

## Run locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3102/`.

## Verify and build

```sh
npm run lint
npx tsc -b
npm run build
npm run preview -- --port 4173
```

Vite writes the production files to `dist/`. The preview URL is `http://localhost:4173/`. After editing content, check the site on narrow and wide screens, including keyboard navigation, reduced motion, and the CV preview. Visit `/#books` to review the same collection in development and production.

## Edit content

| Content | Source |
| --- | --- |
| Chapter labels, section headings, and introductions | [src/data/site.ts](./src/data/site.ts) |
| Hero, biography, education, scholarships, skills, and social links | [src/data/profile.ts](./src/data/profile.ts) |
| Project cards, filter categories, and detail notes | [src/data/projects.ts](./src/data/projects.ts) |
| Photo order, titles, captions, and alt text | [src/data/photography.ts](./src/data/photography.ts) |
| Books, covers, and personal reflections | [src/data/books.ts](./src/data/books.ts) and [BOOKS.md](./BOOKS.md) |
| CV document | [public/cv.pdf](./public/cv.pdf) |
| Browser, search, Open Graph, and Twitter metadata | [index.html](./index.html) |
| Type, color, and layout | [src/index.css](./src/index.css) and [DESIGN.md](./DESIGN.md) |

See [CONTENT.md](./CONTENT.md) for editorial guidance and [Adding photographs](./public/media/photography/README.md) for file and gallery instructions.

## Print or share

Open **CV** to view the document on the site. Use the PDF viewer to print, or select **Download PDF** below the preview. Replace `public/cv.pdf` to update both the viewer and the download.

Set `VITE_SITE_URL` to the public HTTPS origin in the production build environment so sharing services receive an absolute portrait URL. Local builds can use the relative portrait path.

## Third-party component

The portfolio includes React Bits Flex Carousel under its [component license](./public/licenses/react-bits.txt). Books adapts the supplied [Cue 3D Book Carousel reference](https://21st.dev/@aloksivastava1025/components/cue-3d-book-carousel-reading-mode) in `src/components/ui/`.
