export interface ReviewItem {
  id: string;
  initial: string;
  author: string;
  rating: number;
  quote: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    initial: 'R',
    author: 'Raees Mohammed',
    rating: 5,
    quote:
      'Really loved the desserts. The taste and presentation were both really good. The service was also friendly. Definitely recommend trying this place!',
  },
  {
    id: 'r2',
    initial: 'M',
    author: 'Mufeed Ibrahim',
    rating: 5,
    quote:
      'Best place for premium chocolates! The taste is really good and the quality is consistent. If you love chocolates, you should definitely try Qasr Laban',
  },
  {
    id: 'r3',
    initial: 'S',
    author: 'Shamnad K',
    rating: 5,
    quote:
      'I think Qasr Laban is one of the best compared to other places. Good quality, good service and really good taste. Totally worth it!',
  },
  {
    id: 'r4',
    initial: 'S',
    author: 'Shibili Palakkal',
    rating: 5,
    quote:
      'Qasr Laban is a really good place for Egyptian chocolate. I tried the Fazea chocolate cake and it was really good. Definitely a must try',
  },
  {
    id: 'r5',
    initial: 'M',
    author: 'Marjaan',
    rating: 5,
    quote:
      'The chocolates are really good. Rich taste, good quality and the flavour is consistent. A really nice place for chocolate lovers. Highly recommended',
  },
  {
    id: 'r6',
    initial: 'M',
    author: 'Muhammad Shibili',
    rating: 5,
    quote:
      'Good service and yummy desserts. I tried Kabsa and Creme De La Creme, both were really nice. Definitely worth trying!',
  },
];
