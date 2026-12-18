export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    number: '01',
    question: 'What is Feel Laban?',
    answer:
      'Feel Laban is an Indian-born dessert brand with roots in Egyptian dessert traditions and flavours from around the world. From creamy puddings and signature cakes to thick shakes, our menu brings familiar favourites together with new ways to enjoy dessert.',
  },
  {
    id: 'faq-2',
    number: '02',
    question: 'What is laban?',
    answer:
      'Laban is a dairy term with roots in Middle Eastern food culture. At Feel Laban, it forms the rich, creamy base of our signature desserts, paired with chocolate, pistachio, fruit and a variety of other flavours.',
  },
  {
    id: 'faq-3',
    number: '03',
    question: 'What does Feel Laban serve?',
    answer:
      'Our menu includes signature cakes, layered puddings, thick shakes and original laban creations, with new desserts regularly added to the range.',
  },
  {
    id: 'faq-4',
    number: '04',
    question: 'Where can I find a Feel Laban outlet?',
    answer:
      'We have 90+ outlets across 60+ cities. Use our Outlet Locator to search by state, city, area or outlet name and find your nearest Feel Laban store.',
  },
  {
    id: 'faq-5',
    number: '05',
    question: 'Does Feel Laban offer franchises?',
    answer:
      "Yes. We work with franchise partners to bring Feel Laban to new locations. If you're interested in becoming a Feel Laban partner, visit our Franchise page to learn more and connect with our team.",
  },
  {
    id: 'faq-6',
    number: '06',
    question: 'Is the taste the same in every outlet?',
    answer:
      "Yes. Whether you're visiting your usual Feel Laban outlet or trying one in a different city, the care that goes into your dessert remains the same. Every outlet follows our recipes, ingredient standards and preparation guidelines to maintain the taste and quality you know us for.",
  },
];
