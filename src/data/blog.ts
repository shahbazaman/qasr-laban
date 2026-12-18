export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  eyebrow: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  coverImage: string;
  coverAlt: string;
  inlineImage: string;
  inlineAlt: string;
  featured?: boolean;
  sections: BlogSection[];
  miniFaqs: { q: string; a: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'what-is-laban-dessert',
    eyebrow: 'Menu Guides',
    title: 'What Is Laban Dessert? A Quick Guide to Creamy Layers & Crunch',
    excerpt:
      'From chilled cultured-milk bases to golden pastry ribbons and roasted nut drizzles, here is why modern laban desserts became a crowd favourite.',
    readTime: '2 min read',
    publishedAt: '2026-08-14',
    coverImage: '/images/blog-qashtutah.svg',
    coverAlt: 'Guide to laban desserts placeholder image',
    inlineImage: '/images/blog-pairing.svg',
    inlineAlt: 'Pistachio and caramel pairing placeholder image',
    featured: true,
    sections: [
      {
        heading: 'Where the tradition begins',
        paragraphs: [
          'Inspired by classic Middle Eastern and Egyptian milk desserts, modern laban bowls celebrate freshness, chill temperature, and silky texture over heavy syrups.',
          'Rather than baking everything dense, each cup stacks airy milk-soaked sponges, whipped cream layers, and delicate toppings made for a clean spoonful from top to bottom.',
        ],
      },
      {
        heading: 'The secret is contrast',
        paragraphs: [
          'A memorable dessert balances softness with snap. Toasted kunafa threads, spiced biscuit crumbs, and chilled fruit compotes break up the velvety milk base so every bite feels lively.',
          'Our menu explores that contrast across three signature families: layered Koshari bowls, chilled Muhallabia cups, and soaked Qashtutah cakes.',
        ],
      },
      {
        heading: 'Built for the Indian palate',
        paragraphs: [
          'Sweetness levels are tuned carefully — rich enough to feel indulgent after dinner, yet light enough to finish without fatigue. Familiar notes like ripe mango, roasted pistachio, and dark cocoa make first visits effortless.',
        ],
      },
      {
        heading: 'How to order for a table',
        paragraphs: [
          'For two guests, pair one fruit-forward cup like Mango Muhallabia with one chocolate classic such as Fazea Chocolate Cake. For groups, add a thick shake flight and a crisp Louah slab in the center.',
        ],
      },
      {
        heading: 'Consistency across every city',
        paragraphs: [
          'Standardized cold-chain recipes ensure the cream texture you discover in Kozhikode or Bengaluru tastes identical at newer counters across India and abroad.',
        ],
      },
    ],
    miniFaqs: [
      {
        q: 'Are laban desserts served cold?',
        a: 'Yes — every layered cup, soaked cake, and shake is best enjoyed chilled straight from the counter.',
      },
      {
        q: 'Which topping is most popular?',
        a: 'Roasted pistachio cream, ripe mango compote, and caramelized biscuit crumble lead guest orders.',
      },
      {
        q: 'Can I share a single Koshari bowl?',
        a: 'Absolutely. Each bowl is sized generously for two to share, though regulars often keep one to themselves.',
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
