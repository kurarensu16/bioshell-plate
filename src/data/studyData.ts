export const FACEBOOK_URL = '#facebook-placeholder';

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'material', label: 'Our Material' },
  { id: 'process', label: 'How It’s Made' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'study', label: 'The Study' },
] as const;

export const STUDY_METRICS = [
  {
    value: '2.7M',
    unit: 'tons / yr',
    label: 'Plastic waste generated annually in the Philippines, with roughly 20% reaching the ocean.',
    source: 'World Bank Group, 2023',
  },
  {
    value: '83%',
    unit: 'of Filipinos',
    label: 'Prefer environmentally responsible products and sustainable everyday alternatives.',
    source: 'Pulse Asia / Argosino, 2023',
  },
  {
    value: 'Multi-Use',
    unit: '& biodegradable',
    label: 'Crafted to be reused across everyday meals before breaking down naturally after disposal.',
    source: 'BioShell Plate Design',
  },
] as const;

export interface MaterialItem {
  id: string;
  number: string;
  name: string;
  role: string;
  summary: string;
  detail: string;
}

export const MATERIALS: MaterialItem[] = [
  {
    id: 'eggshells',
    number: '01',
    name: 'Upcycled Eggshells',
    role: 'Natural Structural Base',
    summary: 'Gives each plate its sturdy body and warm, organic speckled finish.',
    detail:
      'Collected from local kitchens, bakeries, and food establishments, discarded eggshells provide natural mineral strength while turning everyday organic waste into something useful.',
  },
  {
    id: 'agar',
    number: '02',
    name: 'Agar Powder',
    role: 'Seaweed-Derived Binder',
    summary: 'Holds the powdered shells together into a smooth, solid plate.',
    detail:
      'Sourced naturally from seaweed, agar acts as a gentle, food-safe binder that gives every plate its clean silhouette while staying completely biodegradable.',
  },
  {
    id: 'glycerin',
    number: '03',
    name: 'Plant Glycerin',
    role: 'Natural Flexibility',
    summary: 'Keeps the hardened plate balanced so it resists cracking.',
    detail:
      'A clear, plant-derived ingredient that softens the rigidity of eggshells, improving everyday durability and smooth handling.',
  },
  {
    id: 'clove',
    number: '04',
    name: 'Clove Oil',
    role: 'Botanical Freshness',
    summary: 'Eliminates eggshell odor and supports natural hygiene.',
    detail:
      'A light touch of natural clove oil keeps every finished plate fresh, clean, and pleasant for food use without synthetic fragrances.',
  },
  {
    id: 'water',
    number: '05',
    name: 'Purified Water',
    role: 'Natural Blending Base',
    summary: 'Brings every ingredient together before curing cleanly under the sun.',
    detail:
      'Allows the natural mixture to blend evenly so each plate forms with a consistent, smooth surface.',
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  label: string;
  summary: string;
  highlight: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Collection & Cleaning',
    label: 'Sourcing',
    summary:
      'Discarded eggshells are gathered from local households, bakeries, and food establishments, then thoroughly washed and boiled to remove impurities and odors.',
    highlight: 'Upcycled from local food waste',
  },
  {
    step: '02',
    title: 'Drying & Fine Grinding',
    label: 'Refining',
    summary:
      'Cleaned shells are fully dried and ground into a soft, fine powder so the finished plate feels smooth and even to the touch.',
    highlight: 'Smooth, natural mineral base',
  },
  {
    step: '03',
    title: 'Heat Sanitization',
    label: 'Food Safety',
    summary:
      'The eggshell powder undergoes careful heat sanitization and is handled in clean, covered containers to ensure hygiene for everyday food contact.',
    highlight: 'Clean & food-safe preparation',
  },
  {
    step: '04',
    title: 'Natural Blending',
    label: 'Binding',
    summary:
      'Sanitized eggshell powder is gently warmed and blended with plant-based binders and a touch of clove oil until it forms a smooth, natural paste.',
    highlight: 'Zero plastics or synthetic resins',
  },
  {
    step: '05',
    title: 'Shaping & Sun-Drying',
    label: 'Forming',
    summary:
      'The mixture is pressed evenly into round plate molds and cured under natural sunlight until firm, lightweight, and ready for use.',
    highlight: 'Naturally solar-cured',
  },
  {
    step: '06',
    title: 'Quality Check & Eco-Packing',
    label: 'Finishing',
    summary:
      'Every finished plate is checked for smoothness and strength before being packed into recyclable kraft paperboard boxes.',
    highlight: 'Hand-checked · Plastic-free pack',
  },
];

export const EVERYDAY_HIGHLIGHTS = [
  {
    label: 'Made For',
    value: 'Daily light-to-moderate meals at home, cafés, food stalls, catering, and small gatherings.',
  },
  {
    label: 'Serving Style',
    value: 'Ideal for dry and semi-moist dishes, with a gentle raised edge for easy serving.',
  },
  {
    label: 'Surface Feel',
    value: 'Warm off-white matte finish with subtle organic eggshell speckles.',
  },
  {
    label: 'Multi-Use Design',
    value: 'Built to be washed and reused across multiple meals instead of thrown away after one use.',
  },
] as const;

export const COMPARISON_ROWS = [
  {
    option: 'BioShell Plate',
    material: 'Upcycled Eggshells & Plant Binders',
    reusability: 'Reusable for Multiple Meals',
    endOfLife: 'Naturally Biodegradable',
    wasteImpact: 'Gives discarded kitchen waste a second life',
    isFeatured: true,
  },
  {
    option: 'Generic Plastic Plates',
    material: 'Conventional Plastic',
    reusability: 'Long-Term Reusable',
    endOfLife: 'Non-biodegradable',
    wasteImpact: 'Contributes to lasting plastic pollution',
    isFeatured: false,
  },
  {
    option: 'Bagasse & Paper Plates',
    material: 'Sugarcane Pulp or Paper',
    reusability: 'Single-Use Only',
    endOfLife: 'Disposable / Compostable',
    wasteImpact: 'Discarded immediately after a single meal',
    isFeatured: false,
  },
  {
    option: 'Permanent Bamboo Ware',
    material: 'Harvested Bamboo or Wood',
    reusability: 'Permanent Kitchenware',
    endOfLife: 'Slow Natural Breakdown',
    wasteImpact: 'Less practical for casual or event serving',
    isFeatured: false,
  },
] as const;

export const STUDY_INFO = {
  title: 'BIOSHELL PLATE: A Feasibility Study on Waste-to-Product Innovation Using Eggshells',
  institution: 'Rizal Technological University',
  college: 'College of Business, Entrepreneurship and Accountancy',
  campus: 'Boni Avenue, Mandaluyong City',
  degree: 'Bachelor of Science in Business Administration · Major in Financial Management',
  date: 'May 2026',
  studyLocation: 'Mandaluyong City, Metro Manila',
  adviser: 'IT. OFCR Kyle Nicole F. Alcantara',
  proponents: [
    'Alliyah Ashley S. Alejo',
    'Danica Ella L. Cleamer',
    'Mary Joy Francisco',
    'Kristel R. Gawat',
    'Jullyana Pauleen Guban',
    'Jealian Alexa Z. Llenado',
  ],
} as const;
