export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  quote: string;
  city: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Rayaan M.',
    rating: 5,
    quote:
      'Every spoonful feels chilled, airy, and rich without going overly sweet. Easily our late-night dessert stop.',
    city: 'Kozhikode',
  },
  {
    id: 'r2',
    author: 'Mufeed I.',
    rating: 5,
    quote:
      'Tried the Mango Muhallabia and the Pistachio Shake together — smooth texture, bright flavor, and consistent every visit.',
    city: 'Bengaluru',
  },
  {
    id: 'r3',
    author: 'Shamnad K.',
    rating: 5,
    quote:
      'The layered Koshari bowls are built for sharing. Crisp pastry meets silky cream in the very best way.',
    city: 'Kochi',
  },
  {
    id: 'r4',
    author: 'Shibili P.',
    rating: 5,
    quote:
      'Bright cobalt store design, quick counter service, and desserts that taste just as memorable the next morning.',
    city: 'Chennai',
  },
  {
    id: 'r5',
    author: 'Marjaan R.',
    rating: 5,
    quote:
      'Fazea Chocolate Cake is pure comfort. Deep cocoa sponge balanced by chilled cream keeps bringing our friends back.',
    city: 'Mumbai',
  },
  {
    id: 'r6',
    author: 'Ameen S.',
    rating: 5,
    quote:
      'Visited two cities and the quality stayed spot on. Clean packaging, fast queues, and genuinely fresh cream layers.',
    city: 'Hyderabad',
  },
];
