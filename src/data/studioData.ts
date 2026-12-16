export const BRAND = {
  name: 'K71 DETAILING STUDIO',
  shortName: 'K71 Detailing Studio',
  tagline: 'Beyond Clean. Into Perfection.',
  locationShort: 'Ropar (Rupnagar), Punjab, India',
  addressLine1: 'Ropar Bypass, near Shagun Dhaba,',
  addressLine2: 'Rupnagar, Punjab 140001, India.',
  fullAddress: 'K71 Detailing Studio, Ropar Bypass, near Shagun Dhaba, Rupnagar, Punjab 140001, India',
  phoneDisplay: '90696-00071',
  phoneHref: 'tel:+919069600071',
  whatsappNumber: '919069600071',
  whatsappBase: 'https://wa.me/919069600071',
  instagramHandle: '@k71_detailing_studio_ropar',
  instagramUrl: 'https://www.instagram.com/k71_detailing_studio_ropar/',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=K71+Detailing+Studio+Ropar+Bypass+near+Shagun+Dhaba+Rupnagar+Punjab',
  logoSrc: '/assets/k71-logo.png',
  wallPlaqueSrc: '/assets/k71-wall-plaque.jpg',
} as const;

export const STUDIO_IMAGES = {
  heroSuv: '/src/assets/images/hero_luxury_suv_1797437387998.jpg',
  ceramicWork: '/src/assets/images/ceramic_coating_work_1797437389935.jpg',
  ppfBay: '/src/assets/images/ppf_installation_bay_1797437390863.jpg',
  interiorDetail: '/src/assets/images/luxury_interior_detail_1797437391469.jpg',
  motorcycle: '/src/assets/images/motorcycle_detailing_1797437393505.jpg',
  foamWash: '/src/assets/images/foam_wash_studio_1797437393306.jpg',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  vehicleScope: string;
  image: string;
  imageAlt: string;
  imagePositionClass: string;
  overview: string;
  focusPoints: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'premium-car-wash',
    number: '01',
    title: 'PREMIUM CAR WASH',
    shortTitle: 'Premium Car Wash',
    description:
      'Professional vehicle washing for a refreshed exterior and a clean, polished appearance.',
    vehicleScope: 'Cars & SUVs',
    image: STUDIO_IMAGES.foamWash,
    imageAlt: 'Black luxury SUV inside the K71 dark wash bay with dense snow foam treatment',
    imagePositionClass: 'object-center',
    overview:
      'Designed as a careful alternative to rushed roadside washes. Every exterior wash begins with gentle pre-soaking to loosen surface dust and highway film before contact cleaning and thorough drying.',
    focusPoints: [
      'Dense snow-foam pre-wash to lift loose grit from paintwork',
      'Careful hand wash using clean, paint-safe wash media',
      'Detailed wheel, tyre, and exterior glass cleaning',
      'Streak-free towel drying for a crisp, refreshed finish',
    ],
  },
  {
    id: 'ceramic-coating',
    number: '02',
    title: 'CERAMIC COATING',
    shortTitle: 'Ceramic Coating',
    description:
      'Advanced paint protection designed to enhance gloss and help protect your vehicle’s exterior.',
    vehicleScope: 'Cars & Bikes',
    image: STUDIO_IMAGES.ceramicWork,
    imageAlt: 'Detailing specialist applying liquid ceramic coating onto a glossy black car hood',
    imagePositionClass: 'object-center',
    overview:
      'Applied inside our controlled studio bay under focused inspection lighting. Ceramic coating bonds to prepared clear coat to deliver deep, crisp reflections and help guard painted surfaces against everyday elements.',
    focusPoints: [
      'Thorough exterior wash and surface decontamination before application',
      'Careful hand application and leveling under inspection lighting',
      'Enhanced paint depth, clarity, and glossy visual presence',
      'Helps simplify routine washing and ongoing exterior upkeep',
    ],
  },
  {
    id: 'graphene-coating',
    number: '03',
    title: 'GRAPHENE COATING',
    shortTitle: 'Graphene Coating',
    description:
      'Premium graphene-based surface protection for an enhanced finish and easier maintenance.',
    vehicleScope: 'Cars & Bikes',
    image: STUDIO_IMAGES.heroSuv,
    imageAlt: 'Mirror-gloss black luxury SUV showing crisp studio reflections after graphene-grade care',
    imagePositionClass: 'object-[68%_46%] scale-[1.16] group-hover:scale-[1.22]',
    overview:
      'A next-step protective coating formulated with graphene-based technology for owners seeking rich gloss, slick surface feel, and reduced effort during regular maintenance washes.',
    focusPoints: [
      'Disciplined multi-stage paint preparation prior to bonding',
      'Smooth, rich reflective finish across dark and light paint colours',
      'Engineered for slick surface behaviour and easier routine cleaning',
      'Tailored consultation based on vehicle size and paint condition',
    ],
  },
  {
    id: 'paint-protection-film',
    number: '04',
    title: 'PAINT PROTECTION FILM (PPF)',
    shortTitle: 'Paint Protection Film (PPF)',
    description:
      'A protective film solution designed to help shield vehicle paint from everyday road wear.',
    vehicleScope: 'Cars & Bikes',
    image: STUDIO_IMAGES.ppfBay,
    imageAlt: 'Technician installing transparent paint protection film across a dark SUV front fender',
    imagePositionClass: 'object-[46%_28%]',
    overview:
      'Transparent physical protection fitted cleanly over sculpted body panels to help preserve factory paintwork against daily highway debris, minor scuffs, and frequent road use.',
    focusPoints: [
      'Clean-bay surface preparation prior to film placement',
      'Precision wet-application aligned to panel curves and edges',
      'Optically clear finish preserving the vehicle’s original paint look',
      'Available for targeted high-impact zones or full-body coverage',
    ],
  },
  {
    id: 'dry-cleaning',
    number: '05',
    title: 'DRY CLEANING',
    shortTitle: 'Dry Cleaning',
    description:
      'Detailed vehicle interior cleaning for a fresh and comfortable cabin.',
    vehicleScope: 'Cars & SUVs',
    image: STUDIO_IMAGES.interiorDetail,
    imageAlt: 'Freshly detailed dark leather luxury SUV interior cabin with satin matte finish',
    imagePositionClass: 'object-center',
    overview:
      'Restores a clean, natural, factory-fresh feel inside your cabin without heavy or greasy residue. Every seat, panel, console, and touchpoint receives calm, thorough attention.',
    focusPoints: [
      'Deep vacuuming of seats, carpets, mats, and tight crevices',
      'Careful cleaning of upholstery, door cards, and dashboard trims',
      'Detail work around vents, stitching, and centre console controls',
      'Clean, comfortable satin finish across interior surfaces',
    ],
  },
  {
    id: 'car-bike-detailing',
    number: '06',
    title: 'CAR & BIKE DETAILING',
    shortTitle: 'Car & Bike Detailing',
    description:
      'Professional detailing care for both cars and motorcycles.',
    vehicleScope: 'Cars, SUVs & Motorcycles',
    image: STUDIO_IMAGES.motorcycle,
    imageAlt: 'Gloss black performance motorcycle freshly detailed inside a dark studio bay',
    imagePositionClass: 'object-center',
    overview:
      'Whether you arrive in a daily hatchback, a flagship SUV, a cruiser, or a performance motorcycle, every vehicle receives methodical, detail-oriented studio care matched to its surfaces.',
    focusPoints: [
      'Dedicated detailing workflow for cars, SUVs, and two-wheelers',
      'Careful attention to fuel tanks, fairings, trims, and exposed metalwork',
      'Balanced exterior and surface refinement tailored to your vehicle',
      'Direct one-on-one assessment at our Ropar Bypass studio',
    ],
  },
];

export interface ExperienceFrame {
  id: string;
  index: string;
  category: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  positionClass: string;
}

export const EXPERIENCE_FRAMES: ExperienceFrame[] = [
  {
    id: 'exp-ceramic',
    index: '01',
    category: 'Surface Protection',
    title: 'Ceramic Coating Application',
    caption: 'Controlled hand-leveling under linear studio lighting for crisp, uniform gloss.',
    image: STUDIO_IMAGES.ceramicWork,
    alt: 'Specialist applying ceramic coating to a jet-black vehicle hood',
    positionClass: 'object-center',
  },
  {
    id: 'exp-ppf',
    index: '02',
    category: 'Physical Shielding',
    title: 'Paint Protection Film Installation',
    caption: 'Methodical squeegee alignment wrapping vulnerable panels and body contours.',
    image: STUDIO_IMAGES.ppfBay,
    alt: 'Precision paint protection film installation on a dark SUV fender',
    positionClass: 'object-[42%_26%]',
  },
  {
    id: 'exp-graphene',
    index: '03',
    category: 'Optical Clarity',
    title: 'Graphene & Mirror Reflections',
    caption: 'Sharp overhead light reflections reading cleanly across dark clear coat.',
    image: STUDIO_IMAGES.heroSuv,
    alt: 'Gloss black luxury SUV reflecting linear overhead lights in the detailing studio',
    positionClass: 'object-[64%_50%]',
  },
  {
    id: 'exp-interior',
    index: '04',
    category: 'Cabin Restoration',
    title: 'Premium Vehicle Interiors',
    caption: 'Natural, matte-clean leather grain, stitched surfaces, and dark console trim.',
    image: STUDIO_IMAGES.interiorDetail,
    alt: 'Spotless dark leather interior cabin after dry cleaning and detailing',
    positionClass: 'object-center',
  },
  {
    id: 'exp-wash',
    index: '05',
    category: 'Preparation Bay',
    title: 'Precision Wash Environment',
    caption: 'Dedicated indoor wash bay built around safe snow-foam decontamination.',
    image: STUDIO_IMAGES.foamWash,
    alt: 'Luxury SUV draped in silky snow foam inside a dark slate wash bay',
    positionClass: 'object-center',
  },
  {
    id: 'exp-bike',
    index: '06',
    category: 'Two-Wheelers',
    title: 'Motorcycle Detailing Craft',
    caption: 'Focused care across painted fairings, sculpted tanks, wheels, and finishes.',
    image: STUDIO_IMAGES.motorcycle,
    alt: 'Freshly detailed black motorcycle with deep gloss reflections',
    positionClass: 'object-center',
  },
];

export interface TransformationStudy {
  id: string;
  label: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  positionClass: string;
  beforeFilterClass: string;
  beforeLabel: string;
  afterLabel: string;
  relatedService: string;
}

export const TRANSFORMATION_STUDIES: TransformationStudy[] = [
  {
    id: 'paint-correction',
    label: 'Paint Correction',
    title: 'Paint Correction & Clarity',
    summary:
      'Illustrative comparison showing muted, hazy paintwork versus crisp, high-contrast studio reflection depth.',
    image: STUDIO_IMAGES.heroSuv,
    alt: 'Illustrative paint correction finish preview on a black luxury SUV',
    positionClass: 'object-[62%_48%]',
    beforeFilterClass: 'before-filter-paint',
    beforeLabel: 'Dull / Hazy Stage',
    afterLabel: 'Refined Gloss Preview',
    relatedService: 'CAR & BIKE DETAILING',
  },
  {
    id: 'ceramic-results',
    label: 'Ceramic Coating',
    title: 'Ceramic Coating Gloss',
    summary:
      'Illustrative comparison illustrating flat, uncoated clear coat beside a deep, glass-like ceramic-finished panel.',
    image: STUDIO_IMAGES.ceramicWork,
    alt: 'Illustrative ceramic coating finish preview on a dark hood',
    positionClass: 'object-center',
    beforeFilterClass: 'before-filter-ceramic',
    beforeLabel: 'Uncoated Stage',
    afterLabel: 'Coated Gloss Preview',
    relatedService: 'CERAMIC COATING',
  },
  {
    id: 'ppf-finish',
    label: 'PPF Installation',
    title: 'PPF Clarity & Protection',
    summary:
      'Illustrative comparison showing how optically clear film preserves rich dark paintwork depth on front panels.',
    image: STUDIO_IMAGES.ppfBay,
    alt: 'Illustrative paint protection film finish preview on an SUV',
    positionClass: 'object-[45%_28%]',
    beforeFilterClass: 'before-filter-ppf',
    beforeLabel: 'Exposed Panel Stage',
    afterLabel: 'Protected Finish Preview',
    relatedService: 'PAINT PROTECTION FILM (PPF)',
  },
  {
    id: 'interior-detail',
    label: 'Interior Detailing',
    title: 'Cabin Dry Cleaning',
    summary:
      'Illustrative comparison contrasting dusty, dulled cabin surfaces with clean, natural matte leather and trim.',
    image: STUDIO_IMAGES.interiorDetail,
    alt: 'Illustrative interior detailing preview inside a luxury SUV cabin',
    positionClass: 'object-center',
    beforeFilterClass: 'before-filter-interior',
    beforeLabel: 'Soiled Cabin Stage',
    afterLabel: 'Fresh Satin Preview',
    relatedService: 'DRY CLEANING',
  },
  {
    id: 'car-washing',
    label: 'Car Washing',
    title: 'Premium Wash Refresh',
    summary:
      'Illustrative comparison between road-film dulled exterior paintwork and a freshly washed, clean studio finish.',
    image: STUDIO_IMAGES.foamWash,
    alt: 'Illustrative premium car wash finish preview in dark bay',
    positionClass: 'object-center',
    beforeFilterClass: 'before-filter-wash',
    beforeLabel: 'Road Film Stage',
    afterLabel: 'Post-Wash Preview',
    relatedService: 'PREMIUM CAR WASH',
  },
  {
    id: 'bike-transformation',
    label: 'Car & Bike',
    title: 'Motorcycle Finish Revival',
    summary:
      'Illustrative comparison highlighting surface contrast and bright specular reflections on dark motorcycle bodywork.',
    image: STUDIO_IMAGES.motorcycle,
    alt: 'Illustrative motorcycle detailing preview on a gloss black superbike',
    positionClass: 'object-center',
    beforeFilterClass: 'before-filter-bike',
    beforeLabel: 'Unrefined Stage',
    afterLabel: 'Detailed Finish Preview',
    relatedService: 'CAR & BIKE DETAILING',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'PROFESSIONAL DETAILING',
    description: 'Attention to detail in every service.',
    iconKey: 'focus' as const,
  },
  {
    number: '02',
    title: 'ADVANCED PROTECTION',
    description: 'Premium ceramic, graphene and PPF solutions.',
    iconKey: 'shield' as const,
  },
  {
    number: '03',
    title: 'CARS & BIKES',
    description: 'Automotive care for multiple vehicle types.',
    iconKey: 'vehicle' as const,
  },
  {
    number: '04',
    title: 'DETAIL-DRIVEN APPROACH',
    description: 'A commitment to quality and vehicle appearance.',
    iconKey: 'layers' as const,
  },
];

export const INSTAGRAM_TILES = [
  {
    id: 'ig-1',
    image: BRAND.wallPlaqueSrc,
    alt: 'K71 Detailing Studio Ropar official studio logo emblem',
    label: 'Studio Identity',
    positionClass: 'object-center',
  },
  {
    id: 'ig-2',
    image: STUDIO_IMAGES.heroSuv,
    alt: 'Gloss black luxury SUV inside the detailing bay',
    label: 'Mirror Reflections',
    positionClass: 'object-[64%_50%]',
  },
  {
    id: 'ig-3',
    image: STUDIO_IMAGES.ceramicWork,
    alt: 'Hand-applied ceramic coating session',
    label: 'Ceramic Coating',
    positionClass: 'object-center',
  },
  {
    id: 'ig-4',
    image: STUDIO_IMAGES.ppfBay,
    alt: 'Paint protection film installation process',
    label: 'PPF Installation',
    positionClass: 'object-[45%_25%]',
  },
  {
    id: 'ig-5',
    image: STUDIO_IMAGES.motorcycle,
    alt: 'Detailed black performance motorcycle',
    label: 'Bike Detailing',
    positionClass: 'object-center',
  },
  {
    id: 'ig-6',
    image: STUDIO_IMAGES.interiorDetail,
    alt: 'Refreshed dark leather luxury SUV cabin',
    label: 'Cabin Care',
    positionClass: 'object-center',
  },
];

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  const message = [
    `Hello K71 Detailing Studio,`,
    `I would like to enquire about ${serviceTitle} and request a quotation.`,
    `Please share the available slots and details.`,
  ].join('\n');
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(): string {
  const message =
    'Hello K71 Detailing Studio, I would like to enquire about detailing services and booking availability.';
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export interface BookingFormValues {
  name: string;
  phone: string;
  vehicleModel: string;
  vehicleType: 'Car' | 'Bike';
  service: string;
  preferredDate: string;
  message: string;
}

export function buildBookingWhatsAppMessage(values: BookingFormValues): string {
  const lines = [
    'Hello K71 Detailing Studio,',
    'I would like to request a detailing enquiry / quotation:',
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Vehicle Type: ${values.vehicleType}`,
    `Vehicle Brand & Model: ${values.vehicleModel.trim()}`,
    `Interested Service: ${values.service}`,
    `Preferred Date: ${values.preferredDate || 'Flexible'}`,
  ];

  if (values.message.trim()) {
    lines.push(`Additional Message: ${values.message.trim()}`);
  }

  lines.push('', 'Sent via K71 Detailing Studio Ropar website.');
  return lines.join('\n');
}

export function buildBookingWhatsAppUrl(values: BookingFormValues): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(buildBookingWhatsAppMessage(values))}`;
}
