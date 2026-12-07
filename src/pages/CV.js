import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { DownloadSimple, ArrowRight } from '@phosphor-icons/react';
import { profile } from '../data/profile';
import { cv, formatMonth, isCurrent, currentJob } from '../data/cv';
import { Page, Reveal, LineReveal, EASE, useEnterDelay } from '../components/ui/motion';
import photoVeste from '../assets/borel-veste.jpg';
import photoPortrait from '../assets/borel-portrait.jpg';
import './CV.css';

function Split({ title, children, className = '' }) {
  return (
    <section className={`container section cv-split ${className}`}>
      <Reveal as="h2" className="display-md cv-split-title">{title}</Reveal>
      <div>{children}</div>
    </section>
  );
}

/* Frise d'expériences : la ligne se trace au fil du défilement */
function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <Split title="Expérience">
      <div className="xp-wrap" ref={ref}>
        <span className="xp-rail" aria-hidden="true">
          <motion.span className="xp-rail-fill" style={{ scaleY: progress }} />
        </span>
        <ol className="xp">

        {cv.experience.map((x, i) => {
          const current = isCurrent(x);
          return (
            <Reveal as="li" key={`${x.company}-${x.start}`} className={`xp-item ${current ? 'is-current' : ''}`} delay={i * 0.05}>
              <span className="xp-dot" aria-hidden="true" />
              <p className="xp-period">
                {formatMonth(x.start)} - {formatMonth(x.end)}
                {current && <span className="xp-now">En poste</span>}
              </p>
              <h3 className="xp-role">{x.role}</h3>
              <p className="xp-company">{x.company}, {x.place}</p>

              <ul className="xp-tasks">
                {x.tasks.map((t) => <li key={t}>{t}</li>)}
              </ul>

              {x.sites && (
                <div className="xp-extra">
                  <p className="xp-extra-label">Sites sur lesquels j'ai travaillé</p>
                  <ul className="xp-chips">
                    {x.sites.map((s) => <li key={s} className="chip">{s}</li>)}
                  </ul>
                </div>
              )}

              {x.tools && (
                <div className="xp-extra">
                  <p className="xp-extra-label">Outils</p>
                  <ul className="xp-chips">
                    {x.tools.map((s) => <li key={s} className="chip">{s}</li>)}
                  </ul>
                </div>
              )}
            </Reveal>
          );
        })}
        </ol>
      </div>
    </Split>
  );
}

/* Deux photos superposées : la principale en couleur, la seconde en noir et blanc */
function Photos() {
  const enter = useEnterDelay();
  return (
    <div className="cv-photos">
      <motion.figure
        className="cv-photo cv-photo-main"
        initial={{ clipPath: 'inset(100% 0% 0% 0% round 14px)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 14px)' }}
        transition={{ duration: 1.2, delay: enter + 0.1, ease: EASE }}
      >
        <motion.img
          src={photoVeste}
          alt={`${profile.firstName} ${profile.lastName} en veste à carreaux`}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, delay: enter + 0.1, ease: EASE }}
        />
      </motion.figure>
      <motion.figure
        className="cv-photo cv-photo-side"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: enter + 0.45, ease: EASE }}
      >
        <img src={photoPortrait} alt={`Portrait en noir et blanc de ${profile.firstName}`} />
      </motion.figure>
    </div>
  );
}

export default function CV() {
  const job = currentJob();

  return (
    <Page title="CV">
      <section className="container page-head cv-intro">
        <div className="cv-intro-main">
        {job && (
          <motion.p
            className="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="status-dot" aria-hidden="true" />
            Actuellement {job.role.toLowerCase()} chez {job.company}
          </motion.p>
        )}

        <LineReveal as="h1" className="display-xl cv-title" lines={['Mon parcours,', 'en bref.']} delay={0.05} />

        <motion.div
          className="cv-intro-body"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          <div>
            <p className="cv-name">{cv.fullName}</p>
            <p className="cv-role">{cv.title}</p>
          </div>
          <p className="lead">{cv.summary}</p>
        </motion.div>

        <motion.div
          className="cv-ctas"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
        >
          <a href={profile.cv} className="btn btn-primary" download="CV_Borel_Tiefoue.pdf">
            <DownloadSimple weight="bold" /> Télécharger mon CV
          </a>
          <Link to="/contact" className="btn btn-ghost">
            Me contacter <ArrowRight className="arrow" weight="bold" />
          </Link>
        </motion.div>
        </div>
        <Photos />
      </section>

      <Experience />

      <Split title="Compétences">
        <div className="skills">
          {cv.skills.map((s, i) => (
            <Reveal key={s.group} className="skill-group" delay={i * 0.06}>
              <h3 className="skill-group-title">{s.group}</h3>
              <ul className="xp-chips">
                {s.items.map((it) => <li key={it} className="chip">{it}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </Split>

      <Split title="Formation">
        <ol className="edu">
          {cv.education.map((e, i) => (
            <Reveal as="li" key={e.title} className="edu-item" delay={i * 0.06}>
              <span className="edu-period">{e.period}</span>
              <div>
                <h3 className="edu-title">{e.title}</h3>
                <p className="muted">{e.school}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Split>

      <Split title="Au-delà du code">
        <div className="beyond">
          <Reveal>
            <h3 className="skill-group-title">Langues</h3>
            <ul className="beyond-list">
              {cv.languages.map((l) => (
                <li key={l.name}><strong>{l.name}</strong> <span className="muted">{l.level}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.06}>
            <h3 className="skill-group-title">Vie étudiante</h3>
            <ul className="beyond-list">
              {cv.activities.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <h3 className="skill-group-title">Centres d'intérêt</h3>
            <p className="beyond-text">{cv.interests.join(', ')}</p>
          </Reveal>
        </div>
      </Split>
    </Page>
  );
}
