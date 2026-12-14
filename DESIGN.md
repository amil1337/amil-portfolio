# Amil Ibrahimli Portfolio Design

The portfolio uses an editorial layout with dashed column guides, oversized typography, and a dark photography section. The main navigation follows the page order from Home to Projects, About, Photography, Books, and Contact, with a CV action in the header.

## Layout and navigation

- [.swiss-frame and .swiss-grid](./src/index.css) share the same column boundaries as the background guides. The content is capped at 1440 px, with 12 columns on desktop and four below 1024 px. The main headings begin on column five on desktop.
- Projects has two featured cards followed by All projects. The longest editorial heading uses “Keeping track” below 400 px. Index rows share a minimum height at each breakpoint and allow technology labels to wrap. On desktop, the preview starts near the pointer and adjusts to the viewport edges.
- The Photography carousel fills the viewport width. The section heading and photo captions align with the page layout. The fixed header and bottom dock appear on the first screen, and the bottom capsules share a height and use fixed widths at each breakpoint.

| Layer | `z-index` |
| --- | --- |
| Photography slides | 45 |
| Bottom chapter dock | 46 |
| Mobile navigation panel | 47 |
| Fixed header | 48 |
| Open book | 49 |
| Project details, CV, and full-size photo dialogs | Browser top layer |

## Color and typography

| Token | Value | Use |
| --- | --- | --- |
| `--surface-canvas` | `#FAFAFA` | Main page |
| `--surface-elevated` | `#FFFFFF` | Raised surfaces and sheets |
| `--surface-subtle` | `#F1F1EE` | Tags and secondary surfaces |
| `--books-paper` | `#F3F1EC` | Shelf and open book |
| `--ink-primary` | `#0D0E11` | Headings, body text, and primary actions |
| `--ink-secondary` | `#525660` | Secondary text |
| `--ink-muted` | `#6B707B` | Metadata and index numbers |
| `--accent-cobalt` | `#1D4ED8` | Links, focus rings, and primary hover states |
| `--grid-hairline` | `rgba(13, 14, 17, 0.075)` | Dashed layout guides |
| `--darkroom-ground` | `#090A0C` | Photography backdrop |
| `--darkroom-surface` | `#13151A` | Photo viewer |
| `--darkroom-ink` | `#F4F4F0` | Dark-surface text |

Instrument Sans is the main typeface. Instrument Serif is used for photo titles in the full-size viewer and selected spine layouts. JetBrains Mono is used for the Ankara clock, frame counter, and technical metadata.

| Type style | Size | Weight | Line height |
| --- | --- | --- | --- |
| Hero heading | `clamp(3.35rem, 10.2vw, 9.25rem)` | 500 | 0.93 |
| Section heading | `clamp(2.15rem, 4.9vw, 4.4rem)` | 500 | 1.02 |
| Editorial lead | `clamp(1.3rem, 2.35vw, 2.05rem)` | 400 | 1.3 |

## Motion and interaction

- [VerticalCutReveal](./src/components/motion/VerticalCutReveal.tsx) animates text with native transform and opacity transitions. Section titles reveal as they enter the viewport. Primary buttons change color on hover while staying in place.
- [usePageScroll](./src/lib/usePageScroll.ts) uses Lenis for vertical wheel smoothing and dock navigation. Fragment links use the browser’s anchor behavior, with a 64 px header offset. The Photography carousel handles horizontal input locally. The bookshelf follows the page’s vertical scroll. Open dialogs scroll independently. Touch retains browser scrolling. The reduced-motion preference disables wheel smoothing and makes programmatic jumps immediate.
- [PhotographySection](./src/components/sections/PhotographySection.tsx) mounts its WebGL carousel within 1100 px of the viewport. The opening prioritizes the centered original and loads nearby slides. The lens deforms the outer slides, with vertical travel limited to keep their top and bottom edges in view. Selecting a photo enlarges it in the carousel and blurs the visible neighbors. The still gallery supports reduced motion and browsers without WebGL. Reserve the lightbox action’s height before the carousel mounts so later chapter anchors stay aligned.

## Books

- Books follows the darkroom with warm paper and a shared, unmarked baseline. The shelf uses tight gaps and centers the selected cover. A shallow turn brings the outer volumes flush with the column edges when a row has enough books, while preserving the jacket proportions. The ends of the collection show the remaining books on each side. Use material shading on the book surfaces and let the covers supply the color.
- The shelf adapts Cue’s 3D reading carousel. As the position changes, intermediate poses blend the width, position, and angle of each volume. The first turn begins when the cover reaches just below the viewport center. The shelf sticks in view through the collection and releases after the last book. Reduced motion selects discrete poses along the same scroll range. The centered book lifts first and then swings open at its spine. Both paper surfaces meet at the shaded binding and sit over layered page edges. The right leaf holds the optional reflection, and the spread stays within the shelf on narrow displays.

## Image delivery

The hero uses `profile-hero.webp`. About loads the larger portrait as it approaches the viewport. The carousel prepares display-sized textures from the original photos and uploads them one at a time. It retains the current gallery's textures while browsing to avoid uploads on return. The carousel fetches a slide’s configured WebP fallback if its original fails to load. The full-size viewer uses the original file. Photo order, captions, locations, and accessibility descriptions come from [src/data/photography.ts](./src/data/photography.ts).

The bookshelf mounts near the viewport, lazily decodes local covers, and caches each sampled palette. Its transforms follow the page’s scroll position. The cover assets are served from `public/images/books`.

## Accessibility and print

- Keep the skip link first in the tab order. The header and chapter dock have separate navigation landmarks. Project filters announce the visible count and report an empty result when needed.
- Project details, CV, and photo dialogs use native modal focus handling. Restore focus to the opener when a dialog closes. Project details and the lightbox support arrow-key browsing and wrap through their source lists.
- The CV dialog embeds the original PDF in the browser’s viewer. The footer provides a download and a direct link to the same document.
- The gallery shows loading and image failure feedback and announces the selected photo in both viewing modes. Decorative logos and secondary portraits use empty alt text.

## Component references

- [Vertical Cut Reveal by Daniel Petho](https://21st.dev/@danielpetho/components/vertical-cut-reveal)
- [Cue 3D Book Carousel](https://21st.dev/@aloksivastava1025/components/cue-3d-book-carousel-reading-mode)
- [React Bits Flex Carousel](https://reactbits.dev/components/flex-carousel)
- [Lenis](https://github.com/darkroomengineering/lenis)
