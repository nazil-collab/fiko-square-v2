import { useRef, useState } from 'react';
import { useEvents, photoSrc } from '../hooks/useEvents.js';
import { photoLibrary, venueOptions } from '../data/events.js';
import { cx, formatDate, todayISO } from '../utils/helpers.js';
import logo from '../assets/images/logo.png';

const blank = () => ({
  id: `e${Date.now()}`,
  title: '',
  date: '',
  time: '',
  venue: venueOptions[0],
  description: '',
  photo: photoLibrary[0].id,
  photoData: '',
});

/** Shrink an uploaded photo so a big phone picture stays light. */
const resizeImage = (file) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, 900 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * s);
      c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });

export default function EventsAdmin() {
  const { events, save, remove, reset } = useEvents();
  const [draft, setDraft] = useState(null);
  const [errors, setErrors] = useState({});
  const [confirmId, setConfirmId] = useState(null);
  const [flash, setFlash] = useState('');
  const fileRef = useRef(null);

  const today = todayISO();
  const sorted = [...events].sort((a, b) => b.date.localeCompare(a.date));
  const set = (k) => (e) => setDraft((d) => ({ ...d, [k]: e.target.value }));

  const notify = (msg) => {
    setFlash(msg);
    setTimeout(() => setFlash(''), 2600);
  };

  const onSave = (e) => {
    e.preventDefault();
    const er = {
      title: draft.title.trim() ? '' : 'Give the event a title.',
      date: draft.date ? '' : 'Pick the event date.',
    };
    setErrors(er);
    if (er.title || er.date) return;
    save({ ...draft, title: draft.title.trim() });
    notify(events.some((x) => x.id === draft.id) ? 'Event updated' : 'Event published');
    setDraft(null);
  };

  const onUpload = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const data = await resizeImage(f);
      setDraft((d) => ({ ...d, photoData: data }));
    } catch {
      notify("That photo couldn't be read. Try a JPG or PNG.");
    }
  };

  return (
    <section className="adm">
      <div className="adm-banner">
        Admin demo — in the real version the client signs in with his own account, and changes go live on the website for everyone.
        Here, changes are only saved in this browser.
      </div>

      <div className="adm-shell">
        <aside className="adm-side">
          <img src={logo} alt="FIKO Square" />
          <p className="adm-who">Signed in as <b>FIKO admin</b></p>
          <nav>
            <span className="is-on">Events</span>
            <a href="#events">View on website ↗</a>
          </nav>
        </aside>

        <div className="adm-main">
          <header className="adm-head">
            <div>
              <h1>Events</h1>
              <p>{events.length} events · upcoming ones move to “Already happened” on their own after the date.</p>
            </div>
            <button type="button" className="adm-btn adm-primary" onClick={() => { setDraft(blank()); setErrors({}); }}>
              + New event
            </button>
          </header>

          {draft && (
            <form className="adm-form" onSubmit={onSave} noValidate>
              <h2>{events.some((x) => x.id === draft.id) ? 'Edit event' : 'New event'}</h2>
              <div className="adm-grid">
                <label className="full">
                  <span>Title <i>*</i></span>
                  <input value={draft.title} onChange={set('title')} placeholder="e.g. Live acoustic night" aria-invalid={!!errors.title} />
                  {errors.title && <span className="adm-err">{errors.title}</span>}
                </label>
                <label>
                  <span>Date <i>*</i></span>
                  <input type="date" value={draft.date} onChange={set('date')} aria-invalid={!!errors.date} />
                  {errors.date && <span className="adm-err">{errors.date}</span>}
                </label>
                <label>
                  Time
                  <input value={draft.time} onChange={set('time')} placeholder="e.g. 7:00 PM" />
                </label>
                <label className="full">
                  Where
                  <select value={draft.venue} onChange={set('venue')}>
                    {venueOptions.map((v) => <option key={v}>{v}</option>)}
                  </select>
                </label>
                <label className="full">
                  Description
                  <textarea rows="3" value={draft.description} onChange={set('description')} placeholder="A line or two about the event" />
                </label>
                <div className="full">
                  <span className="adm-label">Photo</span>
                  <div className="adm-photos">
                    {photoLibrary.map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        className={cx(!draft.photoData && draft.photo === p.id && 'is-on')}
                        onClick={() => setDraft((d) => ({ ...d, photo: p.id, photoData: '' }))}
                        aria-label={p.label}
                        title={p.label}
                      >
                        <img src={p.src} alt="" />
                      </button>
                    ))}
                    <button type="button" className={cx('adm-upload', draft.photoData && 'is-on')} onClick={() => fileRef.current?.click()}>
                      {draft.photoData ? <img src={draft.photoData} alt="Uploaded" /> : <span>Upload<br />photo</span>}
                    </button>
                    <input ref={fileRef} type="file" accept="image/*" hidden onChange={onUpload} />
                  </div>
                </div>
              </div>
              <div className="adm-actions">
                <button type="button" className="adm-btn" onClick={() => setDraft(null)}>Cancel</button>
                <button type="submit" className="adm-btn adm-primary">Publish</button>
              </div>
            </form>
          )}

          <ul className="adm-list">
            {sorted.map((e) => (
              <li key={e.id}>
                <img src={photoSrc(e)} alt="" />
                <div className="adm-info">
                  <b>{e.title}</b>
                  <span>{formatDate(e.date)}{e.time && ` · ${e.time}`} · {e.venue}</span>
                </div>
                <span className={cx('adm-status', e.date < today && 'is-past')}>{e.date < today ? 'Already happened' : 'Upcoming'}</span>
                {confirmId === e.id ? (
                  <span className="adm-confirm">
                    Delete “{e.title}”?
                    <button type="button" className="adm-btn adm-danger" onClick={() => { remove(e.id); setConfirmId(null); notify('Event deleted'); }}>Delete</button>
                    <button type="button" className="adm-btn" onClick={() => setConfirmId(null)}>Keep</button>
                  </span>
                ) : (
                  <span className="adm-row-actions">
                    <button type="button" className="adm-btn" onClick={() => { setDraft({ photoData: '', ...e }); setErrors({}); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Edit</button>
                    <button type="button" className="adm-btn" onClick={() => setConfirmId(e.id)}>Delete</button>
                  </span>
                )}
              </li>
            ))}
            {!events.length && <li className="adm-none">No events yet. Click “+ New event” to add the first one.</li>}
          </ul>

          <button type="button" className="adm-reset" onClick={() => { reset(); notify('Sample events restored'); }}>
            Reset demo to sample events
          </button>
        </div>
      </div>

      <div className={cx('adm-toast', flash && 'is-on')} role="status" aria-live="polite">{flash}</div>
    </section>
  );
}
