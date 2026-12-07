import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { EASE } from './motion';
import './ProjectCard.css';

const domain = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
};

/* Carte « vitrine » : la capture entière (jamais rognée) dans un cadre de navigateur,
   centrée sur un fond teinté. Au survol, la 2e capture du projet apparaît en fondu. */
export default function ProjectCard({ project, size = 'md', eager = false }) {
  const [cover, second] = project.images;
  const host = domain(project.liveUrl) || project.title;

  return (
    <Link to={`/projets/${project.slug}`} className={`pcard pcard-${size}`}>
      <motion.div
        className="pcard-stage"
        initial={{ clipPath: 'inset(18% 8% 0% 8% round 14px)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 14px)' }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <motion.div
          className="pcard-window"
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, delay: 0.12, ease: EASE }}
        >
          <div className="pcard-bar" aria-hidden="true">
            <span className="pcard-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="pcard-url">{host}</span>
          </div>
          <div className="pcard-shot">
            <img
              src={cover}
              alt={`Aperçu du site ${project.title}`}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
            />
            {second && (
              <img className="pcard-shot-alt" src={second} alt="" loading="lazy" decoding="async" />
            )}
          </div>
        </motion.div>
      </motion.div>

      <div className="pcard-caption">
        <div className="pcard-text">
          <p className="pcard-meta">
            {project.category}
            {project.year ? `, ${project.year}` : ''}
          </p>
          <h3 className="pcard-title">{project.title}</h3>
          <p className="pcard-summary">{project.summary}</p>
        </div>
        <span className="pcard-go" aria-hidden="true">
          <ArrowUpRight weight="bold" />
        </span>
      </div>
    </Link>
  );
}
