# Adding photographs

1. Put the original image in `public/media/photography/`. The site supports JPG, PNG, WebP, and AVIF.
2. Add an entry in [src/data/photography.ts](../../../src/data/photography.ts) with a unique `id`. Place it where it should appear in the gallery.
3. Set `src` to a public URL beginning with `/media/photography/`. Set `aspectRatio` to the width divided by the height to reserve space before the slide loads.
4. Optionally set `previewSrc` to a WebP in `public/media/photography/previews/` as a fallback for the gallery.
5. Set the `title`, `location`, `caption`, and `alt` separately. Use the caption for a short personal observation and the alt text for what is visible in the image. Check details that the image alone cannot confirm.

```ts
{
  id: 'evening-walk',
  src: '/media/photography/evening-walk.jpg',
  previewSrc: '/media/photography/previews/evening-walk.webp',
  aspectRatio: 3 / 2,
  title: 'Evening walk',
  location: 'Ankara',
  caption: 'The last light on the walk home.',
  alt: 'Streetlights along a quiet street at dusk',
}
```

Counters follow the array order, so gaps in file names do not affect numbering. Drag, swipe, or use the arrow keys to browse the animated gallery. Selecting a slide centers and enlarges it. The neighboring photographs stay visible and blur while it is focused. **Enlarge photo** opens the original in the lightbox, which also shows the title, location, and caption. With reduced motion or unavailable WebGL, use the still gallery's neighbouring photos or arrow keys. Selecting a still image also enlarges it in place. In the lightbox, use the arrow keys to browse and Escape to close.

Photography remains chapter 03 at `#frames`. The next chapter in the dock is Books (04). When checking a gallery change, scroll through that boundary and check that the header returns to its light theme.
