import { useState } from 'react';
import Reveal from '../components/common/Reveal.jsx';
import Button from '../components/common/Button.jsx';
import { eventTypes, timeSlots } from '../data/services.js';
import { cx, formatDate, submitEnquiry, todayISO, validators } from '../utils/helpers.js';
import doorway from '../assets/images/g-doorway.jpg';

const EMPTY = { name: '', email: '', phone: '', eventType: eventTypes[0], date: '', time: '', guests: 25, notes: '' };

function Field({ id, label, required, error, hint, className, children }) {
  return (
    <div className={cx('field', className, error && 'has-error')}>
      <label htmlFor={id}>
        {label}
        {required ? <span className="req" aria-hidden="true"> *</span> : <span className="opt"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p className="field-msg" id={`${id}-msg`} role="alert">{error}</p>
      ) : (
        hint && <p className="field-hint">{hint}</p>
      )}
    </div>
  );
}

export default function HallBooking() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle · sending · done · failed
  const [result, setResult] = useState(null);

  const set = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key] && validators[key] && !validators[key](value)) {
      setErrors((er) => ({ ...er, [key]: '' }));
    }
  };
  const check = (key) => () => {
    if (validators[key]) setErrors((er) => ({ ...er, [key]: validators[key](form[key]) }));
  };
  const MIN_GUESTS = 5;
  const MAX_GUESTS = 500;
  const guests = (d) => setForm((f) => ({ ...f, guests: Math.min(MAX_GUESTS, Math.max(MIN_GUESTS, f.guests + d)) }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    for (const key of Object.keys(validators)) next[key] = validators[key](form[key]);
    setErrors(next);
    const firstBad = Object.keys(next).find((k) => next[k]);
    if (firstBad) {
      document.getElementById(`f-${firstBad}`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const res = await submitEnquiry(form);
      setResult(res);
      setStatus(res.ok ? 'done' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  const reset = () => {
    setForm(EMPTY);
    setErrors({});
    setStatus('idle');
  };

  return (
    <section className="enquire">
      <div className="enquire-side">
        <img src={doorway} alt="The bamboo doorway into FIKO's inner room" />
        <div className="enquire-side-copy">
          <Reveal as="p" className="sh-kicker">Party hall</Reveal>
          <Reveal as="h1" delay={100}>Book the hall for your function</Reveal>
          <Reveal as="p" delay={200}>
            Planning a birthday, an engagement, a family get-together or a work event? Tell us about it and we'll get back to you to confirm the hall.
          </Reveal>
        </div>
      </div>

      <div className="enquire-main">
        {status === 'done' ? (
          <div className="done">
            <svg className="done-mark" viewBox="0 0 52 52" aria-hidden="true">
              <circle cx="26" cy="26" r="24" />
              <path d="M15 27l7 7 15-16" />
            </svg>
            <h2>Thank you, {form.name.trim().split(' ')[0]}.</h2>
            <p>
              {result?.preview
                ? 'Your hall booking request is ready. Here is what you asked for:'
                : "Your hall booking request is with us. We'll be in touch to confirm the date."}
            </p>
            <dl className="done-list">
              <div><dt>Function</dt><dd>{form.eventType}</dd></div>
              <div><dt>Date</dt><dd>{formatDate(form.date)}</dd></div>
              <div><dt>Time</dt><dd>{form.time || 'Flexible'}</dd></div>
              <div><dt>Expected guests</dt><dd>{form.guests}</dd></div>
              <div><dt>Email</dt><dd>{form.email}</dd></div>
              <div><dt>Phone</dt><dd>{form.phone}</dd></div>
            </dl>
            {result?.preview && (
              <p className="preview-note">Preview mode — add your form endpoint in src/utils/helpers.js to receive requests.</p>
            )}
            <Button variant="ghost" onClick={reset} arrow={false}>Make another request</Button>
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit} noValidate>
            <Reveal className="form-grid">
              <Field id="f-name" label="Full name" required error={errors.name}>
                <input id="f-name" autoComplete="name" value={form.name} onChange={set('name')} onBlur={check('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'f-name-msg' : undefined} />
              </Field>
              <Field id="f-email" label="Email" required error={errors.email}>
                <input id="f-email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={set('email')} onBlur={check('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'f-email-msg' : undefined} />
              </Field>
              <Field id="f-phone" label="Phone number" required error={errors.phone} hint="We'll only call about your function.">
                <input id="f-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" value={form.phone} onChange={set('phone')} onBlur={check('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'f-phone-msg' : undefined} />
              </Field>
              <Field id="f-type" label="Type of function">
                <select id="f-type" value={form.eventType} onChange={set('eventType')}>
                  {eventTypes.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
              <Field id="f-date" label="Function date" className="half">
                <input id="f-date" type="date" min={todayISO()} value={form.date} onChange={set('date')} />
              </Field>
              <Field id="f-time" label="Time of day" className="half">
                <select id="f-time" value={form.time} onChange={set('time')}>
                  <option value="">Flexible</option>
                  {timeSlots.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
              <div className="field">
                <span className="label-like" id="guests-label">Expected guests</span>
                <div className="stepper" role="group" aria-labelledby="guests-label">
                  <button type="button" onClick={() => guests(-5)} aria-label="5 fewer guests" disabled={form.guests <= MIN_GUESTS}>−</button>
                  <output aria-live="polite">{form.guests} guests</output>
                  <button type="button" onClick={() => guests(5)} aria-label="5 more guests" disabled={form.guests >= MAX_GUESTS}>+</button>
                </div>
              </div>
              <Field id="f-notes" label="Tell us about your function">
                <textarea id="f-notes" rows="3" value={form.notes} onChange={set('notes')} placeholder="Decorations, food preferences, a cake table, sound for speeches…" />
              </Field>
            </Reveal>
            {status === 'failed' && (
              <p className="form-fail" role="alert">We couldn't send your booking request just now. Check your connection and try again.</p>
            )}
            <Button type="submit" className={cx('form-submit', status === 'sending' && 'is-busy')} disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending request…' : 'Request the hall'}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
