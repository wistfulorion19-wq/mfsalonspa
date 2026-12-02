export type ServiceCategoryId = 'nail-care' | 'hair-services' | 'lashes-brows' | 'spa-massage';

export interface PriceItem {
  name: string;
  price: string;
}

export interface PriceCategory {
  id: ServiceCategoryId;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: PriceItem[];
}

export interface SignatureServiceCard {
  id: ServiceCategoryId;
  index: string;
  title: string;
  description: string;
  servicesList: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  objectPosition?: string;
}

export const SALON_IMAGES = {
  heroInterior: '/src/assets/images/hero_salon_interior_1796110598778.jpg',
  brandRitual: '/src/assets/images/brand_editorial_ritual_1796110599963.jpg',
  nailCare: '/src/assets/images/service_nail_care_1796110599281.jpg',
  hairStyling: '/src/assets/images/service_hair_styling_1796110600058.jpg',
  lashesBrows: '/src/assets/images/service_lashes_brows_1796110600567.jpg',
  spaMassage: '/src/assets/images/service_spa_massage_1796110601715.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Price List', href: '#price-list' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SIGNATURE_SERVICES: SignatureServiceCard[] = [
  {
    id: 'nail-care',
    index: '01',
    title: 'Nail Care',
    description: 'Beautiful nails, carefully styled to complement your personality.',
    servicesList: 'Manicure, Pedicure, Gel Polish, Soft Gel, Nail Extension, Foot Spa with Pedicure.',
    image: SALON_IMAGES.nailCare,
    imageAlt: 'Manicured hands with sheer rose soft gel polish on cream linen and stone',
  },
  {
    id: 'hair-services',
    index: '02',
    title: 'Hair Styling',
    description: 'Refresh your look with beautiful cuts, color, and hair treatments.',
    servicesList:
      'Haircuts, Blow Dry, Hair Iron, Hair Spa, Hair Color, Highlights, Rebonding, Keratin, Botox, Brazilian, and Cysteine.',
    image: SALON_IMAGES.hairStyling,
    imageAlt: 'Glossy brunette hair with warm caramel dimensional highlights and smooth styling',
  },
  {
    id: 'lashes-brows',
    index: '03',
    title: 'Lashes & Brows',
    description: 'Enhance your natural features with beautiful lash and brow treatments.',
    servicesList: 'Eyelash Extension, Eyelash Lift, Eyebrow Lamination with Tint.',
    image: SALON_IMAGES.lashesBrows,
    imageAlt: 'Editorial close-up of naturally lifted eyelashes and feathered laminated brows',
  },
  {
    id: 'spa-massage',
    index: '04',
    title: 'Spa & Massage',
    description: 'Take a moment to relax, recharge, and enjoy a little self-care.',
    servicesList: 'Foot and Hand Spa, Full Body Massage.',
    image: SALON_IMAGES.spaMassage,
    imageAlt: 'Serene boutique spa room with ivory linen massage bed, stones, and botanical oil',
  },
];

export const PRICE_MENU: PriceCategory[] = [
  {
    id: 'nail-care',
    title: 'Nail Care',
    subtitle: 'Hand & foot grooming, gel finishes, and soft extensions',
    image: SALON_IMAGES.nailCare,
    imageAlt: 'Nail care editorial detail',
    items: [
      { name: 'Manicure', price: '₱100' },
      { name: 'Pedicure', price: '₱120' },
      { name: 'Gel Polish', price: '₱399' },
      { name: 'Soft Gel', price: '₱799' },
      { name: 'Nail Extension', price: '₱399' },
      { name: 'Foot Spa w/ Pedicure', price: '₱399' },
    ],
  },
  {
    id: 'hair-services',
    title: 'Hair Services',
    subtitle: 'Precision cuts, dimensional color, and restorative treatments',
    image: SALON_IMAGES.hairStyling,
    imageAlt: 'Hair styling editorial detail',
    items: [
      { name: 'Hair Cut (Men & Women)', price: '₱120' },
      { name: 'Blow Dry', price: '₱149' },
      { name: 'Hair Iron', price: '₱299' },
      { name: 'Hair Spa (Above Shoulder)', price: '₱499' },
      { name: 'Cellophane (Above Shoulder)', price: '₱799' },
      { name: 'Hair Color (Men Cut)', price: '₱499' },
      { name: 'Hair Highlight (Men)', price: '₱299' },
      { name: 'Hair Color (Above Shoulder)', price: '₱799' },
      { name: 'Hair Highlight (Above Shoulder)', price: '₱499' },
      { name: 'Hair Rebonding (Above Shoulder)', price: '₱799' },
      { name: 'Hair Keratin (Above Shoulder)', price: '₱899' },
      { name: 'Hair Botox (Above Shoulder)', price: '₱799' },
      { name: 'Hair Brazilian (Above Shoulder)', price: '₱999' },
      { name: 'Cysteine (Above Shoulder)', price: '₱2,499' },
    ],
  },
  {
    id: 'lashes-brows',
    title: 'Lashes & Brows',
    subtitle: 'Subtle lift, definition, and effortless framing',
    image: SALON_IMAGES.lashesBrows,
    imageAlt: 'Lashes and brows editorial detail',
    items: [
      { name: 'Eyelash Extension', price: '₱399' },
      { name: 'Eyelash Lift', price: '₱299' },
      { name: 'Eyebrow Lamination with Tint', price: '₱499' },
    ],
  },
  {
    id: 'spa-massage',
    title: 'Spa & Massage',
    subtitle: 'Restorative rituals to unwind body and mind',
    image: SALON_IMAGES.spaMassage,
    imageAlt: 'Spa and massage editorial detail',
    items: [
      { name: 'Foot and Hand Spa', price: '₱249' },
      { name: 'Full Body Massage', price: '₱599' },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'salon-interior',
    title: 'Sunlit Styling Sanctuary',
    category: 'Salon Interior',
    caption: 'Warm travertine stations, arched mirrors, and quiet morning light.',
    image: SALON_IMAGES.heroInterior,
    imageAlt: 'Minimalist sunlit beauty salon interior with arched mirrors and bouclé seating',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-center',
  },
  {
    id: 'nail-artistry',
    title: 'Sheer Soft Gel & Nail Art',
    category: 'Manicure & Nail Art',
    caption: 'Refined milky rose finishes with delicate metallic detail.',
    image: SALON_IMAGES.nailCare,
    imageAlt: 'Manicured nails with sheer rose polish and fine gold accent',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'hair-color-styling',
    title: 'Luminous Cut, Color & Highlights',
    category: 'Hair Styling & Color',
    caption: 'Dimensional caramel tones paired with silky keratin smoothness.',
    image: SALON_IMAGES.hairStyling,
    imageAlt: 'Glossy brunette hair with warm highlights and soft waves',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'object-top',
  },
  {
    id: 'lashes-and-brows',
    title: 'Lash Lift & Brow Lamination',
    category: 'Eyelash & Eyebrow Treatments',
    caption: 'Softly feathered brows and natural-looking curl definition.',
    image: SALON_IMAGES.lashesBrows,
    imageAlt: 'Close-up of lifted eyelashes and laminated eyebrows',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
  {
    id: 'botanical-care',
    title: 'Curated Treatment Rituals',
    category: 'Hair & Beauty Care',
    caption: 'Thoughtfully selected serums and restorative care essentials.',
    image: SALON_IMAGES.brandRitual,
    imageAlt: 'Amber glass hair serum bottles, mother-of-pearl comb, and silk ribbon on stone',
    aspectClass: 'aspect-square',
    objectPosition: 'object-center',
  },
  {
    id: 'spa-sanctuary',
    title: 'Calm Spa & Massage Suite',
    category: 'Spa & Massage',
    caption: 'Soft linen, warm river stones, and unhurried relaxation.',
    image: SALON_IMAGES.spaMassage,
    imageAlt: 'Tranquil massage suite dressed in ivory linen with warm stones',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-center',
  },
];

export const CONTACT_INFO = {
  address: '[INSERT SALON ADDRESS]',
  phone: '[INSERT CONTACT NUMBER]',
  facebook: '[INSERT FACEBOOK PAGE]',
  hours: '[INSERT OPERATING HOURS]',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.680085081347!2d121.13245507590362!3d14.560278178061333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c70e4629c5b9%3A0x9455130e3087e81c!2sMagic%20Fix!5e0!3m2!1sen!2sph!4v1796116015411!5m2!1sen!2sph',
} as const;
