/**
 * Structured data for GUNGE MA — Home Screen ("Accueil")
 * Shared across components and prepared for progressive screen additions.
 */

export const NAV_ITEMS = [
  { id: 'accueil', label: 'Accueil', icon: 'home' },
  { id: 'contenus', label: 'Contenus', icon: 'documents' },
  { id: 'coachs', label: 'Coachs', icon: 'users' },
  { id: 'suivi', label: 'Suivi', icon: 'chartTrend' },
  { id: 'assistant', label: 'Assistant IA', icon: 'sparkles' }
];

export const HERO_DATA = {
  badge: 'Assistant IA disponible',
  sessionLabel: 'Séance du jour',
  title: 'Exprimez-vous avec confiance',
  subtitle:
    'Développez votre aisance orale, votre leadership et votre impact au quotidien.',
  placeholder: 'Décrivez votre besoin...',
  ctaLabel: "Demander à l'assistant"
};

export const DOMAINS_DATA = [
  {
    id: 'prise-de-parole',
    title: 'Prise de parole',
    description: 'Captivez votre auditoire',
    icon: 'speaking',
    tone: 'violet'
  },
  {
    id: 'confiance-en-soi',
    title: 'Confiance en soi',
    description: 'Affirmez votre posture',
    icon: 'meditation',
    tone: 'peach'
  },
  {
    id: 'communication',
    title: 'Communication',
    description: 'Écoute et clarté',
    icon: 'speechBubbles',
    tone: 'violet'
  },
  {
    id: 'leadership',
    title: 'Leadership',
    description: 'Inspirez vos équipes',
    icon: 'award',
    tone: 'violet'
  }
];

export const SERVICES_DATA = [
  {
    id: 'contenus',
    title: 'Contenus',
    description: 'Fiches, vidéos et exercices pratiques',
    icon: 'documents',
    tone: 'violet',
    highlighted: false
  },
  {
    id: 'coachs',
    title: 'Coachs',
    description: 'Réservez une session personnalisée',
    icon: 'users',
    tone: 'peach',
    highlighted: false
  },
  {
    id: 'accompagnement',
    title: 'Mon accompagnement',
    description: 'Suivez vos objectifs et progrès',
    icon: 'chartTrend',
    tone: 'violet',
    highlighted: false
  },
  {
    id: 'eloquence',
    title: 'Éloquence',
    description: "Atelier d'articulation et de rythme",
    icon: 'microphone',
    tone: 'solid',
    badge: 'Nouveau',
    highlighted: true
  }
];

export const FEATURED_DATA = [
  {
    id: 'pitch-3-min',
    category: 'Prise de parole',
    badgeTone: 'violet',
    title: 'Structurer un pitch percutant en 3 minutes',
    duration: '12 min',
    durationIcon: 'clock',
    ctaLabel: 'Démarrer',
    image: '/assets/images/featured-pitch.jpg',
    imageAlt: 'Intervenante présentant un pitch sur scène devant un auditoire'
  },
  {
    id: 'leadership-strategie',
    category: 'Leadership',
    badgeTone: 'orange',
    title: 'Gérer son stress en situation stratégique',
    duration: '8 min',
    durationIcon: 'headphones',
    ctaLabel: 'Démarrer',
    image: '/assets/images/featured-leadership.jpg',
    imageAlt: 'Espace de travail lumineux dédié à la préparation stratégique'
  }
];
