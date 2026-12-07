import React from 'react';
import { Link } from 'react-router-dom';
import { GithubLogo, LinkedinLogo, WhatsappLogo, ArrowUp } from '@phosphor-icons/react';
import { profile, navItems, YEAR } from '../data/profile';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-id">
          <a href={`mailto:${profile.email}`} className="footer-email">{profile.email}</a>
          <p className="footer-copy">© {YEAR} {profile.firstName} {profile.lastName}. Conçu et développé à la main.</p>
        </div>

        <ul className="footer-links" aria-label="Pages">
          {navItems.map((item) => (
            <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
          ))}
        </ul>

        <div className="footer-actions">
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="WhatsApp">
            <WhatsappLogo />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
            <LinkedinLogo />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
            <GithubLogo />
          </a>
          <button
            type="button"
            className="icon-btn"
            aria-label="Revenir en haut de la page"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
