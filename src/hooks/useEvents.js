import { useCallback, useEffect, useState } from 'react';
import { photoLibrary, sampleEvents } from '../data/events.js';
import { todayISO } from '../utils/helpers.js';

/*
  DEMO data source. Events are kept in this browser only, so the admin demo can be tried.
  In the real version this hook fetches the events from Sanity instead, and the admin
  page is Sanity's own editor behind the client's login.
*/
const KEY = 'fiko-events-demo';

const read = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* storage unavailable — fall back to samples */
  }
  return sampleEvents;
};

const write = (list) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* ignore: the demo still works for this visit */
  }
};

export const photoSrc = (event) =>
  event.photoData || photoLibrary.find((p) => p.id === event.photo)?.src || photoLibrary[0].src;

export function useEvents() {
  const [events, setEvents] = useState(read);

  useEffect(() => write(events), [events]);

  const save = useCallback((ev) => {
    setEvents((list) =>
      list.some((e) => e.id === ev.id) ? list.map((e) => (e.id === ev.id ? ev : e)) : [...list, ev]
    );
  }, []);
  const remove = useCallback((id) => setEvents((list) => list.filter((e) => e.id !== id)), []);
  const reset = useCallback(() => setEvents(sampleEvents), []);

  const today = todayISO();
  const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date));

  return { events, upcoming, past, save, remove, reset };
}
