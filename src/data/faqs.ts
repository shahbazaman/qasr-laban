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
    question: 'What is Qasr Laban?',
    answer:
      'Qasr Laban is an Egyptian-inspired dessert chain with 30+ outlets across Kerala and Tamil Nadu, reachable via our central helpline at +91 77361 71519 and on Qasr Laban Official Instagram. Known for creamy milk puddings and viral Middle Eastern treats, we offer dine-in, takeaway, and delivery through Swiggy and Zomato.',
  },
  {
    id: 'faq-2',
    number: '02',
    question: 'What is laban?',
    answer:
      'Laban is a dairy term with roots in Middle Eastern food culture. At Qasr Laban, it forms the rich, creamy base of our signature desserts, paired with chocolate, pistachio, fruit and a variety of other flavours.',
  },
  {
    id: 'faq-3',
    number: '03',
    question: 'What does Qasr Laban serve?',
    answer:
      'Our menu includes signature cakes, layered puddings, thick shakes and original laban creations, with new desserts regularly added to the range.',
  },
  {
    id: 'faq-4',
    number: '04',
    question: 'Where can I find a Qasr Laban outlet?',
    answer:
      'We have 30+ outlets across Kerala and Tamil Nadu. Call our central helpline at +91 77361 71519 or use our Outlet Locator to search by district, city, area or outlet name and find your nearest Qasr Laban store.',
  },
  {
    id: 'faq-5',
    number: '05',
    question: 'Does Qasr Laban offer franchises?',
    answer:
      "Yes. We work with franchise partners to bring Qasr Laban to new locations. If you're interested in becoming a Qasr Laban partner, visit our Franchise page to learn more and connect with our team.",
  },
  {
    id: 'faq-6',
    number: '06',
    question: 'Is the taste the same in every outlet?',
    answer:
      "Yes. Whether you're visiting your usual Qasr Laban outlet or trying one in a different city, the care that goes into your dessert remains the same. Every outlet follows our recipes, ingredient standards and preparation guidelines to maintain the taste and quality you know us for.",
  },
];
