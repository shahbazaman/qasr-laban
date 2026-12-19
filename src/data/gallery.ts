export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  ratio: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    src: '/images/real/gallery-1.png',
    alt: 'Guest enjoying a Fazea chocolate cake',
    caption: 'Guest enjoying a Fazea chocolate cake',
    ratio: '362:400',
  },
  {
    id: 'g2',
    src: '/images/real/gallery-2.png',
    alt: 'A spoonful of Mango Muhallabia',
    caption: 'A spoonful of Mango Muhallabia',
    ratio: '362:400',
  },
  {
    id: 'g3',
    src: '/images/real/gallery-3.png',
    alt: 'Guest holding a box of Layalee Velvet',
    caption: 'Guest holding a box of Layalee Velvet',
    ratio: '362:400',
  },
  {
    id: 'g4',
    src: '/images/real/differentiator.png',
    alt: 'Guest holding a Qasr Laban chocolate bowl',
    caption: 'Guest holding a Qasr Laban chocolate bowl',
    ratio: '362:400',
  },
  {
    id: 'g5',
    src: '/images/real/mango.jpg',
    alt: 'Fresh layered mango cup at Qasr Laban',
    caption: 'Chilled mango layered dessert cup',
    ratio: '4:5',
  },
  {
    id: 'g6',
    src: '/images/real/lotus-shake.jpg',
    alt: 'Cold-spun caramel thick shake',
    caption: 'Thick caramel shake topped with house cream',
    ratio: '4:5',
  },
  {
    id: 'g7',
    src: '/images/real/product-mango.png',
    alt: 'Mango Muhallabia signature pudding',
    caption: 'Signature Mango Muhallabia',
    ratio: '571:688',
  },
  {
    id: 'g8',
    src: '/images/real/product-fazea.png',
    alt: 'Fazea Chocolate Cake',
    caption: 'Rich Fazea Chocolate Cake',
    ratio: '571:688',
  },
  {
    id: 'g9',
    src: '/images/real/product-layalee.png',
    alt: 'Layalee Velvet signature box',
    caption: 'Signature Layalee Velvet',
    ratio: '571:688',
  },
];
