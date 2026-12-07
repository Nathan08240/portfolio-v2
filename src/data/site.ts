/**
 * Toutes les informations personnelles du site.
 * Les valeurs marquées « À COMPLÉTER » sont provisoires.
 */
export const site = {
  /** Tant que c'est vrai, un bandeau « contenu provisoire » s'affiche en haut du site. */
  draft: true,

  name: 'Nathan Brancos',
  shortName: 'Nathan',
  role: 'Développeur web full-stack',
  headline: 'Je conçois et développe des applications web, de la base de données à l’interface.',
  intro:
    'J’aime les produits simples à utiliser et le code simple à maintenir. Je travaille surtout en TypeScript, avec Vue, React et Node.js.', // À COMPLÉTER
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
    // À COMPLÉTER : ta bio en 3 à 5 lignes
    'J’ai 26 ans et je suis développeur full-stack chez OCI, à Reims. Ce qui m’a fait commencer, c’est l’envie de comprendre comment un site fonctionne de bout en bout, du serveur jusqu’au pixel.',
    'Aujourd’hui, je construis des applications accessibles et rapides, et j’aime autant concevoir une API propre que soigner une interface. J’apprends en continu, surtout en lisant le code des autres.',
  ],
  facts: [
    { label: 'Basé à', value: 'Reims' },
    { label: 'Langues', value: 'Français, anglais' }, // À COMPLÉTER
    { label: 'En ce moment', value: 'Je refais ce portfolio avec Astro' },
  ],
};

export type SkillGroup = { title: string; items: string[]; focus?: string[] };

/** « focus » : les compétences mises en avant (affichées en premier et en couleur). */
export const skills: SkillGroup[] = [
  { title: 'Front-end', items: ['TypeScript', 'Vue.js / Nuxt', 'React / Next.js', 'Tailwind CSS', 'Accessibilité'], focus: ['TypeScript', 'Vue.js / Nuxt'] },
  { title: 'Back-end', items: ['Node.js', 'Express', 'Python', 'FastAPI', 'API REST'], focus: ['Node.js'] },
  { title: 'Données', items: ['SQL', 'SQLite', 'PostgreSQL', 'Sequelize'] },
  { title: 'Outils', items: ['Git', 'Docker', 'Coolify', 'Vite', 'Astro'] },
];

export const nav = [
  { href: '/#projets', label: 'Projets' },
  { href: '/#parcours', label: 'Parcours' },
  { href: '/#competences', label: 'Compétences' },
  { href: '/#a-propos', label: 'À propos' },
  { href: '/#contact', label: 'Contact' },
];
