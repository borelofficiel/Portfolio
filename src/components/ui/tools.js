import {
  SiReact, SiAngular, SiJavascript, SiHtml5, SiPhp, SiLaravel, SiMysql, SiPython,
  SiFigma, SiAdobephotoshop, SiAdobeillustrator, SiAdobepremierepro, SiCanva,
} from 'react-icons/si';

// Logos des outils (marques) : react-icons/si. Les icônes d'interface viennent de Phosphor.
export const toolGroups = [
  {
    title: 'Développement',
    tools: [
      { name: 'React', icon: SiReact },
      { name: 'Angular', icon: SiAngular },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'HTML / CSS', icon: SiHtml5 },
      { name: 'PHP', icon: SiPhp },
      { name: 'Laravel', icon: SiLaravel },
      { name: 'MySQL', icon: SiMysql },
      { name: 'Python', icon: SiPython },
    ],
  },
  {
    title: 'Design',
    tools: [
      { name: 'Figma', icon: SiFigma },
      { name: 'Photoshop', icon: SiAdobephotoshop },
      { name: 'Illustrator', icon: SiAdobeillustrator },
      { name: 'Premiere Pro', icon: SiAdobepremierepro },
      { name: 'Canva', icon: SiCanva },
    ],
  },
];

export const allTools = toolGroups.flatMap((g) => g.tools);
