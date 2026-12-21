export interface CleaningService {
  slug: string;
  title: string;
  description: string;
  features: string[];
  icon: 'home' | 'sparkles' | 'calendar' | 'sponge' | 'box' | 'star';
  iconColor: string;
  /** Short phrase used in detail-page metadata descriptions. */
  metaDescription: string;
}

export const SERVICES: readonly CleaningService[] = [
  {
    slug: 'weekly-cleaning',
    title: 'Weekly Cleaning',
    description:
      'Regular weekly cleaning services to keep your home consistently fresh and spotless. Perfect for busy families and professionals.',
    features: [
      'Thorough dusting and vacuuming',
      'Kitchen and bathroom sanitization',
      'Floor cleaning and mopping',
      'Trash removal',
    ],
    icon: 'home',
    iconColor: 'bg-brand-lavender/20 text-brand-mauve',
    metaDescription:
      'Weekly house cleaning in Knoxville, TN — dusting, vacuuming, kitchen and bathroom sanitization, and floor care.',
  },
  {
    slug: 'semi-weekly-cleaning',
    title: 'Semi-Weekly Cleaning',
    description:
      'Bi-weekly cleaning services that maintain a clean and healthy living environment without the weekly commitment.',
    features: [
      'Comprehensive cleaning routine',
      'Flexible scheduling',
      'Cost-effective solution',
      'Consistent quality',
    ],
    icon: 'sparkles',
    iconColor: 'bg-brand-pink-light/30 text-brand-pink',
    metaDescription:
      'Semi-weekly (bi-weekly) cleaning in Knoxville, TN — a flexible, cost-effective routine for a clean, healthy home.',
  },
  {
    slug: 'monthly-cleaning',
    title: 'Monthly Cleaning',
    description:
      'Monthly deep maintenance to keep your space in great condition. Ideal for smaller homes or supplementing your own cleaning.',
    features: [
      'Full home cleaning',
      'Detailed attention',
      'Budget-friendly option',
      'Professional results',
    ],
    icon: 'calendar',
    iconColor: 'bg-brand-lavender/20 text-brand-mauve',
    metaDescription:
      'Monthly house cleaning in Knoxville, TN — full-home maintenance that keeps your space in great condition.',
  },
  {
    slug: 'deep-cleaning',
    title: 'Deep Cleaning',
    description:
      'Intensive, top-to-bottom cleaning for those times when your home needs extra attention. Perfect for seasonal cleaning or special occasions.',
    features: [
      'Baseboards and trim cleaning',
      'Inside appliances and cabinets',
      'Window and blind cleaning',
      'Detailed grout and tile work',
    ],
    icon: 'sponge',
    iconColor: 'bg-brand-pink-light/30 text-brand-pink',
    metaDescription:
      'Deep cleaning in Knoxville, TN — baseboards, appliances, windows, and grout for a seasonal refresh or special occasion.',
  },
  {
    slug: 'moving-services',
    title: 'Moving Services',
    description:
      'Make your move stress-free with our specialized cleaning services. We handle move-in and move-out cleaning to ensure a fresh start.',
    features: [
      'Move-in cleaning preparation',
      'Move-out cleaning for deposits',
      'Empty home deep cleaning',
      'Flexible scheduling around your move',
    ],
    icon: 'box',
    iconColor: 'bg-brand-lavender/20 text-brand-mauve',
    metaDescription:
      'Move-in and move-out cleaning in Knoxville, TN — a stress-free, fresh start for your next home.',
  },
  {
    slug: 'custom-cleaning',
    title: 'Custom Cleaning',
    description:
      'We offer much more! Have specific cleaning needs? We create custom cleaning plans tailored to your unique requirements and schedule.',
    features: [
      'Personalized cleaning plans',
      'Special event preparation',
      'One-time or recurring services',
      'Flexible service options',
    ],
    icon: 'star',
    iconColor: 'bg-yellow-50 text-yellow-500',
    metaDescription:
      'Custom cleaning plans in Knoxville, TN — personalized, one-time or recurring cleaning built around your schedule.',
  },
];

export function getService(slug: string): CleaningService | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
