export const CLUB_INFO = {
  name: 'IRONFORGE FITNESS CLUB',
  shortName: 'IRONFORGE',
  tagline: 'BUILD YOUR STRENGTH. DEFINE YOUR LIMITS.',
  address: '420 Foundry Avenue, West District, Austin, TX 78701',
  phone: '+1 (512) 555-0194',
  phoneHref: 'tel:+15125550194',
  whatsappDigits: '15125550194',
  whatsappDisplay: '+1 (512) 555-0194',
  email: 'hello@ironforgeclub.example',
  emailHref: 'mailto:hello@ironforgeclub.example',
  instagramUrl: 'https://instagram.com/ironforgefitnessclub',
  instagramHandle: '@ironforgefitnessclub',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=420%20Congress%20Ave%20Austin%20TX%2078701&t=&z=14&ie=UTF8&iwloc=&output=embed',
  mapsDirectUrl: 'https://maps.google.com/?q=420+Congress+Ave+Austin+TX+78701',
  hours: [
    { days: 'Monday – Friday', time: '05:00 – 22:30' },
    { days: 'Saturday – Sunday', time: '06:30 – 20:00' },
    { days: 'Public Holidays', time: '08:00 – 18:00' },
  ],
};

export const IMAGES = {
  heroBarbell: '/src/assets/images/hero_athlete_barbell_1797962434775.jpg',
  gymInterior: '/src/assets/images/gym_interior_wide_1797962434666.jpg',
  dumbbellStrength: '/src/assets/images/dumbbell_strength_1797962436028.jpg',
  cardioZone: '/src/assets/images/cardio_hiit_zone_1797962435832.jpg',
  personalCoaching: '/src/assets/images/personal_coaching_session_1797962435362.jpg',
  functionalGroup: '/src/assets/images/functional_group_training_1797962436590.jpg',
};

export interface ProgramItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  focus: string;
  sessionLength: string;
  image: string;
  imagePosition: string;
  imageFilter?: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'strength-training',
    title: 'Strength Training',
    category: 'Barbell & Compound',
    summary:
      'Structured progressive overload built around squats, deadlifts, presses, and pulls on calibrated Olympic platforms.',
    focus: 'Maximal force & technique',
    sessionLength: '60 min',
    image: IMAGES.heroBarbell,
    imagePosition: 'object-center',
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss',
    category: 'Metabolic Conditioning',
    summary:
      'High-output conditioning blocks combining resistance circuits and interval sprints to drive sustainable fat loss.',
    focus: 'Caloric output & lean tone',
    sessionLength: '45 min',
    image: IMAGES.cardioZone,
    imagePosition: 'object-center',
  },
  {
    id: 'muscle-building',
    title: 'Muscle Building',
    category: 'Hypertrophy',
    summary:
      'Targeted hypertrophy training pairing heavy dumbbells, cable stations, and volume progression for balanced growth.',
    focus: 'Hypertrophy & symmetry',
    sessionLength: '60 min',
    image: IMAGES.dumbbellStrength,
    imagePosition: 'object-center',
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    category: 'One-on-One Coaching',
    summary:
      'Dedicated floor coaching with movement screening, tailored programming, and real-time form adjustments.',
    focus: 'Individualized results',
    sessionLength: '50 min',
    image: IMAGES.personalCoaching,
    imagePosition: 'object-top',
  },
  {
    id: 'cardio-endurance',
    title: 'Cardio & Endurance',
    category: 'Engine Building',
    summary:
      'Curved treadmills, ergometers, and zone-paced intervals designed to build aerobic capacity and work rate.',
    focus: 'Stamina & recovery',
    sessionLength: '45 min',
    image: IMAGES.cardioZone,
    imagePosition: 'object-right',
    imageFilter: 'contrast-110 saturate-75',
  },
  {
    id: 'functional-fitness',
    title: 'Functional Fitness',
    category: 'Athletic Movement',
    summary:
      'Kettlebell flows, sled pushes, and core stability work built to move better both in the gym and everyday life.',
    focus: 'Mobility & control',
    sessionLength: '50 min',
    image: IMAGES.functionalGroup,
    imagePosition: 'object-left',
  },
  {
    id: 'group-training',
    title: 'Group Training',
    category: 'Small Team Energy',
    summary:
      'Coached small-group sessions that combine structured workouts with team accountability and pace.',
    focus: 'Consistency & drive',
    sessionLength: '55 min',
    image: IMAGES.functionalGroup,
    imagePosition: 'object-center',
    imageFilter: 'brightness-95 contrast-110',
  },
  {
    id: 'cross-training',
    title: 'Cross Training',
    category: 'Hybrid Performance',
    summary:
      'Versatile mixed-modal training blending barbell power, gymnastics basics, and high-tempo turf conditioning.',
    focus: 'All-round athleticism',
    sessionLength: '60 min',
    image: IMAGES.gymInterior,
    imagePosition: 'object-left',
  },
];

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialization: string;
  bio: string;
  image: string;
  imagePosition: string;
  availability: string;
}

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'marcus-cole',
    name: 'Marcus Cole',
    role: 'Placeholder Profile',
    specialization: 'Strength & Barbell Mechanics',
    bio: 'Demo coach profile focused on compound lift technique, power foundations, and progressive strength blocks for lifters of all levels.',
    image: IMAGES.personalCoaching,
    imagePosition: 'object-[36%_18%]',
    availability: 'Mon – Fri · Mornings',
  },
  {
    id: 'elena-voss',
    name: 'Elena Voss',
    role: 'Placeholder Profile',
    specialization: 'Hypertrophy & Dumbbell Conditioning',
    bio: 'Demo coach profile guiding structured muscle-building programs, unilateral balance, and sustainable nutrition habits.',
    image: IMAGES.dumbbellStrength,
    imagePosition: 'object-[68%_22%]',
    availability: 'Tue – Sat · Afternoons',
  },
  {
    id: 'devon-kane',
    name: 'Devon Kane',
    role: 'Placeholder Profile',
    specialization: 'Athletic Conditioning & HIIT',
    bio: 'Demo coach profile leading metabolic sprint intervals, endurance pacing, and body-recomposition conditioning sessions.',
    image: IMAGES.cardioZone,
    imagePosition: 'object-[46%_20%]',
    availability: 'Mon – Thu · Evenings',
  },
  {
    id: 'talia-brooks',
    name: 'Talia Brooks',
    role: 'Placeholder Profile',
    specialization: 'Functional & Group Performance',
    bio: 'Demo coach profile specializing in kettlebell mechanics, battle rope intervals, and high-energy small-group training.',
    image: IMAGES.functionalGroup,
    imagePosition: 'object-[22%_25%]',
    availability: 'Wed – Sun · Flexible',
  },
];

export interface MembershipPlan {
  id: string;
  name: string;
  priceMonthly: string;
  billingNote: string;
  tagline: string;
  highlighted: boolean;
  features: string[];
  ctaLabel: string;
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'basic',
    name: 'Basic Membership',
    priceMonthly: '$39',
    billingNote: 'Sample price · per month',
    tagline: 'Solid daily access to the full training floor and standard equipment.',
    highlighted: false,
    features: ['Gym Access', 'Standard Equipment', 'General Workout Guidance'],
    ctaLabel: 'GET STARTED',
  },
  {
    id: 'pro',
    name: 'Pro Membership',
    priceMonthly: '$69',
    billingNote: 'Sample price · per month',
    tagline: 'Our most balanced option with structured programming and baseline tracking.',
    highlighted: true,
    features: ['Full Gym Access', 'Personalized Workout Plan', 'Fitness Assessment'],
    ctaLabel: 'GET STARTED',
  },
  {
    id: 'elite',
    name: 'Elite Membership',
    priceMonthly: '$129',
    billingNote: 'Sample price · per month',
    tagline: 'Dedicated coaching attention for accelerated strength and conditioning goals.',
    highlighted: false,
    features: ['Full Gym Access', 'Personal Training', 'Personalized Fitness Guidance'],
    ctaLabel: 'GET STARTED',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Facility' | 'Strength' | 'Conditioning' | 'Coaching';
  caption: string;
  image: string;
  imagePosition: string;
  imageFilter?: string;
  span?: 'wide' | 'normal';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Training Floor',
    category: 'Facility',
    caption: 'Matte-black steel power racks, oak lifting platforms, and evening skyline windows.',
    image: IMAGES.gymInterior,
    imagePosition: 'object-center',
    span: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Heavy Barbell Prep',
    category: 'Strength',
    caption: 'Deadlift platform session under focused overhead lighting.',
    image: IMAGES.heroBarbell,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-3',
    title: 'Dumbbell Row Focus',
    category: 'Strength',
    caption: 'Unilateral pulling work inside the free-weight zone.',
    image: IMAGES.dumbbellStrength,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-4',
    title: 'Curved Treadmill Sprints',
    category: 'Conditioning',
    caption: 'Non-motorized sprint mechanics in the conditioning studio.',
    image: IMAGES.cardioZone,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-5',
    title: 'Squat Form Coaching',
    category: 'Coaching',
    caption: 'One-on-one depth and bracing feedback during barbell work.',
    image: IMAGES.personalCoaching,
    imagePosition: 'object-center',
  },
  {
    id: 'gal-6',
    title: 'Turf Group Session',
    category: 'Conditioning',
    caption: 'Small-group kettlebell swings and battle rope intervals on indoor turf.',
    image: IMAGES.functionalGroup,
    imagePosition: 'object-center',
    span: 'wide',
  },
  {
    id: 'gal-7',
    title: 'Rack Lineup & Equipment',
    category: 'Facility',
    caption: 'Calibrated plates, heavy dumbbells, and dedicated rack spacing.',
    image: IMAGES.gymInterior,
    imagePosition: 'object-right',
    imageFilter: 'contrast-110 brightness-95',
  },
  {
    id: 'gal-8',
    title: 'Iron & Chalk Detail',
    category: 'Strength',
    caption: 'Focused grip setup before pulling heavy working sets.',
    image: IMAGES.heroBarbell,
    imagePosition: 'object-[50%_72%]',
    imageFilter: 'grayscale contrast-125',
  },
  {
    id: 'gal-9',
    title: 'Rowing & Conditioning Bay',
    category: 'Conditioning',
    caption: 'Dedicated endurance bay outfitted with dark rowers and sprint lanes.',
    image: IMAGES.cardioZone,
    imagePosition: 'object-left',
    imageFilter: 'brightness-105 contrast-115',
  },
  {
    id: 'gal-10',
    title: 'Guided Strength Block',
    category: 'Coaching',
    caption: 'Dedicated coaching support tailored to safe, steady progression.',
    image: IMAGES.personalCoaching,
    imagePosition: 'object-[30%_30%]',
    imageFilter: 'grayscale contrast-115',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'equipment',
    title: 'Modern Equipment',
    description:
      'Commercial power racks, calibrated plates, heavy hex dumbbells, indoor turf, and sprint treadmills kept ready for peak hours.',
  },
  {
    id: 'guidance',
    title: 'Professional Guidance',
    description:
      'Clear onboarding orientation, practical exercise cues, and structured workout templates so every session has direction.',
  },
  {
    id: 'memberships',
    title: 'Flexible Memberships',
    description:
      'Three straightforward tiers designed around how often you train and the level of coaching support you want.',
  },
  {
    id: 'environment',
    title: 'Motivating Environment',
    description:
      'Thoughtful lighting, uncluttered spacing, and purposeful acoustics that help you lock in from warm-up to last rep.',
  },
  {
    id: 'programs',
    title: 'Multiple Training Programs',
    description:
      'Eight focused disciplines spanning barbell strength, fat loss, muscle building, cardio endurance, and functional conditioning.',
  },
  {
    id: 'community',
    title: 'Fitness-Focused Community',
    description:
      'Train alongside people who show up consistently, respect the floor, and push each other to stay accountable.',
  },
];

export const FITNESS_GOALS = [
  'Build Strength',
  'Weight Loss',
  'Muscle Building',
  'General Fitness & Conditioning',
  'Personal Coaching',
  'Athletic Performance',
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Membership', href: '#membership' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];
