import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight, SquaresFour, Rows } from '@phosphor-icons/react';
import { projects, categories } from '../data/projects';
import { Page, LineReveal, EASE } from '../components/ui/motion';
import ProjectCard from '../components/ui/ProjectCard';
import './Projects.css';

const pillSpring = { type: 'spring', stiffness: 420, damping: 36 };

const views = [
  { id: 'grid', label: 'Grille', icon: SquaresFour },
  { id: 'list', label: 'Liste', icon: Rows },
];

/* Vue liste : grands titres en index, un aperçu suit la souris au survol */
function ProjectList({ list }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <div className="plist" ref={ref} onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
      <ul>
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <motion.li
              layout
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.6, delay: Math.min(i, 8) * 0.05, ease: EASE }}
            >
              <Link
                to={`/projets/${p.slug}`}
                className={`plist-row ${hovered && hovered !== p.slug ? 'is-dimmed' : ''}`}
                onPointerEnter={() => setHovered(p.slug)}
                onFocus={() => setHovered(null)}
              >
                <span className="plist-thumb" aria-hidden="true">
                  <img src={p.images[0]} alt="" loading="lazy" />
                </span>
                <span className="plist-title">{p.title}</span>
                <span className="plist-info">
                  <span>{p.category}</span>
                  <span className="muted">{p.stack.slice(0, 3).join(', ')}</span>
                </span>
                <span className="plist-go" aria-hidden="true"><ArrowUpRight weight="bold" /></span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <motion.div
        className="plist-preview"
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.92 }}
        transition={{ duration: 0.25, ease: EASE }}
      >
        {list.map((p) => (
          <img key={p.slug} src={p.images[0]} alt="" className={hovered === p.slug ? 'is-on' : ''} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('Tous');
  const [view, setViewState] = useState(() => {
    try {
      return localStorage.getItem('projects-view') === 'list' ? 'list' : 'grid';
    } catch {
      return 'grid';
    }
  });
  const setView = (id) => {
    setViewState(id);
    try {
      localStorage.setItem('projects-view', id);
    } catch {}
  };
  const list = filter === 'Tous' ? projects : projects.filter((p) => p.category === filter);
  const count = (cat) => (cat === 'Tous' ? projects.length : projects.filter((p) => p.category === cat).length);

  return (
    <Page title="Projets">
      <section className="container page-head">
        <LineReveal as="h1" className="display-xl" lines={['Projets']} />
        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
        >
          Sites, applications et interfaces que j'ai conçus et développés. Ouvrez un projet pour voir ses captures et son
          contexte.
        </motion.p>

        <motion.div
          className="toolbar"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
        >
          {categories.length > 2 ? (
            <div className="filters" role="group" aria-label="Filtrer par catégorie">
              {categories.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`filter ${active ? 'is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setFilter(cat)}
                  >
                    {active && <motion.span layoutId="filter-pill" className="filter-pill" transition={pillSpring} />}
                    <span className="filter-label">{cat}</span>
                    <span className="filter-count">{count(cat)}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <span />
          )}

          <div className="view-switch" role="group" aria-label="Affichage">
            {views.map(({ id, label, icon: Icon }) => {
              const active = view === id;
              return (
                <button
                  key={id}
                  type="button"
                  className={`view-btn ${active ? 'is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setView(id)}
                >
                  {active && <motion.span layoutId="view-pill" className="view-pill" transition={pillSpring} />}
                  <Icon weight={active ? 'fill' : 'regular'} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </section>

      <section className="container projects-body">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {view === 'grid' ? (
              <motion.ul layout className="projects-grid">
                <AnimatePresence mode="popLayout" initial={false}>
                  {list.map((project, i) => (
                    <motion.li
                      layout
                      key={project.slug}
                      initial={{ opacity: 0, y: 32 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
                      transition={{ duration: 0.7, delay: 0.15 + Math.min(i, 6) * 0.07, ease: EASE }}
                    >
                      <ProjectCard project={project} eager={i < 2} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            ) : (
              <ProjectList list={list} />
            )}
          </motion.div>
        </AnimatePresence>

        {list.length === 0 && <p className="projects-empty">Aucun projet dans cette catégorie pour le moment.</p>}
      </section>
    </Page>
  );
}
