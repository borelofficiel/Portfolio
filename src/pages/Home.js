import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, FileText } from '@phosphor-icons/react';
import portrait from '../assets/borel-veste.jpg';
import { profile, services } from '../data/profile';
import { projects } from '../data/projects';
import { allTools } from '../components/ui/tools';
import { Page, Reveal, LineReveal, EASE, useEnterDelay } from '../components/ui/motion';
import ProjectCard from '../components/ui/ProjectCard';
import CopyEmail from '../components/ui/CopyEmail';
import './Home.css';

function Hero() {
  const enter = useEnterDelay();
  return (
    <section className="hero container">
      <div className="hero-text">
        <motion.p
          className="status"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="status-dot" aria-hidden="true" />
          {profile.available}
        </motion.p>

        <LineReveal as="h1" className="display-xl hero-title" lines={[profile.firstName, profile.lastName]} delay={0.1} />

        <motion.p
          className="lead hero-lead"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
        >
          Développeur front-end et designer UI. Je conçois et code des sites clairs et soignés, de la maquette à la mise en
          ligne.
        </motion.p>

        <motion.div
          className="hero-ctas"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
        >
          <Link to="/projets" className="btn btn-primary">
            Voir mes projets <ArrowRight className="arrow" weight="bold" />
          </Link>
          <Link to="/cv" className="btn btn-ghost">
            <FileText weight="bold" /> Voir mon CV
          </Link>
        </motion.div>
      </div>

      <motion.figure
        className="hero-portrait"
        initial={{ clipPath: 'inset(100% 0% 0% 0% round 14px)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 14px)' }}
        transition={{ duration: 1.2, delay: enter + 0.15, ease: EASE }}
      >
        <motion.img
          src={portrait}
          alt={`Portrait de ${profile.firstName} ${profile.lastName}, en veste à carreaux`}
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, delay: enter + 0.15, ease: EASE }}
        />
      </motion.figure>
    </section>
  );
}

function ToolsMarquee() {
  const row = [...allTools, ...allTools];
  return (
    <section className="marquee" aria-label="Outils que j'utilise">
      <div className="marquee-track">
        {row.map(({ name, icon: Icon }, i) => (
          <span className="marquee-item" key={`${name}-${i}`} aria-hidden={i >= allTools.length ? 'true' : undefined}>
            <Icon aria-hidden="true" />
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}

function FeaturedWork() {
  const [first, ...rest] = projects.slice(0, 3);
  return (
    <section className="section container">
      <div className="section-head">
        <LineReveal as="h2" className="display-lg" lines={['Projets récents']} inView />
        <Reveal>
          <Link to="/projets" className="link-arrow">
            Tous les projets ({projects.length}) <ArrowRight weight="bold" />
          </Link>
        </Reveal>
      </div>

      <div className="featured">
        <Reveal className="featured-main">
          <ProjectCard project={first} size="lg" />
        </Reveal>
        <div className="featured-side">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={0.08 * (i + 1)}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section container">
      <div className="section-head">
        <LineReveal as="h2" className="display-lg" lines={['Ce que je fais']} inView />
        <Reveal>
          <Link to="/a-propos" className="link-arrow">
            Mon parcours <ArrowRight weight="bold" />
          </Link>
        </Reveal>
      </div>

      <ul className="services">
        {services.map((s, i) => (
          <Reveal as="li" key={s.title} className="service" delay={0.06 * i}>
            <h3 className="service-title">{s.title}</h3>
            <p className="service-text">{s.text}</p>
            <p className="service-tools">{s.tools}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function ContactBand() {
  return (
    <section className="section container">
      <Reveal className="band">
        <h2 className="band-title">Un poste ou un projet à me confier&nbsp;?</h2>
        <p className="band-text">Recruteurs, entreprises ou particuliers : écrivez-moi, je vous réponds personnellement.</p>
        <div className="band-ctas">
          <Link to="/contact" className="btn btn-invert">
            Écrire un message <ArrowRight className="arrow" weight="bold" />
          </Link>
          <CopyEmail className="band-copy" />
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <Page>
      <Hero />
      <ToolsMarquee />
      <FeaturedWork />
      <Services />
      <ContactBand />
    </Page>
  );
}
