import type { BudgetOptionValue } from '../types/enquiry';

/**
 * Centralized project configuration.
 * Update placeholder values in this single file once final project details are confirmed.
 */
export const PROJECT_INFO = {
  brandName: 'ALIGANJ GREENS',
  tagline: 'Residential Plotted Development',
  city: 'Aliganj, Lucknow',
  fullAddress: 'Aliganj, Lucknow, Uttar Pradesh',
  priceFrom: '₹XX Lakhs',
  plotSizes: 'XX – XX Sq. Yards',
  projectType: 'Residential Plots',
  contactPhonePlaceholder: '+91 XXXXX XXXXX',
  contactEmailPlaceholder: 'enquiries@example.com',
  copyrightYear: 2026,
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Aliganj,%20Lucknow,%20Uttar%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Aliganj,+Lucknow,+Uttar+Pradesh',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Project', href: '#about' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Location', href: '#location' },
  { label: 'FAQ', href: '#faq' },
] as const;

export interface HighlightItem {
  id: string;
  icon: 'compass' | 'layers' | 'route' | 'trees' | 'map-pin' | 'trending-up';
  title: string;
  description: string;
  statusTag: string;
}

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'planned-layout',
    icon: 'compass',
    title: 'Planned Residential Development',
    description:
      'A proposed plotted layout designed around comfortable spacing, balanced proportions, and calm residential living.',
    statusTag: 'Proposed',
  },
  {
    id: 'flexible-plots',
    icon: 'layers',
    title: 'Flexible Plot Options',
    description:
      'Placeholder plot configurations envisioned to suit diverse home plans — from compact family residences to spacious layouts.',
    statusTag: 'Placeholder Details',
  },
  {
    id: 'road-connectivity',
    icon: 'route',
    title: 'Road Connectivity',
    description:
      'Positioned in Aliganj, Lucknow with proposed internal access roads planned for smooth everyday movement.',
    statusTag: 'Proposed',
  },
  {
    id: 'green-surroundings',
    icon: 'trees',
    title: 'Green Surroundings',
    description:
      'Envisioned with landscaped green buffers and tree-lined avenues to create a peaceful, breathable neighborhood feel.',
    statusTag: 'Concept',
  },
  {
    id: 'convenient-location',
    icon: 'map-pin',
    title: 'Convenient Location',
    description:
      'Situated in an established residential belt of Aliganj, offering practical day-to-day access across Lucknow.',
    statusTag: 'Locality Overview',
  },
  {
    id: 'investment-potential',
    icon: 'trending-up',
    title: 'Investment Opportunity',
    description:
      'Land ownership offers long-term flexibility to build on your timeline or hold as a personal real-estate asset.',
    statusTag: 'General Consideration',
  },
];

export interface LandmarkItem {
  id: string;
  category: string;
  label: string;
  distance: string;
  icon: 'shopping-bag' | 'graduation-cap' | 'stethoscope' | 'road' | 'train-front';
}

export const NEARBY_LANDMARKS: LandmarkItem[] = [
  {
    id: 'shopping',
    category: 'Retail & Daily Needs',
    label: 'Nearby Shopping Area',
    distance: 'XX km',
    icon: 'shopping-bag',
  },
  {
    id: 'education',
    category: 'Education',
    label: 'Educational Institutions',
    distance: 'XX km',
    icon: 'graduation-cap',
  },
  {
    id: 'healthcare',
    category: 'Medical Access',
    label: 'Healthcare Facilities',
    distance: 'XX km',
    icon: 'stethoscope',
  },
  {
    id: 'roads',
    category: 'Transit Corridor',
    label: 'Major Road Connectivity',
    distance: 'XX km',
    icon: 'road',
  },
  {
    id: 'city-hubs',
    category: 'City Connections',
    label: 'Key Lucknow Transit Hub',
    distance: 'XX km',
    icon: 'train-front',
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'plots-overview',
    src: '/images/gallery-plots.jpg',
    alt: 'Conceptual aerial view of neatly planned green residential plots with paved internal roads',
    category: 'Residential Plots',
    caption: 'Illustrative plotted enclave concept showing organized parcels and tree-lined lanes.',
  },
  {
    id: 'green-park',
    src: '/images/gallery-park.jpg',
    alt: 'Conceptual landscaped green community park with stone walking path and shade trees',
    category: 'Green Landscapes',
    caption: 'Representational landscaped garden atmosphere envisioned for serene community living.',
  },
  {
    id: 'internal-avenue',
    src: '/images/gallery-roads.jpg',
    alt: 'Conceptual wide paved internal residential road lined with manicured hedges and trees',
    category: 'Internal Roads',
    caption: 'Illustrative tree-lined internal avenue with calm pedestrian edges and subtle lighting.',
  },
  {
    id: 'villa-vision',
    src: '/images/gallery-villa.jpg',
    alt: 'Conceptual modern two-story residence designed with limestone and timber on a spacious plot',
    category: 'Modern Architecture',
    caption: 'Design inspiration showing the style of custom residence owners may envision building.',
  },
  {
    id: 'community-surroundings',
    src: '/images/gallery-community.jpg',
    alt: 'Illustrative leafy residential neighborhood boulevard under soft morning sunlight',
    category: 'Community Surroundings',
    caption: 'Calm neighborhood ambience illustrating green canopy streets and low-density surroundings.',
  },
  {
    id: 'evening-avenue',
    src: '/images/final-cta-dusk.jpg',
    alt: 'Conceptual twilight view of a serene residential driveway with warm low-level lighting',
    category: 'Evening Ambience',
    caption: 'Understated dusk lighting concept highlighting tranquil residential character.',
  },
];

export interface BudgetOption {
  value: BudgetOptionValue;
  label: string;
}

export const BUDGET_OPTIONS: BudgetOption[] = [
  { value: 'Below 20 Lakhs', label: 'Below ₹20 Lakhs' },
  { value: '20-30 Lakhs', label: '₹20–30 Lakhs' },
  { value: '30-50 Lakhs', label: '₹30–50 Lakhs' },
  { value: '50 Lakhs+', label: '₹50 Lakhs+' },
  { value: 'Not Decided Yet', label: 'Not Decided Yet' },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'location',
    question: 'Where is the residential project located?',
    answer:
      'The proposed project is located in Aliganj, Lucknow, Uttar Pradesh. Exact site coordinates, approach road details, and a map pin are placeholder items at this stage and will be shared directly when you submit an enquiry.',
  },
  {
    id: 'plot-sizes',
    question: 'What plot sizes are available?',
    answer:
      'Indicative plot configurations are currently listed as XX – XX Sq. Yards (placeholder). Final available plot dimensions, facing options, and inventory sheets will be confirmed by the project team upon enquiry.',
  },
  {
    id: 'starting-price',
    question: 'What is the starting price?',
    answer:
      'Plots are currently indicated as starting from ₹XX Lakhs (placeholder pricing). Official pricing, per-square-yard rates, applicable charges, and payment schedules are subject to final project confirmation and will be shared on request.',
  },
  {
    id: 'enquire-availability',
    question: 'How can I enquire about plot availability?',
    answer:
      'Simply complete the enquiry form on this page with your full name, 10-digit Indian mobile number, and preferred budget range. Once confirmed, a representative will contact you with current plot availability and project updates.',
  },
  {
    id: 'site-visit',
    question: 'How can I schedule a site visit?',
    answer:
      'Submit your details through the enquiry form and mention your preferred timing when our team reaches out. Placeholder site-visit coordination slots will be confirmed directly once contact details are verified.',
  },
  {
    id: 'documents',
    question: 'What documents are available for review?',
    answer:
      'No approvals, legal certifications, or registration numbers are claimed on this preview page. Verified project documentation and applicable statutory records should always be requested and independently reviewed prior to any booking decision.',
  },
];
