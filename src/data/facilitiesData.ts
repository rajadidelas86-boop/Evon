export const IMAGES = {
  hero: '/src/assets/images/hero_facilities_1796582395308.jpg',
  about: '/src/assets/images/about_facilities_1796582395906.jpg',
  cleaning: '/src/assets/images/cleaning_services_1796582396999.jpg',
  technical: '/src/assets/images/technical_maintenance_1796582396877.jpg',
  hospitality: '/src/assets/images/hospitality_facilities_1796582398066.jpg',
  healthcare: '/src/assets/images/healthcare_facilities_1796582398515.jpg',
} as const;

export const CONTACT_INFO = {
  businessName: 'WideSpace Facilities',
  founder: 'Evon Rophe Adidela',
  contactPerson: 'Evon Rophe Adidela',
  location: 'United Arab Emirates (UAE)',
  telephoneDisplay: '+971 4 566 7194',
  telephoneHref: 'tel:+97145667194',
  whatsappDisplay: '+971 4 566 7194',
  whatsappHref: 'https://wa.me/97145667194',
  email: 'admin@widespacefacilities.com',
  emailHref: 'mailto:admin@widespacefacilities.com',
  websiteDisplay: 'widespacefacilities.com',
  websiteHref: 'https://widespacefacilities.com/',
  address: 'Office No: 30, Ground Floor, Crystal Towers 4, Al Quoz 4, Dubai, UAE',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Crystal+Towers+4+Al+Quoz+4+Dubai+UAE',
  // Placeholder for optional social channel — omitted from UI when null
  linkedinUrl: null as string | null,
};

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Sectors We Serve', href: '#sectors' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
];

export const FOOTER_LINKS: NavLinkItem[] = [
  ...NAV_LINKS,
  { label: 'Contact Us', href: '#contact' },
];

export type ServiceCategory = 'all' | 'cleaning' | 'technical';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  category: 'cleaning' | 'technical';
  iconName:
    | 'Building2'
    | 'Sparkles'
    | 'ShoppingBag'
    | 'Briefcase'
    | 'Wrench'
    | 'Zap'
    | 'Droplets'
    | 'Wind'
    | 'HardHat'
    | 'Layers';
  image?: string;
  imageAlt?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Commercial Cleaning',
    description:
      'Professional cleaning solutions for offices, commercial buildings and workplaces.',
    category: 'cleaning',
    iconName: 'Building2',
    image: IMAGES.cleaning,
    imageAlt:
      'Commercial cleaning specialist maintaining polished floors in a modern Dubai corporate office lobby',
  },
  {
    number: '02',
    title: 'Deep Cleaning',
    description:
      'Detailed cleaning solutions for different commercial and residential environments.',
    category: 'cleaning',
    iconName: 'Sparkles',
  },
  {
    number: '03',
    title: 'Retail Cleaning',
    description:
      'Cleaning solutions for shopping centres, showrooms and retail establishments.',
    category: 'cleaning',
    iconName: 'ShoppingBag',
  },
  {
    number: '04',
    title: 'Office Cleaning',
    description:
      'Maintaining clean, organised and professional office environments.',
    category: 'cleaning',
    iconName: 'Briefcase',
  },
  {
    number: '05',
    title: 'Technical Maintenance',
    description:
      'General technical maintenance and building support services.',
    category: 'technical',
    iconName: 'Wrench',
    image: IMAGES.technical,
    imageAlt:
      'Certified technical maintenance engineer inspecting commercial HVAC and electrical control panels',
  },
  {
    number: '06',
    title: 'Electrical Maintenance',
    description:
      'Electrical maintenance support for commercial and building environments.',
    category: 'technical',
    iconName: 'Zap',
  },
  {
    number: '07',
    title: 'Plumbing Maintenance',
    description:
      'General plumbing maintenance and related facility support.',
    category: 'technical',
    iconName: 'Droplets',
  },
  {
    number: '08',
    title: 'HVAC Maintenance',
    description:
      'Maintenance support for heating, ventilation and air-conditioning systems.',
    category: 'technical',
    iconName: 'Wind',
  },
  {
    number: '09',
    title: 'Building Maintenance',
    description:
      'General maintenance solutions to support building operations.',
    category: 'technical',
    iconName: 'HardHat',
  },
  {
    number: '10',
    title: 'Facilities Management',
    description:
      'Integrated support for cleaning and technical facility requirements.',
    category: 'technical',
    iconName: 'Layers',
  },
];

export interface SectorItem {
  id: string;
  name: string;
  description: string;
  iconName:
    | 'ShoppingBag'
    | 'Building2'
    | 'Hotel'
    | 'GraduationCap'
    | 'Home'
    | 'Landmark'
    | 'Palette'
    | 'Factory'
    | 'HeartPulse'
    | 'Plane'
    | 'Utensils';
  image?: string;
  imageAlt?: string;
  accentPattern: 'grid' | 'arch' | 'lines' | 'facets' | 'horizon';
}

export const SECTORS: SectorItem[] = [
  {
    id: 'retail',
    name: 'Retail',
    description:
      'Shopping malls, retail outlets, showrooms and shopping centres.',
    iconName: 'ShoppingBag',
    image: IMAGES.cleaning,
    imageAlt:
      'Clean and polished modern retail showroom and commercial lobby in Dubai',
    accentPattern: 'grid',
  },
  {
    id: 'commercial',
    name: 'Commercial',
    description:
      'Corporate offices, business centres, commercial buildings and workplaces.',
    iconName: 'Building2',
    image: IMAGES.about,
    imageAlt:
      'Modern UAE commercial tower atrium maintained by facilities management professionals',
    accentPattern: 'lines',
  },
  {
    id: 'hospitality',
    name: 'Leisure & Hospitality',
    description:
      'Hotels, resorts, leisure facilities and entertainment venues.',
    iconName: 'Hotel',
    image: IMAGES.hospitality,
    imageAlt:
      'Luxury UAE hotel lobby with gleaming natural stone floors and high architectural ceilings',
    accentPattern: 'arch',
  },
  {
    id: 'education',
    name: 'Education',
    description:
      'Schools, colleges, universities and educational institutions.',
    iconName: 'GraduationCap',
    accentPattern: 'grid',
  },
  {
    id: 'residential',
    name: 'Residential Communities',
    description:
      'Residential buildings, apartments, villas and community facilities.',
    iconName: 'Home',
    image: IMAGES.hero,
    imageAlt:
      'Modern UAE residential and commercial tower complex with landscaped courtyard',
    accentPattern: 'horizon',
  },
  {
    id: 'banking',
    name: 'Banking & Financial Services',
    description:
      'Banks, financial institutions, branches and corporate offices.',
    iconName: 'Landmark',
    accentPattern: 'facets',
  },
  {
    id: 'culture-arts',
    name: 'Culture & Arts',
    description:
      'Museums, galleries, cultural centres and exhibition spaces.',
    iconName: 'Palette',
    accentPattern: 'arch',
  },
  {
    id: 'industrial',
    name: 'Industrial',
    description:
      'Warehouses, factories, industrial facilities and production environments.',
    iconName: 'Factory',
    image: IMAGES.technical,
    imageAlt:
      'Industrial building mechanical plant room maintained by technical engineering staff',
    accentPattern: 'lines',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Hospitals',
    description:
      'Hospitals, medical centres, clinics and healthcare facilities.',
    iconName: 'HeartPulse',
    image: IMAGES.healthcare,
    imageAlt:
      'Spotless modern healthcare clinic corridor in the UAE maintained to strict hygiene standards',
    accentPattern: 'horizon',
  },
  {
    id: 'aviation',
    name: 'Airports & Aviation',
    description:
      'Airports, aviation facilities and associated operational environments.',
    iconName: 'Plane',
    accentPattern: 'lines',
  },
  {
    id: 'restaurants',
    name: 'Restaurants',
    description:
      'Restaurants, cafés, food courts and commercial kitchens.',
    iconName: 'Utensils',
    accentPattern: 'facets',
  },
];

export interface FeatureItem {
  title: string;
  description: string;
  iconName:
    | 'Layers'
    | 'ShieldCheck'
    | 'Compass'
    | 'Clock'
    | 'Award'
    | 'SlidersHorizontal';
}

export const WHY_CHOOSE_FEATURES: FeatureItem[] = [
  {
    title: 'Integrated Solutions',
    description:
      'Cleaning and technical maintenance services through one facilities partner.',
    iconName: 'Layers',
  },
  {
    title: 'Professional Service Delivery',
    description:
      'A professional approach to maintaining commercial and operational environments.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Industry-Focused Solutions',
    description:
      'Services designed around the different requirements of various industries.',
    iconName: 'Compass',
  },
  {
    title: 'Reliable Facility Support',
    description:
      'Practical support for everyday cleaning and maintenance requirements.',
    iconName: 'Clock',
  },
  {
    title: 'Quality-Focused Approach',
    description:
      'A focus on maintaining clean, safe and well-presented environments.',
    iconName: 'Award',
  },
  {
    title: 'Flexible Service Solutions',
    description:
      'Facility support aligned with the needs of different business environments.',
    iconName: 'SlidersHorizontal',
  },
];

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  iconName: 'ClipboardList' | 'CalendarCheck' | 'CheckCircle2';
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: '01',
    title: 'Understand Your Requirements',
    description:
      'We understand your facility, operational requirements and service expectations.',
    iconName: 'ClipboardList',
  },
  {
    step: '02',
    title: 'Plan Your Services',
    description:
      'We identify the cleaning and maintenance requirements and prepare a suitable service approach.',
    iconName: 'CalendarCheck',
  },
  {
    step: '03',
    title: 'Deliver Facility Support',
    description:
      'We provide the agreed cleaning and technical maintenance services to support your environment.',
    iconName: 'CheckCircle2',
  },
];

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'corporate-offices',
    category: 'Corporate Offices',
    title: 'Modern Commercial Workplaces',
    image: IMAGES.about,
    alt: 'Facilities management team coordinating maintenance operations inside a modern UAE corporate office atrium',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'retail-showrooms',
    category: 'Retail Showrooms',
    title: 'Showrooms & Commercial Lobbies',
    image: IMAGES.cleaning,
    alt: 'Professional floor care and commercial cleaning in a polished modern retail showroom and office lobby in Dubai',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'hospitality',
    category: 'Hotels & Hospitality',
    title: 'Hospitality & Guest Environments',
    image: IMAGES.hospitality,
    alt: 'Luxury Dubai hotel lobby featuring polished travertine floors and high-standard facility presentation',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'healthcare',
    category: 'Healthcare Facilities',
    title: 'Clinical Hygiene & Care',
    image: IMAGES.healthcare,
    alt: 'Modern UAE healthcare corridor maintained by specialized housekeeping personnel',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'industrial',
    category: 'Industrial Buildings',
    title: 'Mechanical & Plant Operations',
    image: IMAGES.technical,
    alt: 'Technical maintenance engineer inspecting commercial HVAC and electrical plant systems in an industrial facility',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'residential',
    category: 'Residential Communities',
    title: 'UAE Commercial & Residential Towers',
    image: IMAGES.hero,
    alt: 'Wide architectural view of a modern glass commercial and residential complex in Dubai with facilities maintenance staff',
    aspectClass: 'aspect-[16/10]',
  },
];
