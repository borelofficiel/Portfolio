import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowsOut } from '@phosphor-icons/react';
import { getProject, getNextProject } from '../data/projects';
import { Page, Reveal, LineReveal, EASE } from '../components/ui/motion';
import Lightbox from '../components/ui/Lightbox';
import NotFound from './NotFound';
import './Projects.css';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const [viewer, setViewer] = useState(null);

  if (!project) return <NotFound />;

  const next = getNextProject(slug);
  const [cover, ...gallery] = project.images;

  return (
    <Page title={project.title}>
      <article>
        <header className="container page-head detail-head">
          <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE }}>
            <Link to="/projets" className="back-link">
              <ArrowLeft weight="bold" /> Tous les projets
            </Link>
          </motion.div>

          <LineReveal as="h1" className="display-xl detail-title" lines={[project.title]} delay={0.05} />

          <motion.div
            className="detail-intro"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          >
            <p className="lead">{project.description}</p>

            <dl className="detail-meta">
              <div>
                <dt>Catégorie</dt>
                <dd>{project.category}{project.year ? `, ${project.year}` : ''}</dd>
              </div>
              <div>
                <dt>Rôle</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Technologies</dt>
                <dd>{project.stack.join(', ')}</dd>
              </div>
            </dl>

            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary detail-live">
                Voir le site en ligne <ArrowUpRight weight="bold" />
              </a>
            )}
          </motion.div>
        </header>

        <div className="container">
          <motion.button
            type="button"
            className="detail-cover"
            onClick={() => setViewer(0)}
            aria-label={`Agrandir la capture principale de ${project.title}`}
            initial={{ clipPath: 'inset(12% 6% 0% 6% round 14px)', opacity: 0 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0% round 14px)', opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
          >
            <img src={cover} alt={`${project.title}, page d'accueil`} />
            <span className="zoom-hint" aria-hidden="true"><ArrowsOut weight="bold" /></span>
          </motion.button>

          {gallery.length > 0 && (
            <div className="detail-gallery">
              {gallery.map((src, i) => (
                <Reveal key={src} delay={(i % 2) * 0.08}>
                  <button
                    type="button"
                    className="detail-shot"
                    onClick={() => setViewer(i + 1)}
                    aria-label={`Agrandir la capture ${i + 2} de ${project.title}`}
                  >
                    <img src={src} alt="" loading="lazy" decoding="async" />
                    <span className="zoom-hint" aria-hidden="true"><ArrowsOut weight="bold" /></span>
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </article>

      {next && next.slug !== project.slug && (
        <section className="container section">
          <Reveal>
            <Link to={`/projets/${next.slug}`} className="next-project">
              <span className="next-label">Projet suivant</span>
              <span className="next-row">
                <span className="next-title">{next.title}</span>
                <span className="next-go" aria-hidden="true"><ArrowRight weight="bold" /></span>
              </span>
              <span className="next-thumb" aria-hidden="true">
                <img src={next.images[0]} alt="" loading="lazy" />
              </span>
            </Link>
          </Reveal>
        </section>
      )}

      <Lightbox
        images={project.images}
        title={project.title}
        index={viewer}
        onChange={setViewer}
        onClose={() => setViewer(null)}
      />
    </Page>
  );
}
