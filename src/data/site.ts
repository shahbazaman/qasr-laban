export const SITE = {
  name: 'Qasr Laban',
  shortName: 'LABAN',
  arabicWatermark: 'قصر لبن',
  tagline: 'Egyptian-Inspired Desserts in Kerala & Tamil Nadu',
  description:
    'Qasr Laban is an Egyptian-inspired dessert chain with 30+ outlets across Kerala and Tamil Nadu, reachable via their central helpline at +91 77361 71519 and online on Qasr Laban Official Instagram. Known for creamy milk puddings and viral Middle Eastern treats, the brand offers dine-in, takeaway, and delivery through Swiggy and Zomato.',
  locale: 'en_IN',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  email: 'qasrlaban@gmail.com',
  phoneDisplay: '+91 77361 71519',
  phoneHref: 'tel:+917736171519',
  whatsappHref:
    'https://wa.me/917736171519?text=Hi%20Qasr%20Laban%2C%20I%20have%20a%20general%20enquiry.',
  instagramUrl: 'https://www.instagram.com/qasr_laban/?hl=en',
  instagramReelsUrl: 'https://www.instagram.com/qasr_laban/reels/',
  hqAddress: 'Bye-pass Road, Kondotty, Malappuram, Kerala 673638, India',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=75.952%2C11.132%2C75.982%2C11.158&layer=mapnik',
  socials: [
    {
      label: 'Qasr Laban Official Instagram',
      href: 'https://www.instagram.com/qasr_laban/?hl=en',
      key: 'instagram' as const,
    },
    {
      label: 'Qasr Laban Instagram Reels',
      href: 'https://www.instagram.com/qasr_laban/reels/',
      key: 'facebook' as const,
    },
    {
      label: 'Chat with us on WhatsApp',
      href: 'https://wa.me/917736171519',
      key: 'whatsapp' as const,
    },
  ],
  copyright: '© 2026 Qasr Laban. All rights reserved.',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Our Products', href: '/products' },
  { label: 'Find Our Stores', href: '/stores' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
] as const;

export const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Our Products', href: '/products' },
  { label: 'Find Our Stores', href: '/stores' },
  { label: 'Blog', href: '/blog' },
] as const;

export const LEGAL_LINKS = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
] as const;

export const HEADER_CTA = {
  label: 'Get a Franchise',
  href: '/franchise',
} as const;
