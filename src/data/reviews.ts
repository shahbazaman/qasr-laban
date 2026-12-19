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
    author: 'Rizwan Shaheed',
    rating: 5,
    quote:
      'Really loved the desserts. The taste and presentation were both really good. The service was also friendly. Definitely recommend trying this place!',
  },
  {
    id: 'r2',
    initial: 'H',
    author: 'Mrs. Malabar (Hiba)',
    rating: 5,
    quote:
      'Best place for creamy milk puddings and Egyptian chocolate treats! The taste is rich and the quality stays consistent across Kozhikode and Malappuram outlets.',
  },
  {
    id: 'r3',
    initial: 'F',
    author: 'Foodie Mallu Kozhikode',
    rating: 5,
    quote:
      'One of the coolest late-night dessert spots in Malabar. Quick takeaway, chilled creamy layers, and totally worth a visit with friends!',
  },
  {
    id: 'r4',
    initial: 'S',
    author: 'Sithara Kasim',
    rating: 5,
    quote:
      'Qasr Laban nails the balance between creamy laban and bold Middle Eastern flavours. I tried the Fazea chocolate cake and Mango Muhallabia — both were a must try!',
  },
  {
    id: 'r5',
    initial: 'P',
    author: 'Praveen Pranav',
    rating: 5,
    quote:
      'The chocolates and shakes are next level. Rich taste, generous portions, and super easy to order on Swiggy and Zomato too. Highly recommended!',
  },
  {
    id: 'r6',
    initial: 'A',
    author: 'Abdul Hakeem',
    rating: 5,
    quote:
      'Great service and viral Egyptian desserts right here in Kerala. I tried Kabsa and Creme De La Creme at Kondotty, both were amazing!',
  },
];
