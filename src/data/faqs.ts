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
    question: 'What exactly is a laban-based dessert?',
    answer:
      'Laban-inspired desserts start with a chilled, velvety cultured-milk and cream base, layered with tender soaked sponges, fruit compotes, roasted nut creams, and crisp golden pastry for contrast in every bite.',
  },
  {
    id: 'faq-2',
    number: '02',
    question: 'Are your desserts made fresh daily?',
    answer:
      'Yes. Base creams, soaked cakes, and signature toppings are prepared in controlled daily batches so texture, chill temperature, and flavor balance remain identical across every counter.',
  },
  {
    id: 'faq-3',
    number: '03',
    question: 'Which dessert should a first-time guest try?',
    answer:
      'Start with Mango Muhallabia for bright fruit balance, Fazea Chocolate Cake for rich cocoa lovers, or Layalee Velvet for our house signature pairing of cream and berry sponge.',
  },
  {
    id: 'faq-4',
    number: '04',
    question: 'Do you offer thick shakes and sharing boxes?',
    answer:
      'Yes. Our beverage bar blends cold-spun pistachio, caramel biscuit, berry, and Belgian cocoa thick shakes alongside multi-layer bowls crafted for groups and weekend celebrations.',
  },
  {
    id: 'faq-5',
    number: '05',
    question: 'How can I open a franchise outlet in my city?',
    answer:
      'Visit our Franchise page and complete the four-step enquiry form with your preferred city, F&B background, and site details. Our expansion team reviews submissions and replies with next steps.',
  },
  {
    id: 'faq-6',
    number: '06',
    question: 'Where can I find the nearest store?',
    answer:
      'Open the Find Our Stores directory to filter outlets by region or search by city and neighborhood. Every listing connects directly to turn-by-turn map directions.',
  },
];
