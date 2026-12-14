# Maintain the bookshelf

The public shelf reads [src/data/books.ts](./src/data/books.ts) from top to bottom. Each book needs a unique ID, a title, an author, and a front cover. Use the author line as printed, including multiple names or accented characters.

## Add a book

1. Use a cover image you can publish, such as an authorized publisher image or your own scan or photograph where you have permission. Crop the scan to the jacket edges and straighten it. Keep the artwork’s aspect ratio and text intact.
2. Export the cover as WebP, AVIF, JPEG, or PNG. Aim for 600 to 900 px along the long edge at a sensible file size. Keep a taller or wider edition in its original proportions. The display reserves a stable book silhouette and fits the complete cover inside it.
3. Put the cover in [public/images/books/](./public/images/books/) and add an object to `BOOKS`. Public paths start with `/images/books/`.

```ts
{
  id: 'your-book-id',
  title: 'Your book title',
  author: 'Author name',
  cover: '/images/books/your-book-id-front.webp',
}
```

## Find or prepare the spine

Use a separate spine image from the same edition as the front cover. Match the publisher, binding format, and ISBN when available.

1. If you have the physical book, photograph the spine straight on in soft light. You can also use a full dust-jacket scan and crop out the spine as a separate image. When searching for a jacket, try the title and publisher or ISBN with `book spine` or `full dust jacket`.
2. Straighten and crop to the spine edges. Keep the original proportions, with the top of the book at the top of the file. Save the crop beside the front cover as `your-book-id-spine.webp`.
3. Add `spineImage` and `spineAspectRatio` to the book’s object. Divide the cropped image width by its height. The example uses a 69 × 350 px crop.

```ts
spineImage: '/images/books/your-book-id-spine.webp',
spineAspectRatio: 69 / 350,
```

If a matching image is unavailable, leave those two fields out. The shelf samples a color from the front cover and draws the spine with the book’s title and author. Try that fallback before commissioning or generating new artwork. Use AI for a mock-up if you want to explore a look. A faithful edition match needs the original spine artwork.

Books without a matching spine asset use typeset spines. The site draws the page edges in CSS.

## Add a personal note

Set `personalNote` to your own text in the book’s object. Use `\n\n` for paragraph breaks. Leave `personalNote` blank or omit it to show “No notes here”. The note appears on the right-hand page.

## Adjust physical details

- `pages` gives the generated spine a reference thickness of `round(clamp(18, 12 + pages × 0.066, 56))` at a 336 px book height. The shelf scales that thickness with the artwork. Omitting it uses 256 pages.
- The default spine palette comes from a small canvas sample of the cover, weighted toward the binding edge. The component caches each successful palette by cover path and chooses black or white text using relative luminance. A missing or unreadable image uses a stable color and a typeset cover.
- Set `spineColor` or `spineTextColor` to a three- or six-digit hex value to override either color. Check legibility when setting the text color manually.
- A book ID selects one of three spine compositions. Set `spineStyle` to `'centered'`, `'ruled'`, or `'imprint'` to choose one explicitly.
- Set `backImage` if you have a back cover from the same edition. The default back uses the jacket palette and title.

## Reorder, remove, or publish

Move objects within `BOOKS` to reorder the shelf. Remove an object to remove the book, then delete its unused assets if they serve no other entry.

Vertical scrolling starts turning the books when the first cover reaches just below the middle of the viewport. The shelf follows the order in `BOOKS` and scrolling continues to Contact after the last book.

Click a book at the side to bring it to the center. Once it is centered, click its cover or press Enter to open it. The left and right arrow keys move one book at a time. Home and End select the first and last books. Close the book with Escape or the X button.

Run `npm run dev` and visit `/#books` to check your collection. Development and production read the same entries in `BOOKS`.

Confirm the proposed introduction in [src/data/site.ts](./src/data/site.ts) before publishing the shelf. Run `npm run build` to prepare the production output.

## Cover sources

The 1984 and Cəhənnəmdən gələn səs jackets include matching front, spine, and back images. The other entries use flat covers and typeset spines.

| Book | Source |
| --- | --- |
| Min möhtəşəm günəş | [Qanun Nəşriyyatı](https://qanun.az/products/min-mohtesem-gunes) |
| Relslər üzərinə uzanmış adam | [Litres](https://litres-tr.com/book/rovshan-abdullaoglu/relsl-r-uz-rin-uzanmis-adam-68334244/) |
| Abaddon | [Litres](https://litres.az/book/rovs-n-abdullaoglu/abaddon-68334235/) |
| Bu şəhərdə kimsə yoxdur | [Litres](https://litres.az/book/rovs-n-abdullaoglu/bu-s-h-rd-kims-yoxdur-68334253/) |
| 1984 | [TEAS Press](https://www.teaspress.az/az/products/klassik_eserler/1984) |
| Gecə vaxtı itin müəmmalı ölümü | [Parlaq İmzalar](https://parlaqimzalar.az/book/gece-vaxti-itin-muemmali-olumu) |
| The Last Day of a Condemned Man | [Thuprai · Dover edition](https://thuprai.com/book/the-last-day-of-a-condemned-man/) |
| Fareler ve İnsanlar | [D&R · Sel Yayıncılık edition](https://www.dr.com.tr/kitap/fareler-ve-insanlar/edebiyat/roman/dunya-klasik/urunno=0000000411500) |
| Dəmiryolu uşaqları | [Qanun Nəşriyyatı](https://qanun.az/products/demiryolu-usaqlari) |
| Cəhənnəmdən gələn səs | [TEAS Press](https://www.teaspress.az/az/products/detective/245) |
