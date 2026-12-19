export const HOME_STATS = [
  { value: 90, suffix: '+', label: 'Outlets' },
  { value: 60, suffix: '+', label: 'Cities' },
  { value: 26, suffix: '', label: 'Signature Products' },
] as const;

export const STORY_MANIFESTO = {
  eyebrow: 'Our Story',
  paragraphs: [
    'We began developing our own recipes, pairing the rich, creamy base of laban with flavours we knew people would love.',
    'Today, our menu brings together dessert traditions from different parts of the world, alongside the signature creations that made Qasr Laban a favourite in the first place.',
  ],
  ctaLabel: 'Read Our Story',
  ctaHref: '/about-us',
} as const;

export const LABAN_INTRO = {
  heading: 'What is Laban?',
  body: 'Laban has long been part of Middle Eastern food culture. Its rich, creamy character makes it a perfect base for layered desserts, indulgent cakes and delicious combinations of chocolate, pistachio and fruit.',
  cards: [
    {
      number: '01',
      title: 'Our Purpose',
      body: "Life has its sweet moments. We're here to make them even sweeter.",
    },
    {
      number: '02',
      title: 'Our Mission',
      body: "To bring you the very best of dessert, with no compromise on taste or quality. From the ingredients we choose to the new flavours we're bringing on, there's always more to look forward to at Qasr Laban.",
    },
    {
      number: '03',
      title: 'Our Vision',
      body: "To become the world's favourite laban brand, making Qasr Laban a name the world associates with great desserts.",
    },
  ],
  pillarsLabel: 'Our Pillars',
  pillars: ['Innovation', 'Quality', 'Customer Centricity', 'Partnership', 'Growth'],
} as const;

export const DIFFERENTIATORS = {
  eyebrow: 'What makes Qasr Laban different?',
  heading: 'ONE FAMILIAR TASTE, REIMAGINED',
  subtitle:
    'We bring the creamy taste of laban into a range of desserts, exploring new recipes and flavour combinations with every addition to our menu.',
  image: '/images/real/differentiator.png',
  imageAlt: 'A smiling guest holding a Qasr Laban chocolate and strawberry bowl',
  items: [
    {
      number: '01',
      title: 'Made for the Indian Palate',
      body: 'We develop our own recipes around the flavours India loves most — mango, pistachio, rich chocolate and smooth caramel.',
    },
    {
      number: '02',
      title: 'The Same in Every Outlet',
      body: 'Standardized preparation guidelines keep the taste, creaminess, and presentation identical across every city.',
    },
    {
      number: '03',
      title: 'Pairings Built Around a Creamy Base',
      body: 'Every crisp pastry layer, fruit compote and chocolate drizzle complements our signature chilled laban base.',
    },
    {
      number: '04',
      title: 'Made to Be Shared',
      body: 'Generous layered bowls, neat jars and thick shakes crafted for friends, families and late-night cravings.',
    },
  ],
} as const;

export const ABOUT_CONTENT = {
  heroEyebrow: 'Our Story',
  heroTitle: 'About Us',
  heroSubtitle: 'Egyptian dessert traditions reimagined for dessert lovers across India and beyond.',
  blockquote: "India's favourite laban today. The world's favourite tomorrow.",
  narrativeTitle: 'Born in India in 2025, growing across 60+ cities',
  narrativeParagraphs: [
    'Qasr Laban was born in India in 2025, when a group of friends set out to share their love for Egyptian desserts with people across the country. We began developing our own recipes, pairing the rich, creamy base of laban with flavours we knew people would love.',
    'Today our growing network spans 90+ outlets across 60+ cities, with 100+ signed outlets and a 400+ strong team committed to consistency, freshness and joyful counter service.',
  ],
  metrics: [
    { value: '90+', label: 'Open Outlets' },
    { value: '60+', label: 'Cities Reached' },
    { value: '100+', label: 'Signed Outlets' },
    { value: '400+', label: 'Team Members' },
  ],
  possibilitiesTitle: 'One Concept. Endless Possibilities.',
  possibilitiesBody:
    'From compact high-street counters to vibrant flagship dessert lounges, our modular menu and bold royal-blue identity adapt effortlessly to malls, university corridors, and evening avenues.',
  moreWaysTitle: 'More Ways to Enjoy What You Love',
  moreWaysBody:
    'Our kitchen continuously explores new flavours, seasonal fruit creations, and upcoming sugar-free options so there is always something fresh waiting at Qasr Laban.',
  whyHeading: 'Why Qasr Laban?',
  whyPoints: [
    'Distinctive, high-recall royal-blue and white retail identity',
    'Standardized recipes and ingredient standards across every outlet',
    'High-velocity menu spanning cakes, layered puddings, Koshari bowls, and thick shakes',
    'Designed for both brisk takeaway queues and relaxed evening seating',
    'Strong repeat demand across families, students, and late-night dessert crowds',
    'Frequent seasonal launches that keep social energy high',
    'Dedicated launch training, design guidance, and operational support',
  ],
} as const;

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
  'Outside India',
] as const;

export const LOCATION_TYPES = [
  'High Street / Main Road',
  'Shopping Mall',
  'IT Park / Business Hub',
  'College / Youth District',
  'Airport / Transit Hub',
] as const;
