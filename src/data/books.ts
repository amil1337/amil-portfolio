export interface Book {
  id: string
  title: string
  author: string
  cover: string
  pages?: number
  personalNote?: string
  spineImage?: string
  spineAspectRatio?: number
  backImage?: string
  spineColor?: string
  spineTextColor?: string
  spineStyle?: 'centered' | 'ruled' | 'imprint'
}

export const BOOKS: readonly Book[] = [
  {
    id: 'min-mohtesem-gunes',
    title: 'Min möhtəşəm günəş',
    author: 'Xalid Hüseyni',
    cover: '/images/books/min-mohtesem-gunes-front.jpg',
    pages: 456,
    spineColor: '#d7a42a',
    spineTextColor: '#30200c',
    spineStyle: 'ruled',
  },
  {
    id: 'relsler-uzerine-uzanmis-adam',
    title: 'Relslər üzərinə uzanmış adam',
    author: 'Rövşən Abdullaoğlu',
    cover: '/images/books/relsler-uzerine-uzanmis-adam-front.jpg',
    pages: 423,
    spineColor: '#d95816',
    spineTextColor: '#fff7eb',
    spineStyle: 'centered',
  },
  {
    id: 'abaddon',
    title: 'Abaddon',
    author: 'Rövşən Abdullaoğlu',
    cover: '/images/books/abaddon-front.jpg',
    pages: 400,
    spineColor: '#315860',
    spineTextColor: '#f5f5ed',
    spineStyle: 'centered',
  },
  {
    id: 'bu-seherde-kimse-yoxdur',
    title: 'Bu şəhərdə kimsə yoxdur',
    author: 'Rövşən Abdullaoğlu',
    cover: '/images/books/bu-seherde-kimse-yoxdur-front.jpg',
    pages: 344,
    spineColor: '#a6111f',
    spineTextColor: '#fff2d4',
    spineStyle: 'imprint',
  },
  {
    id: '1984-teas-press',
    title: '1984',
    author: 'Corc Oruell',
    cover: '/images/books/1984-teas-press-front.png',
    pages: 372,
    spineImage: '/images/books/1984-teas-press-spine.png',
    spineAspectRatio: 132 / 988,
    backImage: '/images/books/1984-teas-press-back.png',
  },
  {
    id: 'gece-vaxti-itin-muemmali-olumu',
    title: 'Gecə vaxtı itin müəmmalı ölümü',
    author: 'Mark Hedn',
    cover: '/images/books/gece-vaxti-itin-muemmali-olumu-front.jpg',
    pages: 376,
    spineColor: '#384f57',
    spineTextColor: '#fffac9',
    spineStyle: 'centered',
  },
  {
    id: 'the-last-day-of-a-condemned-man',
    title: 'The Last Day of a Condemned Man',
    author: 'Victor Hugo',
    cover: '/images/books/the-last-day-of-a-condemned-man-front.jpg',
    pages: 128,
    spineColor: '#981e1c',
    spineTextColor: '#fff4e9',
    spineStyle: 'centered',
  },
  {
    id: 'fareler-ve-insanlar',
    title: 'Fareler ve İnsanlar',
    author: 'John Steinbeck',
    cover: '/images/books/fareler-ve-insanlar-front.jpg',
    pages: 112,
    spineColor: '#0b7773',
    spineTextColor: '#fff2d9',
    spineStyle: 'centered',
  },
  {
    id: 'demiryolu-usaqlari',
    title: 'Dəmiryolu uşaqları',
    author: 'Edit Nesbit',
    cover: '/images/books/demiryolu-usaqlari-front.jpg',
    pages: 256,
    spineColor: '#d9efa9',
    spineTextColor: '#294b26',
    spineStyle: 'imprint',
  },
  {
    id: 'cehennemden-gelen-ses',
    title: 'Cəhənnəmdən gələn səs',
    author: 'Elxan Elatlı',
    cover: '/images/books/cehennemden-gelen-ses-front.jpg',
    pages: 476,
    spineImage: '/images/books/cehennemden-gelen-ses-spine.jpg',
    spineAspectRatio: 136 / 988,
    backImage: '/images/books/cehennemden-gelen-ses-back.jpg',
  },
]
