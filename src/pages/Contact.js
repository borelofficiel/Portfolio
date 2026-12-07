import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  EnvelopeSimple, Phone, WhatsappLogo, LinkedinLogo, GithubLogo, MapPin, PaperPlaneTilt, CircleNotch, CheckCircle, WarningCircle,
} from '@phosphor-icons/react';
import { profile } from '../data/profile';
import { Page, LineReveal, EASE } from '../components/ui/motion';
import CopyEmail from '../components/ui/CopyEmail';
import './Contact.css';

// Envoi des messages : ils arrivent directement dans la boîte mail de profile.email.
// Par défaut via FormSubmit (aucune clé). Au tout premier envoi, FormSubmit envoie un mail
// « Activate Form » à cette adresse : il suffit de cliquer une fois sur le lien.
// Option : avec REACT_APP_WEB3FORMS_KEY dans un fichier .env, l'envoi passe par Web3Forms.
const WEB3FORMS_KEY = process.env.REACT_APP_WEB3FORMS_KEY;

async function sendMessage(form) {
  if (WEB3FORMS_KEY) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, from_name: 'Portfolio Borel', ...form }),
    });
    const result = await res.json();
    return Boolean(result.success);
  }
  const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      Nom: form.name,
      Email: form.email,
      Objet: form.subject,
      Message: form.message,
      _subject: `Portfolio : ${form.subject} (${form.name})`,
      _replyto: form.email,
      _template: 'table',
      _captcha: 'false',
    }),
  });
  const result = await res.json();
  return result.success === true || result.success === 'true';
}

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: EnvelopeSimple },
  { label: 'WhatsApp', value: profile.phone, href: profile.whatsapp, icon: WhatsappLogo, external: true },
  { label: 'Téléphone', value: profile.phone, href: profile.phoneHref, icon: Phone },
  { label: 'LinkedIn', value: 'Borel Tiefoue', href: profile.linkedin, icon: LinkedinLogo, external: true },
  { label: 'GitHub', value: 'borelofficiel', href: profile.github, icon: GithubLogo, external: true },
];

const empty = { name: '', email: '', subject: '', message: '' };

const intents = [
  { id: 'job', label: 'Un poste', subject: 'Proposition de poste' },
  { id: 'project', label: 'Un projet', subject: 'Projet de site ou de design' },
  { id: 'other', label: 'Autre chose', subject: 'Prise de contact' },
];

function validate(field, value) {
  if (!value.trim()) return 'Ce champ est requis.';
  if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Adresse email invalide.';
  if (field === 'message' && value.trim().length < 10) return 'Votre message est un peu court (10 caractères minimum).';
  return '';
}

function Field({ name, label, type = 'text', as = 'input', form, errors, onChange, onBlur, disabled, ...rest }) {
  const Comp = as;
  const error = errors[name];
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={name}>{label}</label>
      <Comp
        id={name}
        name={name}
        type={as === 'input' ? type : undefined}
        value={form[name]}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...rest}
      />
      {error && (
        <p id={`${name}-error`} className="field-error">
          <WarningCircle aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [intent, setIntent] = useState(null);

  // Choix rapide : pré-remplit le sujet (s'il est vide ou vient d'un autre choix rapide)
  const pickIntent = (item) => {
    setIntent(item.id);
    setForm((f) => {
      const fromIntent = intents.some((i) => i.subject === f.subject);
      return !f.subject || fromIntent ? { ...f, subject: item.subject } : f;
    });
    setErrors((er) => ({ ...er, subject: '' }));
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: validate(name, value) }));
  };

  const onBlur = (e) => {
    const { name, value } = e.target;
    setErrors((er) => ({ ...er, [name]: validate(name, value) }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = Object.fromEntries(Object.keys(empty).map((k) => [k, validate(k, form[k])]));
    setErrors(next);
    const firstError = Object.keys(next).find((k) => next[k]);
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const ok = await sendMessage(form);
      if (ok) {
        setStatus('success');
        setForm(empty);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  const sending = status === 'sending';
  const fieldProps = { form, errors, onChange, onBlur, disabled: sending };

  return (
    <Page title="Contact">
      <section className="container page-head contact-layout">
        <div className="contact-side">
          <LineReveal as="h1" className="display-xl" lines={['Travaillons', 'ensemble.']} />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          >
            <p className="lead contact-lead">
              Une offre de poste, un site à créer ou une simple question : écrivez-moi, je vous réponds personnellement.
            </p>

            <p className="status contact-status">
              <span className="status-dot" aria-hidden="true" />
              {profile.available}
            </p>

            <ul className="channels">
              {channels.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a href={href} className="channel" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span className="channel-icon"><Icon aria-hidden="true" /></span>
                    <span>
                      <span className="channel-label">{label}</span>
                      <span className="channel-value">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="channel channel-static">
                <span className="channel-icon"><MapPin aria-hidden="true" /></span>
                <span>
                  <span className="channel-label">Localisation</span>
                  <span className="channel-value">{profile.location}</span>
                </span>
              </li>
            </ul>

            <div className="contact-quick">
              <a href={profile.whatsapp} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
                <WhatsappLogo weight="fill" /> Écrire sur WhatsApp
              </a>
              <CopyEmail className="contact-copy" />
            </div>
          </motion.div>
        </div>

        <motion.form
          className="contact-form"
          onSubmit={onSubmit}
          noValidate
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
        >
          <fieldset className="intents">
            <legend>Vous me contactez pour</legend>
            <div className="intents-row">
              {intents.map((item) => {
                const active = intent === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`intent ${active ? 'is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => pickIntent(item)}
                    disabled={sending}
                  >
                    {active && (
                      <motion.span
                        layoutId="intent-pill"
                        className="intent-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="intent-label">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="field-row">
            <Field name="name" label="Nom complet" autoComplete="name" {...fieldProps} />
            <Field name="email" label="Email" type="email" autoComplete="email" {...fieldProps} />
          </div>
          <Field name="subject" label="Sujet" {...fieldProps} />
          <Field name="message" label="Message" as="textarea" rows={6} {...fieldProps} />

          <button type="submit" className="btn btn-primary contact-submit" disabled={sending}>
            {sending ? (
              <>
                <CircleNotch className="spin" weight="bold" /> Envoi en cours
              </>
            ) : (
              <>
                Envoyer le message <PaperPlaneTilt className="arrow" weight="bold" />
              </>
            )}
          </button>

          <div role="status" aria-live="polite">
            {status === 'success' && (
              <p className="form-msg is-success">
                <CheckCircle weight="fill" /> Message envoyé. Merci, je vous réponds très vite.
              </p>
            )}
            {status === 'error' && (
              <p className="form-msg is-error">
                <WarningCircle weight="fill" /> L'envoi a échoué. Écrivez-moi directement à{' '}
                <a href={`mailto:${profile.email}`}>{profile.email}</a> ou sur{' '}
                <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
              </p>
            )}
          </div>
        </motion.form>
      </section>
    </Page>
  );
}
