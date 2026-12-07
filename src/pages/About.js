import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, FileText } from '@phosphor-icons/react';
import portrait from '../assets/borel-portrait.jpg';
import { profile, education, interests } from '../data/profile';
import { toolGroups } from '../components/ui/tools';
import { Page, Reveal, LineReveal, EASE, useEnterDelay } from '../components/ui/motion';
import './About.css';

function Portrait() {
  const enter = useEnterDelay();
  return (
    <motion.figure
      className="about-portrait"
      initial={{ clipPath: 'inset(0% 0% 100% 0% round 14px)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0% round 14px)' }}
      transition={{ duration: 1.2, delay: enter + 0.2, ease: EASE }}
    >
      <img src={portrait} alt={`${profile.firstName} ${profile.lastName}, en noir et blanc`} />
    </motion.figure>
  );
}

export default function About() {
  return (
    <Page title="À propos">
      <section className="container page-head about-intro">
        <div className="about-intro-text">
          <LineReveal as="h1" className="display-xl" lines={['Je relie', 'le code', 'et le design.']} />

          <motion.div
            className="about-bio"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          >
            <p className="lead">
              Je suis {profile.firstName} {profile.lastName}, diplômé en Génie Logiciel. Je crée des applications web
              simples, intuitives et performantes avec React, Angular, PHP et Laravel.
            </p>
            <p>
              Avant d'écrire du code, je dessine : maquettes dans Figma, visuels dans Photoshop et Illustrator. Ce double
              regard me permet de livrer des interfaces agréables à utiliser, pas seulement fonctionnelles. Aujourd'hui développeur
              front-end chez Expertus Conseil, je reste ouvert aux opportunités et aux projets, et je prépare un Master en Data Science pour ajouter les
              données à ma boîte à outils.
            </p>
            <div className="about-ctas">
              <Link to="/cv" className="btn btn-primary">
                <FileText weight="bold" /> Voir mon CV
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Me contacter <ArrowRight className="arrow" weight="bold" />
              </Link>
            </div>
          </motion.div>
        </div>

        <Portrait />
      </section>

      <section className="container section about-split">
        <Reveal as="h2" className="display-md about-split-title">Parcours</Reveal>
        <ol className="timeline">
          {education.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.08} className="timeline-item">
              <span className="timeline-period">{item.period}</span>
              <div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="muted">{item.place}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="container section about-split">
        <Reveal as="h2" className="display-md about-split-title">Outils</Reveal>
        <div className="tool-groups">
          {toolGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08}>
              <h3 className="tool-group-title">{group.title}</h3>
              <ul className="tool-grid">
                {group.tools.map(({ name, icon: Icon }) => (
                  <li key={name} className="tool">
                    <Icon aria-hidden="true" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container section about-split">
        <Reveal as="h2" className="display-md about-split-title">En dehors du code</Reveal>
        <Reveal as="ul" className="interest-list" delay={0.08}>
          {interests.map((item) => (
            <li key={item} className="chip">{item}</li>
          ))}
        </Reveal>
      </section>
    </Page>
  );
}
