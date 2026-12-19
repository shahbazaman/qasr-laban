export const SITE = {
  name: 'Qasr Laban',
  shortName: 'LABAN',
  arabicWatermark: 'قصر لبن',
  tagline: "India's Favourite Laban",
  description:
    "Discover Qasr Laban's creamy desserts, indulgent cakes, layered puddings and thick shakes. Find your next favourite at a Qasr Laban outlet near you.",
  locale: 'en_IN',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  email: 'qasrlaban@gmail.com',
  phoneDisplay: '+91 81568 86677',
  phoneHref: 'tel:+918156886677',
  whatsappHref:
    'https://wa.me/918156886677?text=Hi%20Qasr%20Laban%2C%20I%20have%20a%20general%20enquiry.',
  hqAddress: '7th Floor, Hilite Business Park, Calicut, Kerala 673014, India',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=75.825%2C11.242%2C75.845%2C11.258&layer=mapnik',
  socials: [
    {
      label: 'Follow us on Instagram',
      href: 'https://www.instagram.com/qasrlaban/?hl=en',
      key: 'instagram' as const,
    },
    {
      label: 'Follow us on Facebook',
      href: 'https://www.facebook.com/profile.php?id=61595402349916',
      key: 'facebook' as const,
    },
    {
      label: 'Chat with us on WhatsApp',
      href: 'https://wa.me/918156886677',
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
