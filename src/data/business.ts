export const BUSINESS = {
  name: 'Dirty Dog Grooming',
  owner: 'Eva',
  tagline: 'Rowland Heights’ warm, neighborhood pet groomer',
  street: '17360 Colima Rd',
  cityStateZip: 'Rowland Heights, CA 91748',
  fullAddress: '17360 Colima Rd, Rowland Heights, CA 91748',
  plaza: 'Puente Hills Town Center',
  landmarkNote: 'Right near Marshalls, Skechers, Bath & Body Works & Five Below',
  plusCode: 'X3RC+3J Rowland Heights, California',
  phoneDisplay: '(626) 820-9032',
  phoneTel: 'tel:+16268209032',
  phoneSms: 'sms:+16268209032',
  yelpUrl: 'https://www.yelp.com/biz/dirty-dog-grooming-rowland-heights',
  instagramUrl: 'https://www.instagram.com/dirtydogclub/?hl=en',
  instagramHandle: '@dirtydogclub',
  facebookUrl: 'https://www.facebook.com/p/Dirty-Dog-Grooming-100063447711598/',
  facebookLabel: 'Dirty Dog Grooming',
  googleMapsUrl: 'https://maps.app.goo.gl/u6AodmUf23xTyKZAA',
  appleMapsUrl: 'https://maps.apple.com/?q=17360+Colima+Rd,+Rowland+Heights,+CA+91748',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=17360+Colima+Rd,+Rowland+Heights,+CA+91748&t=&z=15&ie=UTF8&iwloc=&output=embed',
  yelpRating: 4.7,
  yelpReviewCount: 196,
  yelpResponseTime: '~10 min',
  yelpResponseQuality: 'Excellent',
  yelpRecentRequests: 62,
  googleRating: 4.8,
  googleReviewCount: 57,
  attributes: [
    'Women-Owned',
    'Open to All',
    'Wheelchair-Accessible Entrance & Parking',
    'Credit, Debit & NFC Accepted',
  ],
  vaccineRequirement: 'Current rabies record must be presented at check-in.',
  typicalTurnaround: 'Usually ~2 hours (up to 3–4 hours for multiple dogs or heavier coats)',
} as const;

export interface HourRow {
  dayIndex: number; // 0 = Sun, 1 = Mon ... 6 = Sat
  day: string;
  short: string;
  display: string;
  openHour?: number;
  closeHour?: number;
  status: 'open' | 'closed' | 'verify';
  note?: string;
}

export const HOURS: HourRow[] = [
  { dayIndex: 1, day: 'Monday', short: 'Mon', display: 'Closed', status: 'closed' },
  { dayIndex: 2, day: 'Tuesday', short: 'Tue', display: '9:00 AM – 5:00 PM', openHour: 9, closeHour: 17, status: 'open' },
  { dayIndex: 3, day: 'Wednesday', short: 'Wed', display: '9:00 AM – 5:00 PM', openHour: 9, closeHour: 17, status: 'open' },
  { dayIndex: 4, day: 'Thursday', short: 'Thu', display: '9:00 AM – 5:00 PM', openHour: 9, closeHour: 17, status: 'open' },
  { dayIndex: 5, day: 'Friday', short: 'Fri', display: '9:00 AM – 5:00 PM', openHour: 9, closeHour: 17, status: 'open' },
  {
    dayIndex: 6,
    day: 'Saturday',
    short: 'Sat',
    display: 'Call to confirm',
    openHour: 9,
    closeHour: 17,
    status: 'verify',
    note: 'Hours may vary on Saturdays — please call or text (626) 820-9032 to confirm.',
  },
  { dayIndex: 0, day: 'Sunday', short: 'Sun', display: '9:00 AM – 5:00 PM', openHour: 9, closeHour: 17, status: 'open' },
];

export type ServiceCategory = 'all' | 'full' | 'quick' | 'specialty';

export interface GroomingService {
  id: string;
  title: string;
  badge?: string;
  category: Exclude<ServiceCategory, 'all'>;
  description: string;
  includes: string[];
  priceLabel: string;
  priceNote: string;
  quoteOption: string;
  accent: 'terracotta' | 'teal' | 'butter';
  iconName: 'scissors' | 'bath' | 'sparkles' | 'heart' | 'feather' | 'smile';
}

export const SERVICES: GroomingService[] = [
  {
    id: 'full-grooming',
    title: 'Full Grooming & Haircut',
    badge: 'Most Requested',
    category: 'full',
    description:
      'Complete head-to-tail styling including a bath, blow-dry, full body trim, and gentle sanitary trim tailored to your dog’s coat.',
    includes: [
      'Cleansing bath & blow-dry',
      'Full body trim & breed styling',
      'Sanitary trim',
      'Nail trim, ear cleaning & anal gland expression',
    ],
    priceLabel: '$70–$75 under 20 lbs*',
    priceNote: '*Starting quote for under 20 lbs; larger dogs & matting quoted by call/text.',
    quoteOption: 'Full grooming',
    accent: 'terracotta',
    iconName: 'scissors',
  },
  {
    id: 'bath-and-groom',
    title: 'Bath & Brush',
    badge: 'Between Haircuts',
    category: 'full',
    description:
      'Ideal between full haircuts for a fresh, clean coat without taking down overall length.',
    includes: [
      'Shampoo & warm bath',
      'Gentle blow-dry',
      'Thorough brush-out',
      'Fresh, clean scent & tidy-up',
    ],
    priceLabel: 'Call / text for quote',
    priceNote: 'Varies by size, breed & coat condition.',
    quoteOption: 'Bath and groom only',
    accent: 'teal',
    iconName: 'bath',
  },
  {
    id: 'puppy-grooming',
    title: 'Puppy Grooming',
    badge: 'First-Timer Favorite',
    category: 'specialty',
    description:
      'Calm, patient introductions built for puppies experiencing the tub, dryer, clippers, and gentle face handling for the first time.',
    includes: [
      'Extra-gentle pace & handling',
      'Introduction to bath & dryer sounds',
      'Sensitive-area comfort checks',
      'Quick intake notes for allergies or shy spots',
    ],
    priceLabel: 'Call / text for quote',
    priceNote: 'Bring a current rabies record at check-in.',
    quoteOption: 'Puppy grooming',
    accent: 'butter',
    iconName: 'heart',
  },
  {
    id: 'walk-in-nails',
    title: 'Walk-In Nail Trim & Grind',
    badge: 'No Appointment Needed',
    category: 'quick',
    description:
      'Fast nail clipping and smooth grinding — stop by during open hours for a quick paw refresh.',
    includes: [
      'Careful nail clipping',
      'Smooth nail grinding',
      'Walk-in friendly during business hours',
    ],
    priceLabel: 'Call / walk in for rate',
    priceNote: 'Call ahead on Saturdays & holidays to confirm open hours.',
    quoteOption: 'Walk-in nail trim & grind',
    accent: 'teal',
    iconName: 'sparkles',
  },
  {
    id: 'deshedding-matting',
    title: 'De-Shedding & Matting Removal',
    badge: 'Double & Curly Coats',
    category: 'specialty',
    description:
      'Focused coat care for heavy shedders like Huskies and tangled curly coats.',
    includes: [
      'Targeted undercoat de-shedding',
      'Careful matting removal',
      'Coat-condition assessment at check-in',
    ],
    priceLabel: 'Quoted at check-in / text',
    priceNote: 'Final price depends on matting severity & pet temperament.',
    quoteOption: 'De-shedding / matting removal',
    accent: 'terracotta',
    iconName: 'feather',
  },
  {
    id: 'hygiene-care',
    title: 'Teeth Brushing & Ear Care',
    badge: 'Add-On Specialty',
    category: 'quick',
    description:
      'Keep ears clean and breath fresh alongside your regular bath or haircut.',
    includes: [
      'Teeth brushing',
      'Gentle ear cleaning',
      'Face & paw comfort attention',
    ],
    priceLabel: 'Ask when booking',
    priceNote: 'Ear cleaning & anal gland expression included with under-20 lb haircuts.',
    quoteOption: 'Pet haircut + teeth brushing',
    accent: 'butter',
    iconName: 'smile',
  },
];

export const HISTORICAL_PRICING_REPORTS = [
  {
    pet: 'Under 20 lbs (e.g. Maltipoo)',
    service: 'Full haircut w/ nail trim, ear cleaning & anal glands',
    amount: '$70–$75',
    source: 'Eva S., Owner',
  },
  {
    pet: '50 lb Goldendoodle',
    service: 'Bath, cut, ear cleaning & anal gland care',
    amount: '$120 (incl. tip)',
    source: 'Gabrielle L. · Dec 2024',
  },
  {
    pet: 'Husky',
    service: 'Full treatment: bath, trim, nails & flea medication',
    amount: '$85',
    source: 'Jason Chi Lo · Google',
  },
  {
    pet: 'Small dog cut & wash',
    service: 'Cut, wash & nail trimming',
    amount: '$48',
    source: 'Akane Fosho K. · Oct 2020',
  },
];

export const VERIFIED_BREEDS = [
  'Poodles',
  'Goldendoodles',
  'Maltipoos',
  'Shih Tzus',
  'Chihuahuas',
  'Westies',
  'Huskies',
  'Border Collies',
  'Shoo-Poos',
  'First-Time Puppies',
  'Anxious & Sensitive Dogs',
];

export type ReviewFilter = 'all' | 'gentle' | 'scheduling' | 'results' | 'yelp' | 'google';

export interface ReviewItem {
  id: string;
  author: string;
  platform: 'Yelp' | 'Google';
  rating: number;
  date: string;
  excerpt: string;
  tags: Array<'gentle' | 'scheduling' | 'results'>;
  petDetail?: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'elektra',
    author: 'Elektra O.',
    platform: 'Yelp',
    rating: 5,
    date: 'Dec 8, 2026',
    excerpt:
      'they always leave him nice and clean! Not only that but I can tell they care for the dogs that they are working with because my dog hates baths but never comes home in distress or anxious. Thank you Eva!',
    tags: ['gentle', 'results'],
    petDetail: 'Bath-shy dog',
  },
  {
    id: 'miss-a',
    author: 'Miss A.',
    platform: 'Yelp',
    rating: 5,
    date: 'Jun 28, 2026',
    excerpt:
      'They do a great job with my poodle. It’s also very easy to schedule an appointment. Just send a text message and they reply to confirm a date and time.',
    tags: ['scheduling', 'results'],
    petDetail: 'Poodle',
  },
  {
    id: 'marilyn',
    author: 'Marilyn Mallari',
    platform: 'Google',
    rating: 5,
    date: '3 months ago',
    excerpt:
      'I felt the love & compassion to my dog . They explained me all the details coz my dog has behavior that he doesn’t want to be touch on his face and they told me that they will do their best and they didn’t disappoint me.',
    tags: ['gentle', 'results'],
    petDetail: 'Sensitive around face',
  },
  {
    id: 'beto',
    author: 'Beto V.',
    platform: 'Yelp',
    rating: 5,
    date: 'Feb 6, 2026',
    excerpt:
      'I took our "JimmyJax" shoo-poo in for grooming last week. ... it’s all about Eva the founder of dirty dog and her working staff. ... after 2 hours jimmyjax is already and done.',
    tags: ['scheduling', 'results'],
    petDetail: 'Shoo-Poo',
  },
  {
    id: 'destiny',
    author: 'Destiny Vasquez',
    platform: 'Google',
    rating: 5,
    date: 'a year ago',
    excerpt:
      'I took my two chihuahuas here for their first grooming appointment ever. ... They communicated in a timely manner and my babies were clean and trimmed nicely. The price was reasonable compared to other places.',
    tags: ['gentle', 'scheduling'],
    petDetail: 'Two Chihuahuas (1st groom)',
  },
  {
    id: 'gabrielle',
    author: 'Gabrielle L.',
    platform: 'Yelp',
    rating: 5,
    date: 'Dec 16, 2024',
    excerpt:
      'Booking was super easy, and I had a reservation within the next 3 days. My golden doodle is 50 lb. For a bath, cut, anal, ear it cost $120 (including tip), which is a reasonable price.',
    tags: ['scheduling', 'results'],
    petDetail: '50 lb Goldendoodle',
  },
  {
    id: 'johnson',
    author: 'Johnson L.',
    platform: 'Yelp',
    rating: 5,
    date: 'May 24, 2025',
    excerpt:
      'Great place coming here to groom our two westies. Always accommodating and had fair prices and were able to finish around 3-4 hours.',
    tags: ['scheduling', 'results'],
    petDetail: 'Two Westies',
  },
  {
    id: 'allyson',
    author: 'Allyson Saito',
    platform: 'Google',
    rating: 5,
    date: 'a year ago',
    excerpt:
      'I love that they take walk in nail trimming. They cut and grind. And they always remember me and my dog.',
    tags: ['gentle', 'scheduling'],
    petDetail: 'Walk-in nails',
  },
];

export interface GallerySlot {
  id: string;
  slotLabel: string;
  shotIdea: string;
  breedTag: string;
  aspect: 'tall' | 'square' | 'wide';
  bgTint: string;
  iconColor: string;
  yelpImageUrl: string;
  yelpPhotoPageUrl: string;
  caption: string;
  attribution: string;
  date: string;
  alt: string;
  objectPosition?: string;
}

export const YELP_TOTAL_PHOTOS = 441;

export const GALLERY_SLOTS: GallerySlot[] = [
  {
    id: 'slot-1',
    slotLabel: 'Poodle Cut Glow-Up',
    shotIdea: 'Fresh Poodle cut — praised by Miss A.',
    breedTag: 'Full Haircut',
    aspect: 'tall',
    bgTint: 'bg-[#FCEEE0]',
    iconColor: 'text-[#E05A37]',
    yelpImageUrl: 'https://s3-media0.fl.yelpcdn.com/bphoto/hujSSgFVfefwwm798eBkng/2000o.jpg',
    yelpPhotoPageUrl: 'https://www.yelp.com/biz_photos/dirty-dog-grooming-rowland-heights?select=hujSSgFVfefwwm798eBkng',
    caption: 'Poodle cut - excellent',
    attribution: 'Miss A.',
    date: 'Jun 28, 2026',
    alt: 'Dirty Dog Grooming - Poodle cut - excellent - Rowland Heights, CA',
    objectPosition: 'object-center',
  },
  {
    id: 'slot-2',
    slotLabel: 'Puppy First Groom',
    shotIdea: 'Smiling puppy wearing a bandana right after grooming',
    breedTag: 'Puppy Grooming',
    aspect: 'square',
    bgTint: 'bg-[#E3F3F3]',
    iconColor: 'text-[#1F6E78]',
    yelpImageUrl: 'https://s3-media0.fl.yelpcdn.com/bphoto/nCroWTqmzgTHHQ6qbr8GDw/o.jpg',
    yelpPhotoPageUrl: 'https://www.yelp.com/biz_photos/dirty-dog-grooming-rowland-heights?select=nCroWTqmzgTHHQ6qbr8GDw',
    caption: 'They gave my puppy a bandana after grooming. So cute!',
    attribution: 'J L.',
    date: 'Jul 4, 2020',
    alt: 'Dirty Dog Grooming - Puppy wearing a bandana after grooming',
    objectPosition: 'object-center',
  },
  {
    id: 'slot-3',
    slotLabel: 'Small Dog Tidy',
    shotIdea: 'Handsome terrier/Yorkie trim by Dirty Dog Grooming',
    breedTag: 'Small Breed Trim',
    aspect: 'square',
    bgTint: 'bg-[#FFF1CC]',
    iconColor: 'text-[#C87D18]',
    yelpImageUrl: 'https://s3-media0.fl.yelpcdn.com/bphoto/_Wc7Xi9xQe_vqyAQtgzuWg/2000o.jpg',
    yelpPhotoPageUrl: 'https://www.yelp.com/biz_photos/dirty-dog-grooming-rowland-heights?select=_Wc7Xi9xQe_vqyAQtgzuWg',
    caption: 'Handsome thx to Dirty Dog',
    attribution: 'Eric V.',
    date: 'Jan 22, 2023',
    alt: 'Dirty Dog Grooming - Handsome thx to Dirty Dog small dog haircut',
    objectPosition: 'object-top',
  },
  {
    id: 'slot-4',
    slotLabel: 'Nail Trim & Care',
    shotIdea: 'Honey getting her nails trimmed & cared for',
    breedTag: 'Nail Trim',
    aspect: 'wide',
    bgTint: 'bg-[#E6F4EC]',
    iconColor: 'text-[#2F855A]',
    yelpImageUrl: 'https://s3-media0.fl.yelpcdn.com/bphoto/1PemEvisTqg8gbnz9nbl6Q/o.jpg',
    yelpPhotoPageUrl: 'https://www.yelp.com/biz_photos/dirty-dog-grooming-rowland-heights?select=1PemEvisTqg8gbnz9nbl6Q',
    caption: 'Honey getting her nails done. Definitely 2up.',
    attribution: 'Toni S.',
    date: 'Aug 31, 2024',
    alt: 'Dirty Dog Grooming - Honey getting her nails done',
    objectPosition: 'object-left',
  },
  {
    id: 'slot-5',
    slotLabel: 'Matting Removal & Summer Cut',
    shotIdea: 'Frodo after matting removal and a cool summer haircut',
    breedTag: 'Matting Removal',
    aspect: 'square',
    bgTint: 'bg-[#FCEEE0]',
    iconColor: 'text-[#C84726]',
    yelpImageUrl: 'https://s3-media0.fl.yelpcdn.com/bphoto/WnefYgONOebK1CX8M0_8ng/2000o.jpg',
    yelpPhotoPageUrl: 'https://www.yelp.com/biz_photos/dirty-dog-grooming-rowland-heights?select=WnefYgONOebK1CX8M0_8ng',
    caption: 'After pic. Frodo is now able to move more freely with no matting and is so happy with his summer haircut..',
    attribution: 'Stan W.',
    date: 'May 10, 2025',
    alt: 'Dirty Dog Grooming - Frodo after matting removal summer haircut',
    objectPosition: 'object-center',
  },
  {
    id: 'slot-6',
    slotLabel: 'Puente Hills Storefront',
    shotIdea: 'Dirty Dog Grooming exterior at 17360 Colima Rd',
    breedTag: 'The Shop',
    aspect: 'square',
    bgTint: 'bg-[#E3F3F3]',
    iconColor: 'text-[#1F6E78]',
    yelpImageUrl: 'https://s3-media0.fl.yelpcdn.com/bphoto/dPFUUCO1po9fM4Pkoir3OQ/2000o.jpg',
    yelpPhotoPageUrl: 'https://www.yelp.com/biz_photos/dirty-dog-grooming-rowland-heights?select=dPFUUCO1po9fM4Pkoir3OQ',
    caption: 'Dirty Dog Grooming · Rowland Heights, CA',
    attribution: 'Hueimin K.',
    date: 'Jun 1, 2024',
    alt: 'Dirty Dog Grooming storefront in Rowland Heights, CA',
    objectPosition: 'object-center',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'How do I book an appointment?',
    answer:
      'Call or send a quick text to (626) 820-9032 with your dog’s breed, weight, and preferred service. You can also reach out through Yelp — typical reply time is around 10 minutes.',
  },
  {
    question: 'Do I need to bring vaccination records?',
    answer:
      'Yes — please bring a current rabies vaccination record at check-in. On your first visit, plan a few extra minutes for a quick intake form covering contact info, allergies, injuries, or sensitive areas.',
  },
  {
    question: 'Do you accept walk-ins?',
    answer:
      'Yes for nail trimming and grinding! For full grooming or haircuts, booking ahead is recommended since slots fill quickly — call or text (626) 820-9032 to check same-day openings.',
  },
  {
    question: 'How much does grooming cost?',
    answer:
      'For dogs under 20 lbs, haircuts start at $70–$75 including nail trim, ear cleaning, and anal gland expression (final price depends on coat condition and temperament). Call or text (626) 820-9032 for an exact quote.',
  },
  {
    question: 'How long does a grooming session take?',
    answer:
      'Most single-dog grooming sessions take around 2 hours. Larger coats or multi-dog visits typically take about 3–4 hours.',
  },
  {
    question: 'What are your Saturday and holiday hours?',
    answer:
      'Regular weekday and Sunday hours are 9:00 AM – 5:00 PM (closed Mondays). Saturday and holiday hours can vary — please call or text (626) 820-9032 before heading over.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept credit cards, debit cards, and NFC mobile payments.',
  },
  {
    question: 'Do you groom cats or offer self-serve dog wash?',
    answer:
      'Please call (626) 820-9032 ahead of time to confirm current availability for cat grooming or self-serve wash options.',
  },
  {
    question: 'Where are you located and where can I park?',
    answer:
      'We’re at 17360 Colima Rd, Rowland Heights, CA 91748 inside Puente Hills Town Center — right near Marshalls, Skechers, Bath & Body Works, and Five Below. Both the parking area near the door and the entrance are wheelchair accessible.',
  },
];
