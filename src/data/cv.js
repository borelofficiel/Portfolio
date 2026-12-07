/*
 * Contenu de la page CV, repris du CV PDF (public/CV_Borel_Tiefoue.pdf).
 * Quand tu mets à jour ton CV : remplace le PDF dans public/ et ajuste ce fichier.
 *
 * Dates au format AAAA-MM : elles servent à afficher « En poste » automatiquement
 * tant que la date du jour est entre start et end.
 */

export const cv = {
  fullName: 'TIEFOUE Djibi Ange-Borel',
  title: 'Informaticien, développeur web et mobile',
  summary:
    "Titulaire d'une licence en informatique, spécialisé en génie logiciel, je suis développeur d'applications web et passionné par la conception de solutions numériques. Rigoureux et créatif, je mets mes compétences en développement et en conception d'interfaces au service de projets innovants.",

  experience: [
    {
      role: 'Développeur front-end',
      company: 'Expertus Conseil',
      place: "Abidjan, Côte d'Ivoire",
      start: '2026-10',
      end: '2027-03',
      tasks: [
        "Développement d'applications web avec React et intégration d'interfaces interactives.",
        'Conception de maquettes et de prototypes interactifs avec Figma.',
        "Intégration et test d'API avec Postman pour vérifier les échanges de données.",
        'Tests fonctionnels, détection et correction des anomalies.',
        "Maintenance et amélioration des applications.",
      ],
      tools: ['React', 'Figma', 'Postman'],
    },
    {
      role: 'Stagiaire développeur front-end',
      company: 'Expertus Conseil',
      place: "Abidjan, Côte d'Ivoire",
      start: '2025-10',
      end: '2026-09',
      tasks: [
        "Conception et développement d'interfaces web à partir de maquettes.",
        'Tests fonctionnels pour vérifier le bon fonctionnement des fonctionnalités.',
        'Suivi de données administratives et mise à jour de tableaux Excel.',
      ],
      sites: ['MazoPagne (FIF)', "Ordre des chirurgiens-dentistes de Côte d'Ivoire", 'ANAGED'],
    },
    {
      role: 'Stagiaire tiers payant',
      company: 'Willis Towers Watson (Gras Savoye)',
      place: "Abidjan, Côte d'Ivoire",
      start: '2024-06',
      end: '2024-10',
      tasks: [
        'Rédaction des dossiers sinistres.',
        "Tests du logiciel Medinova avant son déploiement dans l'entreprise : vérification des fonctionnalités et remontée des anomalies.",
        'Numérisation des dossiers.',
      ],
    },
  ],

  education: [
    {
      title: 'Licence en informatique, génie logiciel',
      school: "Institut International Polytechnique des Élites d'Abidjan (IIPEA)",
      period: '2023 - 2025',
    },
    {
      title: 'Baccalauréat série B',
      school: 'PROCCL, Libreville, Gabon',
      period: '2020 - 2021',
    },
  ],

  skills: [
    { group: 'Langages', items: ['PHP', 'JavaScript', 'Python', 'Langage C'] },
    { group: 'Frameworks', items: ['React', 'Angular'] },
    { group: 'Design et outils', items: ['Figma', 'Photoshop', 'CapCut', 'Postman'] },
    { group: 'Bureautique', items: ['Word', 'Excel', 'PowerPoint'] },
  ],

  languages: [
    { name: 'Français', level: 'Courant' },
    { name: 'Anglais', level: 'Intermédiaire' },
  ],

  activities: [
    "Membre du club informatique de l'université",
    "Membre du bureau de l'association des étudiants",
  ],

  interests: ['Sport', 'Voyage', 'Bénévolat', 'Jeux vidéo', 'Musique', 'Cinéma'],
};

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

export const formatMonth = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  const label = MONTHS[m - 1];
  return `${label.charAt(0).toUpperCase()}${label.slice(1)} ${y}`;
};

// Vrai si aujourd'hui est entre le début et la fin (mois de fin inclus)
export const isCurrent = ({ start, end }, today = new Date()) => {
  const now = today.getFullYear() * 12 + today.getMonth();
  const [sy, sm] = start.split('-').map(Number);
  const [ey, em] = end.split('-').map(Number);
  return now >= sy * 12 + (sm - 1) && now <= ey * 12 + (em - 1);
};

export const currentJob = () => cv.experience.find((x) => isCurrent(x));
