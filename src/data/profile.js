// Tes informations personnelles : modifie ici, tout le site suit.

export const YEAR = new Date().getFullYear();

export const profile = {
  firstName: 'Borel',
  lastName: 'Tiefoue',
  role: 'Développeur front-end et designer UI',
  email: 'boreltiefoue@gmail.com',
  phone: '+225 07 01 62 05 97',
  phoneHref: 'tel:+2250701620597',
  // Clé Web3Forms (gratuite, sur https://web3forms.com) : les messages du formulaire de contact
  // arrivent alors directement dans ta boîte mail. Cette clé est faite pour être publique.
  // Tant qu'elle est vide, le formulaire ouvre la messagerie du visiteur.
  web3formsKey: '',
  whatsapp: 'https://wa.me/2250701620597?text=' + encodeURIComponent('Bonjour Borel, je vous contacte depuis votre portfolio.'),
  location: "Bingerville, Côte d'Ivoire",
  available: 'Ouvert aux opportunités et aux projets',
  cv: `${process.env.PUBLIC_URL}/CV_Borel_Tiefoue.pdf`,
  github: 'https://github.com/borelofficiel',
  // À vérifier : adresse exacte de ton profil LinkedIn
  linkedin: 'https://www.linkedin.com/in/borel-tiefoue',
};

export const navItems = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/projets', label: 'Projets' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/cv', label: 'CV' },
  { to: '/contact', label: 'Contact' },
];

export const services = [
  {
    title: 'Sites et applications web',
    text: 'Des interfaces rapides et responsives, du front React ou Angular au back PHP et Laravel.',
    tools: 'React, Angular, Laravel, MySQL',
  },
  {
    title: "Design d'interfaces",
    text: 'Maquettes et prototypes pensés pour être simples à utiliser, avant la première ligne de code.',
    tools: 'Figma',
  },
  {
    title: 'Visuels et infographie',
    text: 'Affiches, visuels pour les réseaux et montages vidéo qui gardent une identité cohérente.',
    tools: 'Photoshop, Illustrator, Premiere Pro',
  },
];

export const education = [
  {
    period: 'À venir',
    title: 'Master en Data Science',
    place: 'Spécialisation données et intelligence artificielle',
  },
  {
    period: 'Diplômé',
    title: 'Licence en Génie Logiciel',
    place: "IIPEA, Institut International Polytechnique des Élites d'Abidjan",
  },
];

export const interests = [
  'Infographie',
  'UI/UX design',
  'Photographie',
  'Développement web',
  'Veille technologique',
  'Musique chrétienne',
];
