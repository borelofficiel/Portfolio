/*
 * ─────────────────────────────────────────────────────────────
 *  TES PROJETS
 * ─────────────────────────────────────────────────────────────
 *  Pour AJOUTER un projet :
 *   1. Mets tes captures dans  src/assets/capturedecran/
 *   2. Importe-les ci-dessous (comme les autres)
 *   3. Copie un bloc { ... } dans la liste `projects` et remplis-le.
 *
 *  Le projet apparaît alors tout seul :
 *   - dans l'onglet Projets (avec son filtre de catégorie)
 *   - sur sa propre page : #/projets/<slug>
 *   - sur l'accueil s'il est en tête de liste (les 3 premiers)
 *
 *  Champs :
 *   slug        identifiant dans l'URL, sans espace ni accent (ex. "mon-projet")
 *   title       nom du projet
 *   category    "Site web", "Application", "UI/UX", "Design graphique"...
 *               (une nouvelle catégorie crée automatiquement un nouveau filtre)
 *   year        optionnel, ex. "2025"
 *   role        ce que tu as fait
 *   summary     une phrase courte (cartes)
 *   description un paragraphe (page du projet)
 *   stack       technologies / outils
 *   liveUrl     optionnel, lien du site en ligne
 *   images      la 1re image sert de couverture
 * ─────────────────────────────────────────────────────────────
 */

import DENTALMAP1 from '../assets/capturedecran/DENTALMAP1.jpg';
import DENTALMAP2 from '../assets/capturedecran/DENTALMAP2.jpg';
import DENTALMAP3 from '../assets/capturedecran/DENTALMAP3.jpg';
import DENTALMAP4 from '../assets/capturedecran/DENTALMAP4.jpg';
import DENTALMAP5 from '../assets/capturedecran/DENTALMAP5.jpg';
import DENTALMAP6 from '../assets/capturedecran/DENTALMAP6.jpg';
import DENTALMAP7 from '../assets/capturedecran/DENTALMAP7.jpg';

import ALLODOC1 from '../assets/capturedecran/ALLODOC1.jpg';
import ALLODOC2 from '../assets/capturedecran/ALLODOC2.jpg';
import ALLODOC3 from '../assets/capturedecran/ALLODOC3.jpg';
import ALLODOC4 from '../assets/capturedecran/ALLODOC4.jpg';
import ALLODOC5 from '../assets/capturedecran/ALLODOC5.jpg';
import ALLODOC6 from '../assets/capturedecran/ALLODOC6.jpg';

import MAZOPAGNE1 from '../assets/capturedecran/MAZOPAGNE1.png';
import MAZOPAGNE2 from '../assets/capturedecran/MAZOPAGNE2.png';
import MAZOPAGNE3 from '../assets/capturedecran/MAZOPAGNE3.png';
import MAZOPAGNE4 from '../assets/capturedecran/MAZOPAGNE4.png';
import MAZOPAGNE5 from '../assets/capturedecran/MAZOPAGNE5.png';

import AWARD1 from '../assets/capturedecran/AWARD1.png';
import AWARD2 from '../assets/capturedecran/AWARD2.png';
import AWARD3 from '../assets/capturedecran/AWARD3.png';
import AWARD4 from '../assets/capturedecran/AWARD4.png';
import AWARD5 from '../assets/capturedecran/AWARD5.png';

export const projects = [
  {
    slug: 'dentalmap',
    title: 'DentalMap CI',
    category: 'Application',
    year: '2026',
    role: 'Développement front-end, chez Expertus Conseil',
    summary: "La carte et l'annuaire des cabinets dentaires de Côte d'Ivoire.",
    description:
      "DentalMap CI est le site public de l'Ordre des chirurgiens-dentistes de Côte d'Ivoire. Les visiteurs trouvent un cabinet sur une carte interactive (recherche par ville, vue satellite, « autour de moi », itinéraire et appel en un clic) ou dans un annuaire avec les fiches des cabinets et des praticiens. Le site comprend aussi des pages de conseils et de prévention, un formulaire de contact et un espace compte, le tout connecté à l'API DentalMap.",
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet'],
    images: [DENTALMAP1, DENTALMAP2, DENTALMAP3, DENTALMAP4, DENTALMAP5, DENTALMAP6, DENTALMAP7],
  },
  {
    slug: 'excellence-client',
    title: 'Excellence Client',
    category: 'Site web',
    role: 'Développement full stack',
    summary: "Plateforme pour améliorer l'expérience et la fidélisation client.",
    description:
      "Excellence Client aide une organisation à améliorer la qualité de son service : processus, communication et suivi des clients. L'objectif est de renforcer la satisfaction, la fidélisation et la performance globale.",
    stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    liveUrl: 'https://excellenceclient.net/',
    images: [AWARD1, AWARD2, AWARD3, AWARD4, AWARD5],
  },
  {
    slug: 'mazopagne',
    title: 'Mazopagne',
    category: 'Site web',
    role: 'Participation au développement, chez Expertus Conseil',
    summary: 'Le site du Pagne de la Victoire, pour la Fédération Ivoirienne de Football.',
    description:
      "Site de la FIF pour la promotion du Pagne de la Victoire, symbole d'unité et de fierté nationale après la victoire des Éléphants à la CAN 2023. Il accompagne l'équipe sur la route de la CAN 2025 au Maroc.",
    stack: ['PHP', 'MySQL', 'Bootstrap', 'HTML/CSS'],
    liveUrl: 'https://www.mazopagne.com',
    images: [MAZOPAGNE1, MAZOPAGNE2, MAZOPAGNE3, MAZOPAGNE4, MAZOPAGNE5],
  },
  {
    slug: 'allodoc',
    title: 'AlloDoc',
    category: 'Application',
    role: 'Développement full stack',
    summary: 'Prise de rendez-vous médicaux en ligne, côté patient.',
    description:
      'AlloDoc permet aux patients de trouver un médecin, de réserver une consultation et de gérer leurs rendez-vous en ligne, sans passer par le téléphone.',
    stack: ['PHP', 'MySQL', 'HTML/CSS'],
    images: [ALLODOC1, ALLODOC2, ALLODOC3, ALLODOC4, ALLODOC5, ALLODOC6],
  },
];

export const categories = ['Tous', ...new Set(projects.map((p) => p.category))];

export const getProject = (slug) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
