import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from '@phosphor-icons/react';
import { Page, LineReveal } from '../components/ui/motion';

export default function NotFound() {
  return (
    <Page title="Page introuvable">
      <section className="container page-head">
        <LineReveal as="h1" className="display-xl" lines={['Page introuvable.']} />
        <p className="lead" style={{ marginTop: 24 }}>
          Ce lien ne mène nulle part. Le projet a peut-être changé d'adresse.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 36 }}>
          <Link to="/projets" className="btn btn-primary">Voir les projets</Link>
          <Link to="/" className="btn btn-ghost"><ArrowLeft weight="bold" /> Accueil</Link>
        </div>
      </section>
    </Page>
  );
}
