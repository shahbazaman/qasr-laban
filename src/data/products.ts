export type ProductCategory =
  | 'All'
  | 'New Arrivals'
  | 'Signature Dessert'
  | 'Koshari'
  | 'Louah'
  | 'Layered Cream Dessert'
  | 'Chocolate Dessert'
  | 'Mango Dessert'
  | 'Qashtutah'
  | 'Cake'
  | 'Bambooza'
  | 'Beverages';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  image: string;
  alt: string;
  description: string;
  featured?: boolean;
  isNew?: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'New Arrivals',
  'Signature Dessert',
  'Koshari',
  'Louah',
  'Layered Cream Dessert',
  'Chocolate Dessert',
  'Mango Dessert',
  'Qashtutah',
  'Cake',
  'Bambooza',
  'Beverages',
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'mango-muhallabia',
    name: 'Mango Muhallabia',
    category: 'Mango Dessert',
    image: '/images/product-mango.svg',
    alt: 'Mango Muhallabia placeholder illustration',
    description: 'Silky milk pudding crowned with ripe mango compote and soft whipped cream.',
    featured: true,
    isNew: true,
  },
  {
    id: 'fazea-chocolate-cake',
    name: 'Fazea Chocolate Cake',
    category: 'Chocolate Dessert',
    image: '/images/product-fazea.svg',
    alt: 'Fazea Chocolate Cake placeholder illustration',
    description: 'Deep cocoa sponge soaked in creamy milk glaze and finished with dark ganache.',
    featured: true,
  },
  {
    id: 'layalee-velvet',
    name: 'Layalee Velvet',
    category: 'Signature Dessert',
    image: '/images/product-layalee.svg',
    alt: 'Layalee Velvet placeholder illustration',
    description: 'Signature velvet sponge layered beneath airy laban cream and berry notes.',
    featured: true,
    isNew: true,
  },
  {
    id: 'creme-de-la-creme',
    name: 'Creme De La Creme',
    category: 'Layered Cream Dessert',
    image: '/images/product-pistachio.svg',
    alt: 'Creme De La Creme layered jar placeholder',
    description: 'Feather-light cream layers paired with golden biscuit crumb and pistachio drizzle.',
  },
  {
    id: 'pistachio-classic',
    name: 'Royal Pistachio Cup',
    category: 'Signature Dessert',
    image: '/images/product-pistachio.svg',
    alt: 'Royal Pistachio Cup placeholder',
    description: 'Roasted green pistachio butter folded into chilled house-cultured cream.',
    isNew: true,
  },
  {
    id: 'salankatia-classic',
    name: 'Salankatia Classic',
    category: 'Signature Dessert',
    image: '/images/product-lotus.svg',
    alt: 'Salankatia Classic placeholder',
    description: 'Tender buttered layers bathed in chilled sweetened milk and caramelized crunch.',
  },
  {
    id: 'biscoff-koshari',
    name: 'Caramel Biscuit Koshari',
    category: 'Koshari',
    image: '/images/product-lotus.svg',
    alt: 'Caramel Biscuit Koshari placeholder',
    description: 'Golden pastry ribbons, spiced caramel cream, rice pudding base, and biscuit dust.',
  },
  {
    id: 'pistachio-koshari',
    name: 'Pistachio Koshari',
    category: 'Koshari',
    image: '/images/product-pistachio.svg',
    alt: 'Pistachio Koshari placeholder',
    description: 'Crisp kunafa threads layered over velvet milk pudding and roasted pistachio cream.',
    isNew: true,
  },
  {
    id: 'cookies-koshari',
    name: 'Cookies & Cream Koshari',
    category: 'Koshari',
    image: '/images/product-oreo.svg',
    alt: 'Cookies and Cream Koshari placeholder',
    description: 'Dark cocoa crumble, silky vanilla cream, and crisp layered pastry in a sharing bowl.',
  },
  {
    id: 'hazelnut-koshari',
    name: 'Hazelnut Koshari',
    category: 'Koshari',
    image: '/images/product-nutella.svg',
    alt: 'Hazelnut Koshari placeholder',
    description: 'Toasted hazelnut chocolate poured over cold milk pudding and flaky golden pastry.',
  },
  {
    id: 'hazelnut-louah',
    name: 'Hazelnut Crunch Louah',
    category: 'Louah',
    image: '/images/product-nutella.svg',
    alt: 'Hazelnut Crunch Louah placeholder',
    description: 'Warm-meets-cold slab topped generously with roasted hazelnut cocoa spread.',
  },
  {
    id: 'pistachio-louah',
    name: 'Green Gold Louah',
    category: 'Louah',
    image: '/images/product-pistachio.svg',
    alt: 'Green Gold Louah placeholder',
    description: 'Crackling kunafa shell filled with whipped laban mousse and pistachio glaze.',
  },
  {
    id: 'qashtutah-mango',
    name: 'Qashtutah Mango',
    category: 'Qashtutah',
    image: '/images/product-qashtutah.svg',
    alt: 'Qashtutah Mango placeholder',
    description: 'Airy soaked milk cake crowned with chilled cream and sunlit mango cubes.',
    isNew: true,
  },
  {
    id: 'espresso-tiramisu-cake',
    name: 'Espresso Tiramisu Cake',
    category: 'Cake',
    image: '/images/product-tiramisu.svg',
    alt: 'Espresso Tiramisu Cake placeholder',
    description: 'Coffee-kissed sponge with mascarpone cream and a delicate dusting of cocoa.',
  },
  {
    id: 'milk-tres-leches',
    name: 'Classic Three-Milk Cake',
    category: 'Cake',
    image: '/images/product-qashtutah.svg',
    alt: 'Classic Three-Milk Cake placeholder',
    description: 'Cloud-soft sponge soaked overnight in three blends of chilled cream and milk.',
  },
  {
    id: 'caramel-cloud-cake',
    name: 'Caramel Cloud Cake',
    category: 'Cake',
    image: '/images/product-lotus.svg',
    alt: 'Caramel Cloud Cake placeholder',
    description: 'Caramelized buttercream ribbons piped over tender vanilla milk sponge.',
  },
  {
    id: 'velvet-berry-cake',
    name: 'Velvet Berry Cake',
    category: 'Cake',
    image: '/images/product-layalee.svg',
    alt: 'Velvet Berry Cake placeholder',
    description: 'Plush crimson sponge balanced with tangy cream frosting and berry glaze.',
  },
  {
    id: 'bambooza-swirl',
    name: 'Bambooza Swirl',
    category: 'Bambooza',
    image: '/images/product-kunafa.svg',
    alt: 'Bambooza Swirl placeholder',
    description: 'Fluffy rolled pastry pocket filled with cold cream, nuts, and honey drizzle.',
  },
  {
    id: 'crispy-kunafa-bowl',
    name: 'Crispy Kunafa Bowl',
    category: 'New Arrivals',
    image: '/images/product-kunafa.svg',
    alt: 'Crispy Kunafa Bowl placeholder',
    description: 'Toasted golden vermicelli layered over chilled cream cheese and light syrup.',
    isNew: true,
  },
  {
    id: 'pistachio-thick-shake',
    name: 'Pistachio Thick Shake',
    category: 'Beverages',
    image: '/images/product-shake-pistachio.svg',
    alt: 'Pistachio Thick Shake placeholder',
    description: 'Velvety blended milk shake spun with roasted pistachio paste and cream cap.',
  },
  {
    id: 'caramel-thick-shake',
    name: 'Caramel Biscuit Shake',
    category: 'Beverages',
    image: '/images/product-shake-lotus.svg',
    alt: 'Caramel Biscuit Shake placeholder',
    description: 'Cold-spun caramelized biscuit shake finished with spiced crumb topping.',
  },
  {
    id: 'berry-velvet-shake',
    name: 'Berry Velvet Shake',
    category: 'Beverages',
    image: '/images/product-shake-berry.svg',
    alt: 'Berry Velvet Shake placeholder',
    description: 'Bright strawberry and raspberry swirl blended into thick chilled laban.',
  },
  {
    id: 'belgian-cocoa-shake',
    name: 'Belgian Cocoa Shake',
    category: 'Beverages',
    image: '/images/product-shake-choco.svg',
    alt: 'Belgian Cocoa Shake placeholder',
    description: 'Rich dark cocoa blended smoothly for a dense, spoonable chocolate sip.',
  },
  {
    id: 'hebah-velvet-cup',
    name: 'Hebah Velvet Cup',
    category: 'New Arrivals',
    image: '/images/product-layalee.svg',
    alt: 'Hebah Velvet Cup placeholder',
    description: 'Limited-edition chilled layer cup pairing sweet milk cake with crisp wafer.',
    isNew: true,
  },
  {
    id: 'midnight-brownie-jar',
    name: 'Midnight Brownie Jar',
    category: 'New Arrivals',
    image: '/images/product-fazea.svg',
    alt: 'Midnight Brownie Jar placeholder',
    description: 'Fudgy cocoa cubes folded into whipped vanilla cream and glossy fudge.',
    isNew: true,
  },
  {
    id: 'golden-saffron-cup',
    name: 'Golden Saffron Cup',
    category: 'New Arrivals',
    image: '/images/product-mango.svg',
    alt: 'Golden Saffron Cup placeholder',
    description: 'Fragrant saffron milk pudding garnished with toasted almond slivers.',
    isNew: true,
  },
  {
    id: 'double-cream-delight',
    name: 'Double Cream Delight',
    category: 'New Arrivals',
    image: '/images/product-oreo.svg',
    alt: 'Double Cream Delight placeholder',
    description: 'Two textures of chilled cream balanced by subtle dark biscuit crunch.',
    isNew: true,
  },
];

export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured);
