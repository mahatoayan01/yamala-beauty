export type ServiceCategory =
  | 'Skin & Laser'
  | 'Bridal & Makeup'
  | 'Hair Care'
  | 'Threading & Waxing'
  | 'Nail Care';

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: string;
  price: string;
  priceNumeric: number | null;
  image: string;
  alt: string;
  isSampleImage: boolean;
  popular?: boolean;
}

export interface SalonPackage {
  id: string;
  title: string;
  subtitle: string;
  category: 'Bridal' | 'Party & Occasion' | 'Skin & Laser Course';
  price: string;
  duration: string;
  includes: string[];
  highlight?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Skin Results' | 'Bridal Work' | 'Laser Studio' | 'Salon Space';
  caption: string;
  image: string;
  alt: string;
  isSampleImage: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  initials: string;
  isPlaceholder?: boolean;
}

export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  timeAgo: string;
  serviceTag: string;
  text: string;
  priceHint?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface InstagramPost {
  id: string;
  title: string;
  tag: string;
  image: string;
  alt: string;
  isSampleImage: boolean;
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface BookingRecord {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  services: string[];
  date: string;
  timeSlot: string;
  stylist: string;
  totalEstimate: string;
  paymentMethod: 'Pay at Salon' | 'Demo Online Payment';
  paymentStatus: 'Due at Salon' | 'Demo Paid';
  status: BookingStatus;
  notes?: string;
  createdAt: string;
  isSampleData?: boolean;
}

/**
 * ============================================================================
 * YAMALA BEAUTY SALON — SINGLE EDITABLE DATA FILE
 * Edit salon info, hours, services, prices, team, reviews, and image paths here.
 * ============================================================================
 */
export const salonInfo = {
  name: 'Yamala Beauty Salon',
  brandSubtitle: "Samiksha's Yamala Beauty Salon & Makeup Artist",
  tagline: 'Clinical Skin & Laser Care Meets Bridal Grace in Parel',
  establishedNote: 'Parel, Mumbai • Women-Owned Studio',
  rating: 4.8,
  reviewCount: 113,
  address:
    'Shop no.2, Kingston Towers, Kingston Tower 3, GD Ambekar Marg, Jijamata Nagar, Abhyudaya Nagar, Parel, Mumbai, Maharashtra 400033',
  shortAddress: 'Shop no.2, Kingston Towers, GD Ambekar Marg, Parel, Mumbai 400033',
  plusCode: 'XRVW+J4 Mumbai, Maharashtra',
  phonePrimary: '098697 36661',
  phonePrimaryTel: '+919869736661',
  phoneSecondary: '79773 03293',
  phoneSecondaryTel: '+917977303293',
  whatsappNumber: '919869736661',
  email: 'Add email here (e.g. hello@yamalasalon.in)',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Yamala%20Beauty%20Salon-Best%20Make%20up%20Artist%20in%20Parel-%20Best%20Skin%20Care%20Treatment%20In%20Parel%20-%20Mumbai&query_place_id=ChIJt6VF-qLP5zsRcprSLB9GW3I',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Yamala+Beauty+Salon+Kingston+Towers+Parel+Mumbai&output=embed',
  social: {
    instagram: 'Add Instagram link here',
    facebook: 'Add Facebook link here',
    whatsappLabel: 'Chat on WhatsApp',
  },
  hours: [
    { day: 'Monday', time: 'Closed', closed: true },
    { day: 'Tuesday', time: '11:00 AM – 8:00 PM', closed: false },
    { day: 'Wednesday', time: '11:00 AM – 12:00 AM', closed: false },
    { day: 'Thursday', time: '12:00 AM – 8:00 AM, 11:00 AM – 8:00 PM', closed: false },
    { day: 'Friday', time: '11:00 AM – 8:00 PM', closed: false },
    { day: 'Saturday', time: '11:00 AM – 8:00 PM', closed: false },
    { day: 'Sunday', time: '11:00 AM – 8:00 PM', closed: false },
  ],
  highlights: [
    'Identifies as women-owned',
    'Appointments recommended',
    'Wheelchair-accessible seating & toilet',
    'LGBTQ+ friendly & Good for kids',
    'Free Wi-Fi & Gender-neutral toilets',
    'GPay, NFC, Debit & Credit Cards accepted',
  ],
};

export const serviceCategories: ServiceCategory[] = [
  'Skin & Laser',
  'Bridal & Makeup',
  'Hair Care',
  'Threading & Waxing',
  'Nail Care',
];

export const services: SalonService[] = [
  {
    id: 'laser-skin-rejuvenation',
    name: 'Laser Skin Rejuvenation',
    category: 'Skin & Laser',
    description:
      'Targeted laser rejuvenation to reduce fine lines, calm acne, and stimulate natural collagen growth for smoother, glowing skin.',
    duration: '45 mins',
    price: '₹2,500 – ₹3,000',
    priceNumeric: 2500,
    image: '/images/yamala-laser-machine-01.jpg',
    alt: 'Laser skin rejuvenation equipment inside Yamala Beauty Salon in Parel',
    isSampleImage: false,
    popular: true,
  },
  {
    id: 'pico-q-switch-laser',
    name: 'PICO Q-Switch Nd:YAG Laser',
    category: 'Skin & Laser',
    description:
      'Advanced Q-Switch laser for Carbon Peel, pigmentation removal, skin lightening, and tattoo removal with minimal downtime.',
    duration: '45 mins',
    price: 'Add price here',
    priceNumeric: null,
    image: '/images/yamala-laser-machine-02.jpg',
    alt: 'Medical-grade laser unit at Yamala Beauty Salon',
    isSampleImage: false,
    popular: true,
  },
  {
    id: 'laser-hair-removal',
    name: 'Laser Hair Removal (Face / Arms / Legs)',
    category: 'Skin & Laser',
    description:
      'Painless, fast, and effective diode laser hair reduction tailored for Indian skin tones across face, underarms, arms, and legs.',
    duration: '30 – 60 mins',
    price: 'Add price here',
    priceNumeric: null,
    image: '/images/yamala-storefront-01.jpg',
    alt: 'Yamala Beauty Salon laser hair removal and aesthetic showcase',
    isSampleImage: false,
  },
  {
    id: 'sothys-phytomer-facial',
    name: 'Sothys & Phytomer Skin Polishing Facial',
    category: 'Skin & Laser',
    description:
      'Crystal-clear skin polishing, enzyming peeling facials, and targeted acne, scar, tanning & hormonal hyper-pigmentation care.',
    duration: '60 mins',
    price: 'Add price here',
    priceNumeric: null,
    image: '/images/yamala-sample-facial-01.jpg',
    alt: 'Relaxing clinical facial treatment session (sample image)',
    isSampleImage: true,
    popular: true,
  },
  {
    id: 'maharashtrian-bridal-makeup',
    name: 'Bridal & Wedding Makeup',
    category: 'Bridal & Makeup',
    description:
      'Signature bridal artistry including traditional Maharashtrian bridal looks, saree draping, hair styling, and long-wear HD finish.',
    duration: '150 mins',
    price: 'Add price here',
    priceNumeric: null,
    image: '/images/yamala-bridal-makeup-01.jpg',
    alt: 'Maharashtrian bride styled by Yamala Beauty Salon in traditional red saree and gold jewelry',
    isSampleImage: false,
    popular: true,
  },
  {
    id: 'party-glam-makeup',
    name: 'Party & Occasion Glam Makeup',
    category: 'Bridal & Makeup',
    description:
      'Soft-glam or editorial evening makeup for engagements, sangeet, receptions, and festive celebrations.',
    duration: '75 mins',
    price: 'Add price here',
    priceNumeric: null,
    image: '/images/yamala-sample-partymakeup-01.jpg',
    alt: 'Makeup artist applying party eyeshadow look (sample image)',
    isSampleImage: true,
  },
  {
    id: 'haircut-and-styling',
    name: 'Precision Haircut & Blow-Dry Styling',
    category: 'Hair Care',
    description:
      'Customized consultation, layered or classic cut, and polished blow-dry finishing tailored to your face shape and hair texture.',
    duration: '45 mins',
    price: 'Add price here',
    priceNumeric: null,
    image: '/images/yamala-sample-haircut-01.jpg',
    alt: 'Stylist creating soft waves during a salon haircut and styling session (sample image)',
    isSampleImage: true,
    popular: true,
  },
  {
    id: 'hair-color-smoothing-spa',
    name: 'Hair Colour, Smoothing & Hair Spa',
    category: 'Hair Care',
    description:
      'Global color, highlights, hair smoothing, and nourishing hair spa rituals using professional Schwarzkopf-grade care.',
    duration: '90 – 150 mins',
    price: 'Add price here',
    priceNumeric: null,
    image: '/images/yamala-sample-haircolor-01.jpg',
    alt: 'Hair color and treatment application in salon (sample image)',
    isSampleImage: true,
  },
  {
    id: 'threading-and-waxing',
    name: 'Eyebrow Threading & Hygienic Waxing',
    category: 'Threading & Waxing',
    description:
      'Clean, gentle eyebrow shaping, upper lip threading, and full-body or targeted waxing with strict salon hygiene.',
    duration: '20 – 45 mins',
    price: 'Add price here',
    priceNumeric: null,
    image: '/images/yamala-sample-eyebrows-01.jpg',
    alt: 'Precision eyebrow shaping and threading service (sample image)',
    isSampleImage: true,
  },
  {
    id: 'nail-care-manicure',
    name: 'Manicure & Nail Care',
    category: 'Nail Care',
    description:
      'Cuticle grooming, nail shaping, soothing hand care, and polish finish for neat, everyday or bridal-ready hands.',
    duration: '45 mins',
    price: 'Add price here',
    priceNumeric: null,
    image: '/images/yamala-sample-nails-01.jpg',
    alt: 'Professional manicure and nail polish care (sample image)',
    isSampleImage: true,
  },
];

export const packagesAndOffers: SalonPackage[] = [
  {
    id: 'pkg-bridal',
    title: 'Bridal Radiance Package',
    subtitle: 'Complete pre-bridal skin prep + wedding day makeup & draping',
    category: 'Bridal',
    price: 'Add price here',
    duration: 'Multi-session + Wedding Day',
    highlight: 'Customizable for Maharashtrian & Modern Brides',
    includes: [
      'Skin consultation with Samiksha',
      'Pre-bridal facial & body polishing session',
      'Wedding day makeup, hair & saree/dupatta draping',
      'Eyebrow shaping & finishing touch-ups',
    ],
  },
  {
    id: 'pkg-skin-laser',
    title: 'Clear & Glowing Skin Ritual',
    subtitle: 'Focused clinical care for acne, tanning & uneven tone',
    category: 'Skin & Laser Course',
    price: 'Starting from ₹2,500',
    duration: '60 mins per session',
    highlight: 'Client Favorite on Google Reviews',
    includes: [
      'Laser skin rejuvenation or Sothys/Phytomer polishing',
      'Pigmentation & blemish evaluation',
      'Soothing post-treatment mask & SPF finish',
      'Personalized home-care guidance',
    ],
  },
  {
    id: 'pkg-party',
    title: 'Party & Festive Ready',
    subtitle: 'Hair styling, glow facial & occasion makeup',
    category: 'Party & Occasion',
    price: 'Add price here',
    duration: '120 mins',
    highlight: 'Ideal for Sangeet, Reception & Festivals',
    includes: [
      'Express glow cleanup or facial',
      'Party makeup look tailored to your outfit',
      'Blow-dry or festive hair styling',
      'Eyebrow touch-up',
    ],
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-skin-1',
    title: 'Skin Clarity & Tone Improvement',
    category: 'Skin Results',
    caption: 'Real before & after skin treatment result shared by Yamala Beauty Salon on Google Maps.',
    image: '/images/yamala-skin-result-01.jpg',
    alt: 'Before and after skin treatment clarity result at Yamala Beauty Salon',
    isSampleImage: false,
  },
  {
    id: 'gal-skin-2',
    title: 'Acne & Pigmentation Brightening',
    category: 'Skin Results',
    caption: 'Real before & after skin brightening and blemish reduction from the salon listing.',
    image: '/images/yamala-skin-result-02.jpg',
    alt: 'Before and after acne and pigmentation treatment result at Yamala Beauty Salon',
    isSampleImage: false,
  },
  {
    id: 'gal-bridal-1',
    title: 'Traditional Maharashtrian Bridal Look',
    category: 'Bridal Work',
    caption: 'Classic red silk saree bridal styling and makeup featured on Yamala Google Maps.',
    image: '/images/yamala-bridal-makeup-01.jpg',
    alt: 'Maharashtrian bride in red silk saree styled at Yamala Beauty Salon',
    isSampleImage: false,
  },
  {
    id: 'gal-laser-1',
    title: 'In-Clinic Laser Rejuvenation Unit',
    category: 'Laser Studio',
    caption: 'Dedicated laser and skin rejuvenation equipment inside our Parel studio.',
    image: '/images/yamala-laser-machine-01.jpg',
    alt: 'Laser skin rejuvenation machine inside Yamala Beauty Salon',
    isSampleImage: false,
  },
  {
    id: 'gal-interior-1',
    title: 'Inside Yamala Beauty Salon',
    category: 'Salon Space',
    caption: 'Bright, air-conditioned styling stations at Kingston Towers, Abhyudaya Nagar, Parel.',
    image: '/images/yamala-salon-interior-01.jpg',
    alt: 'Interior of Yamala Beauty Salon showing mirrors and styling chairs',
    isSampleImage: false,
  },
  {
    id: 'gal-menu-1',
    title: 'Skin & Whitening Treatment Menu',
    category: 'Laser Studio',
    caption: 'Sothys, Phytomer, body polishing, and laser treatment offerings at the salon.',
    image: '/images/yamala-skin-menu-01.jpg',
    alt: 'Yamala Beauty Salon skin treatment and whitening menu poster',
    isSampleImage: false,
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 'team-samiksha',
    name: 'Samiksha',
    role: 'Founder & Lead Skin & Beauty Specialist',
    specialty: 'Skin Treatments, Laser Rejuvenation & Personalized Care',
    bio: 'Praised across Google reviews for her kind, solution-oriented approach to acne, pigmentation, facials, and glowing skin care.',
    initials: 'S',
  },
  {
    id: 'team-penny',
    name: 'Penny',
    role: 'Wedding & Bridal Makeup Specialist',
    specialty: 'Bridal Makeup & Occasion Looks',
    bio: 'Recommended by brides and families on Google Maps for calm, trustworthy wedding makeup artistry.',
    initials: 'P',
  },
  {
    id: 'team-placeholder',
    name: 'Add stylist name',
    role: 'Senior Hair & Beauty Stylist',
    specialty: 'Haircuts, Hair Colour, Smoothing & Hair Spa',
    bio: 'Add your hair and beauty team member bio here from src/data/salonData.ts.',
    initials: '+',
    isPlaceholder: true,
  },
];

export const googleReviews: GoogleReview[] = [
  {
    id: 'rev-neelam',
    author: 'Neelam Kajrolkar',
    rating: 5,
    timeAgo: 'Recent Google Review',
    serviceTag: 'Laser Skin Rejuvenation • Acne & Tanning',
    priceHint: '₹2,500–3,000',
    text: 'Laser skin rejuvenation very nice result reduces fine lines & reduce acne & stimulates collagen growth.',
  },
  {
    id: 'rev-shobha',
    author: 'Shobha Khedekar',
    rating: 5,
    timeAgo: 'Google Review',
    serviceTag: 'Skin Treatment • Samiksha',
    text: 'Outstanding experience.. The best salon. Samiksha is an expert. She is very professional and kind. She gives best skin treatment. She has solution for every skin problem. I have myself experienced results.',
  },
  {
    id: 'rev-mrinal',
    author: 'Mrinal Sakore',
    rating: 5,
    timeAgo: 'Google Review',
    serviceTag: 'Facial & Wedding Makeup • Penny',
    text: 'I got the best facial skin treatment at Yamala Beauty Salon. The massage oils, facial creams, and all other beauty products they use are of top quality. Wedding makeup is an important decision and you can definitely trust Penny for the same.',
  },
  {
    id: 'rev-isha',
    author: 'Isha Ambekar',
    rating: 4,
    timeAgo: '2 months ago on Google',
    serviceTag: 'Haircut & Hair Colour',
    text: 'My personal favourite parlour! Got an amazing haircut and hair colour done, and I absolutely loved the results! Highly recommend!',
  },
  {
    id: 'rev-komal',
    author: 'Komal Sharma',
    rating: 5,
    timeAgo: 'Recent Google Review',
    serviceTag: 'Hair Service & Hygiene',
    text: 'Excellent hair service with great care and hygiene. Totally satisfied.',
  },
  {
    id: 'rev-urvashi',
    author: 'Urvashi Parmar',
    rating: 5,
    timeAgo: 'Google Review',
    serviceTag: 'Facial, Haircut, Threading & Waxing',
    text: 'Highly recommended. I got facial done in Yamala beauty saloon. It was the best. Be it haircut, eyebrows, waxing or any other service everything is top notch with affordable rates.',
  },
];

export const instagramPosts: InstagramPost[] = [
  {
    id: 'ig-1',
    title: 'Bridal Traditions in Parel',
    tag: 'Bridal Makeup',
    image: '/images/yamala-bridal-makeup-01.jpg',
    alt: 'Maharashtrian bridal makeup at Yamala Beauty Salon',
    isSampleImage: false,
  },
  {
    id: 'ig-2',
    title: 'Visible Skin Clarity Results',
    tag: 'Skin Treatment',
    image: '/images/yamala-skin-result-01.jpg',
    alt: 'Skin treatment before and after at Yamala Beauty Salon',
    isSampleImage: false,
  },
  {
    id: 'ig-3',
    title: 'Laser Rejuvenation Studio',
    tag: 'Laser Care',
    image: '/images/yamala-laser-machine-01.jpg',
    alt: 'Laser unit at Yamala Beauty Salon',
    isSampleImage: false,
  },
  {
    id: 'ig-4',
    title: 'Inside Our Kingston Towers Space',
    tag: 'Parel Salon',
    image: '/images/yamala-salon-interior-01.jpg',
    alt: 'Yamala Beauty Salon interior',
    isSampleImage: false,
  },
];

export const faqs: FAQItem[] = [
  {
    question: 'Do I need an appointment before visiting Yamala Beauty Salon?',
    answer:
      'Appointments are recommended—especially for skin consultations with Samiksha, laser sessions, and bridal makeup—so we can reserve dedicated time for you without waiting.',
  },
  {
    question: 'Which days is the salon open?',
    answer:
      'We are open Tuesday through Sunday from 11:00 AM to 8:00 PM (with extended hours noted on Wednesday and Thursday on Google). The salon is closed on Mondays.',
  },
  {
    question: 'What skin and laser treatments do you offer?',
    answer:
      'We offer Laser Skin Rejuvenation (₹2,500–₹3,000 as noted by clients), PICO Q-Switch Nd:YAG Laser (carbon peel, pigmentation & skin lightening), painless Laser Hair Removal, and Sothys / Phytomer skin polishing facials.',
  },
  {
    question: 'What payment methods are accepted at the salon?',
    answer:
      'We accept Google Pay (GPay), NFC mobile payments, debit cards, and credit cards. Note that online payment on this website is a demo preview only.',
  },
  {
    question: 'Is the salon accessible and comfortable for all guests?',
    answer:
      'Yes. Our Parel studio identifies as women-owned, LGBTQ+ friendly, good for kids, and provides wheelchair-accessible seating and toilet, gender-neutral toilets, and free Wi-Fi.',
  },
];

export const timeSlots: string[] = [
  '11:00 AM',
  '12:00 PM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
  '06:00 PM',
  '07:00 PM',
];

export const ownerDemoCredentials = {
  email: 'owner@yamalasalon.in',
  passcode: 'yamala2026',
  note: 'Front-end demo credentials for Owner Dashboard preview.',
};

export const initialSampleBookings: BookingRecord[] = [
  {
    id: 'YML-1041',
    customerName: 'Sneha Kulkarni (Sample)',
    phone: '98XXX X4120',
    email: 'sneha.sample@example.com',
    services: ['Laser Skin Rejuvenation'],
    date: '2026-11-28',
    timeSlot: '12:00 PM',
    stylist: 'Samiksha',
    totalEstimate: '₹2,500 – ₹3,000',
    paymentMethod: 'Demo Online Payment',
    paymentStatus: 'Demo Paid',
    status: 'Confirmed',
    notes: 'Follow-up skin glow session',
    createdAt: '2026-11-28T09:15:00',
    isSampleData: true,
  },
  {
    id: 'YML-1042',
    customerName: 'Pooja Deshmukh (Sample)',
    phone: '97XXX X8831',
    email: 'pooja.sample@example.com',
    services: ['Bridal & Wedding Makeup', 'Eyebrow Threading & Hygienic Waxing'],
    date: '2026-11-28',
    timeSlot: '03:00 PM',
    stylist: 'Penny',
    totalEstimate: 'Quote at Salon',
    paymentMethod: 'Pay at Salon',
    paymentStatus: 'Due at Salon',
    status: 'Pending',
    notes: 'Bridal consultation & trial discussion',
    createdAt: '2026-11-28T10:00:00',
    isSampleData: true,
  },
  {
    id: 'YML-1043',
    customerName: 'Rutuja Sawant (Sample)',
    phone: '99XXX X2094',
    email: 'rutuja.sample@example.com',
    services: ['Precision Haircut & Blow-Dry Styling', 'Sothys & Phytomer Skin Polishing Facial'],
    date: '2026-11-27',
    timeSlot: '04:30 PM',
    stylist: 'Samiksha',
    totalEstimate: 'Quote at Salon',
    paymentMethod: 'Pay at Salon',
    paymentStatus: 'Due at Salon',
    status: 'Completed',
    createdAt: '2026-11-27T11:30:00',
    isSampleData: true,
  },
  {
    id: 'YML-1044',
    customerName: 'Meera Joshi (Sample)',
    phone: '98XXX X7712',
    email: 'meera.sample@example.com',
    services: ['PICO Q-Switch Nd:YAG Laser'],
    date: '2026-11-29',
    timeSlot: '01:30 PM',
    stylist: 'Samiksha',
    totalEstimate: 'Quote at Salon',
    paymentMethod: 'Demo Online Payment',
    paymentStatus: 'Demo Paid',
    status: 'Confirmed',
    createdAt: '2026-11-27T17:45:00',
    isSampleData: true,
  },
];
