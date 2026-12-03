import SplitText from '../components/common/SplitText.jsx';
import RevealImage from '../components/common/RevealImage.jsx';
import { useState } from 'react';
import Reveal from '../components/common/Reveal.jsx';
import Button from '../components/common/Button.jsx';
import { contact } from '../data/contact.js';
import { cx, submitEnquiry, validators } from '../utils/helpers.js';
import front from '../assets/images/hero-image.jpg';

const EMPTY = { name: '', email: '', phone: '', message: '' };

const checks = {
  name: validators.name,
  email: validators.email,
  phone: (v) => (v.trim() ? validators.phone(v) : ''),
  message: (v) => (v.trim().length >= 5 ? '' : 'Write a short message so we know how to help.'),
};

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ICONS = {
  pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  phone: 'M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  insta: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01',
};

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null);

  const set = (k) => (e) => {
    const v = e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k] && !checks[k](v)) setErrors((er) => ({ ...er, [k]: '' }));
  };
  const blur = (k) => () => setErrors((er) => ({ ...er, [k]: checks[k](form[k]) }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = Object.fromEntries(Object.keys(checks).map((k) => [k, checks[k](form[k])]));
    setErrors(next);
    const bad = Object.keys(next).find((k) => next[k]);
    if (bad) {
      document.getElementById(`c-${bad}`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const res = await submitEnquiry({ type: 'contact', ...form });
      setResult(res);
      setStatus(res.ok ? 'done' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapsQuery)}`;
  const cards = [
    {
      key: 'visit', icon: 'pin', title: 'Visit us',
      body: <>{contact.address || contact.place}<br /><a href={mapsUrl} target="_blank" rel="noreferrer">Open in Google Maps</a></>,
    },
    contact.phone && {
      key: 'call', icon: 'phone', title: 'Call us',
      body: <>
        <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
        {contact.whatsapp && <><br /><a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">Message on WhatsApp</a></>}
      </>,
    },
    contact.email && {
      key: 'mail', icon: 'mail', title: 'Email',
      body: <a href={`mailto:${contact.email}`}>{contact.email}</a>,
    },
    contact.hours.length > 0 && {
      key: 'hours', icon: 'clock', title: 'Opening hours',
      body: contact.hours.map((h) => <span key={h.days} className="ct-hours"><span>{h.days}</span><b>{h.time}</b></span>),
    },
    {
      key: 'insta', icon: 'insta', title: 'Instagram',
      body: contact.instagram.map((i) => (
        <a key={i.handle} className="ct-insta" href={`https://www.instagram.com/${i.handle}/`} target="_blank" rel="noreferrer">
          @{i.handle}
        </a>
      )),
    },
  ].filter(Boolean);

  return (
    <>
      <section className="page-head">
        <Reveal as="p" className="sh-kicker">Contact</Reveal>
        <SplitText as="h1" text="Get in touch" delay={100} />
        <Reveal as="p" className="page-head-text" delay={200}>
          Questions, feedback or just want to say hello — we'd love to hear from you.
        </Reveal>
      </section>

      <section className="band ct-band">
        <div className="ct-cards">
          {cards.map((c, i) => (
            <Reveal as="article" className="ct-card" key={c.key} delay={i * 90}>
              <span className="ct-icon"><Icon d={ICONS[c.icon]} /></span>
              <h2>{c.title}</h2>
              <div className="ct-body">{c.body}</div>
            </Reveal>
          ))}
        </div>

        <div className="ct-main">
          <RevealImage className="ct-photo" src={front} alt="The FIKO Square café front" />

          <Reveal className="ct-form-wrap" variant="right" delay={120}>
            {status === 'done' ? (
              <div className="done">
                <svg className="done-mark" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-16" /></svg>
                <h2>Thank you, {form.name.trim().split(' ')[0]}.</h2>
                <p>{result?.preview ? 'Your message is ready to send.' : "Your message is with us. We'll get back to you soon."}</p>
                {result?.preview && <p className="preview-note">Preview mode — add your form endpoint in src/utils/helpers.js to receive messages.</p>}
                <Button variant="ghost" arrow={false} onClick={() => { setForm(EMPTY); setStatus('idle'); }}>Send another message</Button>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit} noValidate>
                <h2 className="ct-form-title">Send us a message</h2>
                <div className="form-grid">
                  {[
                    ['name', 'Your name', 'text', 'name', true],
                    ['email', 'Email', 'email', 'email', true],
                    ['phone', 'Phone number', 'tel', 'tel', false],
                  ].map(([k, label, type, ac, req]) => (
                    <div className={cx('field', k !== 'name' && 'half', errors[k] && 'has-error')} key={k}>
                      <label htmlFor={`c-${k}`}>
                        {label}
                        {req ? <span className="req" aria-hidden="true"> *</span> : <span className="opt"> (optional)</span>}
                      </label>
                      <input id={`c-${k}`} type={type} autoComplete={ac} value={form[k]} onChange={set(k)} onBlur={blur(k)} aria-invalid={!!errors[k]} />
                      {errors[k] && <p className="field-msg" role="alert">{errors[k]}</p>}
                    </div>
                  ))}
                  <div className={cx('field', errors.message && 'has-error')}>
                    <label htmlFor="c-message">Message<span className="req" aria-hidden="true"> *</span></label>
                    <textarea id="c-message" rows="5" value={form.message} onChange={set('message')} onBlur={blur('message')} aria-invalid={!!errors.message} />
                    {errors.message && <p className="field-msg" role="alert">{errors.message}</p>}
                  </div>
                </div>
                {status === 'failed' && <p className="form-fail" role="alert">We couldn't send your message just now. Check your connection and try again.</p>}
                <Button type="submit" className="form-submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </Button>
                <p className="ct-hall">Planning a function? <a href="#enquire">Book the party hall</a></p>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
