export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleItalic: string;
  subtitle: string;
  caption: string;
  image: string;
  alt: string;
}

export interface SpaceCategory {
  id: string;
  name: string;
  filterKey: string;
  linkLabel: string;
  image: string;
  alt: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'kitchen' | 'bedroom' | 'living' | 'office' | 'blinds';
  categoryLabel: string;
  location: string;
  subtitle: string;
  description: string;
  materials: string[];
  image: string;
  alt: string;
  featured: boolean;
}

export interface InspiredSlide {
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  projectTag: string;
  image: string;
  alt: string;
}

export const BRAND = {
  shortName: 'STREAM',
  fullName: 'Stream Interior Designs',
  tagline: 'An Interior with a Class... That Lasts',
  bio: 'Designed with elegance. Created with love.',
  locationShort: 'Basak, Mandaue City, Cebu',
  address: 'GDJIF Bldg., Highway, Basak, Mandaue City, Cebu 6014, Philippines',
  serviceArea: 'Mandaue City, Metro Cebu & Cebu Province',
  phones: [
    { label: 'Primary Mobile', value: '+63 994 405 8160', href: 'tel:+639944058160' },
    { label: 'Sales Mobile', value: '0970 153 2455', href: 'tel:+639701532455' },
    { label: 'Cebu Landline', value: '(032) 420-0961', href: 'tel:+63324200961' },
    { label: 'Showroom Direct', value: '(032) 421-9443', href: 'tel:+63324219443' },
  ],
  email: 'streaminteriordesigns@gmail.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596265731219',
  messengerUrl: 'https://m.me/61596265731219',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'danao-living',
    eyebrow: 'BESPOKE INTERIORS · CEBU',
    titleLine1: 'Modern Living',
    titleItalic: 'Redefined',
    subtitle: 'Custom modular furniture, cabinetry, and tailored interiors crafted for timeless Cebu homes.',
    caption: 'Interiors that feel like home.',
    image: '/images/hero-living.jpg',
    alt: 'Danao City Residence custom built-in entertainment cabinetry and modern living room by Stream Interior Designs',
  },
  {
    id: 'espresso-kitchen',
    eyebrow: 'SIGNATURE KITCHEN CABINETRY',
    titleLine1: 'Culinary Craft',
    titleItalic: 'Elevated',
    subtitle: 'Precision wood-grain cabinetry paired with gold-veined quartz waterfalls and architectural lighting.',
    caption: 'An interior with a class that lasts.',
    image: '/images/hero-kitchen.jpg',
    alt: 'Custom espresso wood and white glossy kitchen with gold-veined quartz waterfall island by Stream Interior Designs',
  },
  {
    id: 'warm-wood-dining',
    eyebrow: 'TAILORED SPACES · MANDAUE',
    titleLine1: 'Timeless Spaces',
    titleItalic: 'Built to Last',
    subtitle: 'From warm wood cabinetry to Luxury Woodlook window treatments, every detail is made to endure.',
    caption: 'Designed with elegance. Created with love.',
    image: '/images/inspired-space.jpg',
    alt: 'Warm honey-wood custom kitchen cabinetry and dining space by Stream Interior Designs',
  },
];

export const SPACE_CATEGORIES: SpaceCategory[] = [
  {
    id: 'living',
    name: 'Living Room',
    filterKey: 'living',
    linkLabel: 'View Projects',
    image: '/images/card-tv-console.jpg',
    alt: 'Built-in cream entertainment TV console wall unit in Danao City by Stream Interior Designs',
    summary: 'Full-wall entertainment units, custom shelving, and modular living cabinetry.',
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    filterKey: 'bedroom',
    linkLabel: 'View Projects',
    image: '/images/card-bedroom.jpg',
    alt: 'Modern bedroom with glossy white sliding wardrobe and warm LED cove lighting by Stream Interior Designs',
    summary: 'Sliding closets, backlit wood headboards, integrated vanities, and pull-out beds.',
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    filterKey: 'kitchen',
    linkLabel: 'View Projects',
    image: '/images/hero-kitchen.jpg',
    alt: 'Custom modular kitchen cabinetry with quartz waterfall island by Stream Interior Designs',
    summary: 'Modular kitchen cabinetry, quartz countertops, pantry walls, and soft-close storage.',
  },
  {
    id: 'office',
    name: 'Home Office',
    filterKey: 'office',
    linkLabel: 'View Projects',
    image: '/images/card-office.jpg',
    alt: 'Custom warm wood L-shaped home office desk and floating wall shelves by Stream Interior Designs',
    summary: 'Wrap-around built-in desks, floating geometric shelves, and commercial reception counters.',
  },
];

export const CRAFTSMANSHIP_PILLARS = [
  {
    icon: 'materials',
    line1: 'Premium',
    line2: 'Materials',
    detail: 'Moisture-resistant boards, quartz slabs & architectural laminates',
  },
  {
    icon: 'craft',
    line1: 'Skilled',
    line2: 'Craftsmanship',
    detail: 'Precision Cebu fabrication & seamless on-site installation',
  },
  {
    icon: 'tailored',
    line1: 'Tailored',
    line2: 'To Last',
    detail: 'Custom-measured millwork built for daily living & longevity',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'danao-entertainment-wall',
    title: 'Danao Residence Living',
    category: 'living',
    categoryLabel: 'Living Room',
    location: 'Danao City, Cebu',
    subtitle: 'Built-in Entertainment Wall',
    description:
      'A floor-to-ceiling custom entertainment and display wall unit crafted in luminous cream lacquer with symmetrical niche shelving and concealed lower storage for an expansive family lounge.',
    materials: ['Custom Lacquered Millwork', 'Concealed Soft-Close Cabinets', 'Architectural Niche Shelving'],
    image: '/images/hero-living.jpg',
    alt: 'Danao City living room with custom cream built-in entertainment wall unit',
    featured: true,
  },
  {
    id: 'calacatta-waterfall-kitchen',
    title: 'Calacatta Gold Kitchen',
    category: 'kitchen',
    categoryLabel: 'Kitchen Cabinetry',
    location: 'Metro Cebu',
    subtitle: 'Espresso Millwork & Quartz Island',
    description:
      'A statement galley and island kitchen balancing deep espresso vertical wood-grain lower cabinetry, handleless glossy white uppers, integrated appliances, and a dramatic gold-veined quartz waterfall island.',
    materials: ['Espresso Wood-Grain Laminate', 'Gold-Veined Quartz Waterfall', 'Handleless Gloss Uppers'],
    image: '/images/hero-kitchen.jpg',
    alt: 'Custom dark espresso and white modular kitchen with gold-veined marble island',
    featured: true,
  },
  {
    id: 'abadia-wardrobe-vanity',
    title: 'Abadia Master Wardrobe',
    category: 'bedroom',
    categoryLabel: 'Bedroom & Closets',
    location: 'Abadia Residence, Cebu',
    subtitle: 'Wood Wardrobe & Vanity Suite',
    description:
      'Floor-to-ceiling natural taupe walnut cabinetry integrated seamlessly with a corner bridge unit, recessed backlit mirror, and dedicated dressing vanity designed for timeless elegance.',
    materials: ['Vertical Taupe Walnut Finish', 'Brushed Metallic Hardware', 'Integrated Vanity Desk'],
    image: '/images/card-wardrobe.jpg',
    alt: 'Floor-to-ceiling natural wood bedroom wardrobe and integrated vanity desk',
    featured: true,
  },
  {
    id: 'luxury-woodlook-blinds',
    title: 'Luxury Woodlook Blinds',
    category: 'blinds',
    categoryLabel: 'Window Treatments',
    location: 'Mandaue City, Cebu',
    subtitle: 'Dual-Layer Daylight Control',
    description:
      'Signature Woodlook Normal and alternating sheer combi window blinds engineered to soften tropical sunlight while adding rich architectural warmth to modern residential and commercial glass.',
    materials: ['Woodlook Textured Fabric', 'Dual-Layer Light Filtering', 'Precision Roller Track'],
    image: '/images/card-blinds.jpg',
    alt: 'Luxury Woodlook dual-layer zebra roller window blinds in a bright modern room',
    featured: true,
  },
  {
    id: 'cove-lit-master-bedroom',
    title: 'Cove-Lit Serenity Suite',
    category: 'bedroom',
    categoryLabel: 'Bedroom & Closets',
    location: 'Metro Cebu',
    subtitle: 'Sliding Wardrobe & Warm Cove Wall',
    description:
      'A calm modern bedroom anchored by a full-height glossy white sliding closet with slim dark trim, warm horizontal wood headboard paneling, integrated LED cove strips, and twin bedside sconces.',
    materials: ['Glossy White Sliding Doors', 'Warm Wood Accent Wall', 'Indirect LED Cove Lighting'],
    image: '/images/card-bedroom.jpg',
    alt: 'Modern bedroom with sliding white wardrobe and warm backlit wood headboard',
    featured: false,
  },
  {
    id: 'executive-home-study',
    title: 'Executive Study Millwork',
    category: 'office',
    categoryLabel: 'Home Office',
    location: 'Mandaue City, Cebu',
    subtitle: 'Wrap-Around Desk & Floating Shelves',
    description:
      'Tailored L-shaped built-in workstation crafted in warm honey walnut with under-desk storage cubbies, a matching credenza cabinet, and sculptural geometric upper wall shelving.',
    materials: ['Honey Walnut Wood Laminate', 'L-Shaped Custom Desk', 'Asymmetrical Floating Shelves'],
    image: '/images/card-office.jpg',
    alt: 'Custom warm wood L-shaped home office desk with geometric floating wall shelves',
    featured: false,
  },
  {
    id: 'azure-island-kitchen',
    title: 'Azure & Marble Kitchen',
    category: 'kitchen',
    categoryLabel: 'Kitchen Cabinetry',
    location: 'Cebu Province',
    subtitle: 'Two-Tone Modular Peninsula',
    description:
      'Bold deep royal blue lower cabinetry and peninsula island contrasted with crisp white glass-front upper cabinets, marble-veined wall tiles, and floating natural wood accent shelves.',
    materials: ['Deep Navy Lacquer Base', 'Frosted Glass Uppers', 'Floating Wood Shelves'],
    image: '/images/card-blue-kitchen.jpg',
    alt: 'Two-tone royal blue and white modular kitchen with peninsula island',
    featured: false,
  },
  {
    id: 'honey-wood-kitchen-bar',
    title: 'Warm Timber Kitchen Bar',
    category: 'kitchen',
    categoryLabel: 'Kitchen Cabinetry',
    location: 'Metro Cebu',
    subtitle: 'Overhead Glass & Granite Bar',
    description:
      'Custom honey-wood kitchen featuring frosted-glass overhead pass-through cabinetry, tall pantry storage, and dark granite countertops crafted for everyday entertaining.',
    materials: ['Warm Honey-Wood Finish', 'Frosted Glass Framing', 'Dark Granite Countertop'],
    image: '/images/inspired-space.jpg',
    alt: 'Warm honey-wood custom kitchen cabinetry and dining bar',
    featured: false,
  },
];

export const INSPIRED_SLIDES: InspiredSlide[] = [
  {
    id: 'inspired-dining',
    eyebrow: 'INSPIRED SPACES',
    titleLine1: 'A More Beautiful',
    titleLine2: 'Way to Live',
    description:
      'Discover real Cebu residences styled by Stream Interior Designs. From custom kitchens to serene bedrooms, every space is tailored for lasting comfort and quiet elegance.',
    projectTag: 'Warm Timber Kitchen & Dining · Metro Cebu',
    image: '/images/inspired-space.jpg',
    alt: 'Warm timber custom kitchen and dining interior styled by Stream Interior Designs',
  },
  {
    id: 'inspired-living',
    eyebrow: 'INSPIRED SPACES',
    titleLine1: 'Designed for',
    titleLine2: 'Lasting Moments',
    description:
      'Expansive built-in entertainment walls, tailored drapery, and cohesive palettes transform family lounges into timeless gathering spaces.',
    projectTag: 'Danao City Residence · Custom Living Room',
    image: '/images/hero-living.jpg',
    alt: 'Danao City custom living room entertainment wall by Stream Interior Designs',
  },
  {
    id: 'inspired-kitchen',
    eyebrow: 'INSPIRED SPACES',
    titleLine1: 'Where Function',
    titleLine2: 'Meets Class',
    description:
      'Every drawer glide, quartz miter, and cabinet proportion is engineered in our Mandaue workshop to elevate how you cook, host, and unwind.',
    projectTag: 'Calacatta Gold Kitchen · Custom Millwork',
    image: '/images/hero-kitchen.jpg',
    alt: 'Calacatta Gold custom quartz island kitchen by Stream Interior Designs',
  },
];

export const SERVICES_LIST = [
  {
    group: 'Modular Cabinetry & Built-Ins',
    items: [
      'Kitchen Cabinets with Quartz Countertops',
      'Closets, Sliding Closets & Walk-In Wardrobes',
      'Entertainment TV Cabinets & Wall Units',
      'Vanity Cabinets, Mirrors & LED Bathrooms',
      'Pantry Cabinets, Floating Shelves & Shoe Racks',
      'Pull-Out Beds, Headboards & Dressers',
    ],
  },
  {
    group: 'Window Treatments & Soft Styling',
    items: [
      'Luxury Woodlook & Combi Window Blinds',
      'Custom Curtains & Sheer Drapery',
      'Wall Pads (Wall Padded) & Wallpaper',
      'Bespoke Upholstery & Re-Upholstery',
      'Tailored Bed Sheet Covers',
      'Commercial Reception Counters & Office Millwork',
    ],
  },
];
