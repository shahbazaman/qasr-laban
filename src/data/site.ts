export const SITE = {
  /** Change this single value to rebrand the study clone everywhere. */
  name: 'Laban House',
  shortName: 'LABAN',
  arabicWatermark: 'لبن',
  tagline: "India's Favourite Laban",
  description:
    'Discover creamy laban desserts, indulgent cakes, layered puddings, and thick shakes crafted for sharing. Explore the menu, locate an outlet, or enquire about a franchise.',
  locale: 'en_IN',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  email: 'hello@labanhouse.example',
  phoneDisplay: '+91 80000 00000',
  phoneHref: 'tel:+918000000000',
  whatsappHref:
    'https://wa.me/918000000000?text=Hi%20Laban%20House%2C%20I%20have%20a%20general%20enquiry.',
  hqAddress: '7th Floor, Harbour Business Park, Kozhikode, Kerala 673014, India',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=75.825%2C11.242%2C75.845%2C11.258&layer=mapnik',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com', key: 'instagram' as const },
    { label: 'Facebook', href: 'https://facebook.com', key: 'facebook' as const },
    { label: 'WhatsApp', href: 'https://wa.me/918000000000', key: 'whatsapp' as const },
  ],
  copyright: '© 2026 Laban House (Design Study Clone). All rights reserved.',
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
  href: '/franchise#enquiry',
} as const;
