/**
 * Toutes les informations personnelles du site.
 * Les valeurs marquées « À COMPLÉTER » sont provisoires.
 */
export const site = {
  /** Tant que c'est vrai, un bandeau « contenu provisoire » s'affiche en haut du site. */
  draft: false,

  name: 'Nathan Brancos',
  shortName: 'Nathan',
  role: 'Développeur web full-stack',
  headline: 'Je conçois et développe des applications web, de la base de données à l’interface.',
  intro:
    'Je travaille surtout avec Vue.js, React et Python, et je m’occupe de tout le cycle : analyse du besoin, conception, mise en production.',
  location: 'Reims',
  /** Poste actuel, affiché en haut de la page d'accueil. */
  current: { role: 'Développeur full-stack', company: 'OCI Informatique', place: 'Reims' },

  email: 'branconathan@gmail.com',
  links: {
    github: 'https://github.com/Nathan08240',
    linkedin: 'https://www.linkedin.com/in/nbrcs/',
  },
  /** Fichier à déposer dans public/, par exemple /cv-nathan.pdf. Laisser vide pour masquer le bouton. */
  cv: '',

  description: 'Nathan Brancos, développeur full-stack à Reims : projets, parcours, compétences et contact.',
  lang: 'fr',
} as const;

export const about = {
  paragraphs: [
    // Brouillon tiré du CV : à relire
    'J’ai 26 ans et je suis développeur full-stack chez OCI Informatique, à Reims. Avant ça, j’ai passé un an et demi chez HK-TECH, d’abord en alternance puis en CDI, à moderniser des stacks et à mettre des applications en production.',
    'En freelance, j’ai conseillé des clients sur l’architecture de leurs outils, donné des cours en école supérieure et encadré des stagiaires. J’aime autant construire que transmettre : traduire un besoin en solution technique, puis l’expliquer simplement.',
  ],
  facts: [
    { label: 'Basé à', value: 'Reims' },
    { label: 'Langues', value: 'Français natif, anglais professionnel' },
    { label: 'En ce moment', value: 'Développeur chez OCI Informatique' },
  ],
};

export type SkillGroup = { title: string; items: string[]; focus?: string[] };

/** « focus » : les compétences mises en avant (affichées en premier et en couleur). */
export const skills: SkillGroup[] = [
  { title: 'Front-end', items: ['Vue.js', 'React', 'JavaScript', 'Tailwind CSS', 'UX/UI'], focus: ['Vue.js', 'React'] },
  { title: 'Back-end', items: ['Python', 'Node.js', 'API REST', 'C++ / ESP32'], focus: ['Python'] },
  { title: 'Données et infra', items: ['SQL', 'NoSQL', 'Docker', 'Git', 'CI/CD', 'Unix'], focus: ['Docker'] },
  { title: 'Conseil et transmission', items: ['Analyse des besoins', 'Architecture', 'Encadrement', 'Pédagogie', 'Méthodes agiles'], focus: ['Analyse des besoins'] },
];

export const nav = [
  { href: '/#projets', label: 'Projets' },
  { href: '/#parcours', label: 'Parcours' },
  { href: '/#competences', label: 'Compétences' },
  { href: '/#a-propos', label: 'À propos' },
  { href: '/#contact', label: 'Contact' },
];
