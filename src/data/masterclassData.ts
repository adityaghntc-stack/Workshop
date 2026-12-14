export interface CurriculumHighlight {
  id: string;
  icon: string;
  iconContainerClass: string;
  iconClass: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatarUrl: string;
  initials: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface ScheduleSession {
  id: string;
  title: string;
  time: string;
}

export const MASTERCLASS_IMAGES = {
  logo: '/assets/aistudio/manasi_chipra_logo.png',
  logoPdf: '/assets/aistudio/makeupLOGO_9dfb43fa.pdf',
  heroStudio: '/src/assets/images/makeup_workshop_hero_1797253978552.jpg',
  curatedLuxuryKit: '/src/assets/images/luxury_goodie_bag_1797254284317.jpg',
};

export const WORKSHOP_DATE = 'Saturday, December 19, 2026';
export const WORKSHOP_LOCATION = 'Vasai, Mumbai';
export const WORKSHOP_PRICE = '₹4,999';
export const INITIAL_SEATS = 12;

export const BRAND_CREDENTIALS: string[] = [
  'Trained by Daniel Bauer',
  'Miss Diva 2025',
  'Dior Backstage',
  'Divita Rai',
  'Editorial · Fashion · Films',
  'Signature Soft Glam',
  'Beauty After Hours',
  'Mumbai & Destination Weddings',
];

export const SOCIAL_PROFILES = [
  {
    handle: '@makeupbymanasichipra',
    label: 'Editorial, Fashion, Films & Celebrity',
    url: 'https://www.instagram.com/makeupbymanasichipra/',
  },
  {
    handle: '@brides_by_manasichipra',
    label: 'Bridal Soft Glam & Destination Weddings',
    url: 'https://www.instagram.com/brides_by_manasichipra/',
  },
];

export const CURRICULUM_HIGHLIGHTS: CurriculumHighlight[] = [
  {
    id: 'basic-application',
    icon: 'face_retouching_natural',
    iconContainerClass: 'bg-primary-soft text-on-primary-soft',
    iconClass: 'text-primary',
    title: 'Basic Application',
    description:
      'Master skin prep, flawless foundation matching for Indian skin tones, and everyday dimensional contouring.',
  },
  {
    id: 'signature-glam',
    icon: 'auto_awesome',
    iconContainerClass: 'bg-primary-soft text-on-primary-soft',
    iconClass: 'text-primary',
    title: 'Signature Glam',
    description:
      'Learn Manasi’s signature soft glam, cut creases, seamless eyeshadow blending, and red-carpet highlighting.',
  },
  {
    id: 'pro-secrets',
    icon: 'flare',
    iconContainerClass: 'bg-surface-2 text-ink',
    iconClass: 'text-secondary',
    title: 'Pro Secrets',
    description:
      'Discover insider tricks from Miss Diva 2025, Dior, Divita Rai, and film sets for humidity-proof longevity and flash photography.',
  },
  {
    id: 'product-knowledge',
    icon: 'card_giftcard',
    iconContainerClass: 'bg-surface-2 text-ink',
    iconClass: 'text-tertiary',
    title: 'Product Knowledge',
    description:
      'Explore luxury formulations and receive a take-home kit valued at over four thousand rupees.',
  },
];

export const CURATED_HIGHLIGHTS: string[] = [
  'Group sizes strictly capped at twelve seats',
  'Personalized guidance from Manasi Chipra',
  'Beauty After Hours ambiance — refreshments, music & luxury kit included',
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'aanya',
    quote:
      "“Manasi's signature soft glam techniques completely transformed how I do my makeup. The Vasai studio vibe and Beauty After Hours energy made it feel like an editorial shoot.”",
    name: 'Aanya Deshmukh',
    role: 'Bridal Client, Mumbai',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD_kS0iiteLefSVWZaI2E8d3wyiZ_U6PxtBy3jh_Cqyh8MSYL7hbN2xZkApK3rCJRHJTsP9AMR7mJRf5TzR6HENP5DdYlu5nvErZeI3qpcBq2PIWyJL4Gpg4I9VveeTsBnmXP-9qcFcMjXi1Uq1bkGPqL5tFfGpH0gz9xYXVdxLec8Zjp-To8RiVm6Rs2Qsf6Yljb2GcWYYnBtokkZAUu0adASfj1WcBSp78J9oClkCzP95bOC6sE3lxsg',
    initials: 'AD',
  },
  {
    id: 'rhea',
    quote:
      '“The product knowledge alone was worth triple the masterclass investment. Getting one-on-one tips from an artist trained by Daniel Bauer is an experience every beauty lover deserves.”',
    name: 'Rhea Kulkarni',
    role: 'Fashion Stylist, Bandra',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAikEH94YBDxR6KmQOcXJAG6Dw59JXU4qqemoR6o_ZcfEZjOkwOlvyc1G2VK6b_8QExerZAcpMaqXBxKnYm883nBk4bYedWMzDAScEbb9FjR1xz8AQKBm6FrjFbCDbeyemFcSOkXv_s19DjbdA17OpvWJVC7Ee8wWx6X-dggxLFBC1JG0VFAS9DdutmGdieBJEUzM4Siag1x_6DZo9yJdVaQhoPIBGrWfO-F1sJxbl3rkhZz41LoQ',
    initials: 'RK',
  },
  {
    id: 'tanvi',
    quote:
      '“Taking the four-hour workshop in Vasai was the best beauty investment I have ever made. The take-home kit is filled with luxury staples.”',
    name: 'Tanvi Mehta',
    role: 'Content Creator, Thane',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrALqiVjhsV-PxABlwKml7R-qvoRSudII222-OcPnAnzYibTDc5WQBaciR16keIGVIpCkAYpuq5rNmjlk_evrOEHWxxcFFhoBlIqPsoX7Oc_9x8k6x7wK8s0di_tsLqdQJewtiMt95xVAmTnpCx5teW4kAlWdoFsjRc_xAeIDdqvrqYDEAfCZH-_SYH0rSgxEUIzXEMrXR1ArFbazEouYNtA9ZvPhdgmMbXdbnpyRq2uouw6gLqc',
    initials: 'TM',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'investment',
    question: 'What is included in the masterclass investment?',
    answer:
      'Your ₹4,999 enrollment covers four hours of live, hands-on instruction with Manasi Chipra, refreshments, personalized complexion matching, and a curated luxury take-home kit valued at over ₹4,000.',
    defaultOpen: true,
  },
  {
    id: 'own-kit',
    question: 'Do I need to bring my own makeup kit?',
    answer:
      'No—every seat is outfitted with sanitized artisan brushes, studio lighting, skin prep, and full shade ranges. You are welcome to bring two or three everyday products if you would like Manasi to evaluate them.',
  },
  {
    id: 'cancellation',
    question: 'What is the cancellation and refund policy?',
    answer:
      'Cancellations made at least 7 days before the workshop receive a full refund or priority transfer to an upcoming Vasai batch. Seats may also be transferred to another guest up to 48 hours prior.',
  },
  {
    id: 'location',
    question: 'Where is the Vasai, Mumbai studio located?',
    answer:
      'Makeup by Manasi Chipra Studio is located in Vasai West, Mumbai (10 minutes from Vasai Road Station). Exact studio pin and arrival details are shared upon seat confirmation.',
  },
];

export const WORKSHOP_SCHEDULE: ScheduleSession[] = [
  {
    id: 'welcome',
    title: 'Welcome Refreshments & Skin Prep',
    time: '1:00 PM',
  },
  {
    id: 'basic',
    title: 'Basic Application & Complexion',
    time: '1:30 PM',
  },
  {
    id: 'soft-glam',
    title: 'Signature Soft Glam & Cut Crease',
    time: '2:45 PM',
  },
  {
    id: 'pro-secrets',
    title: 'Pro Secrets, Product Kit & Q&A',
    time: '4:00 PM – 5:00 PM',
  },
];
