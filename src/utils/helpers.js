/** Join class names, skipping falsy values. */
export const cx = (...parts) => parts.filter(Boolean).join(' ');

/** Split an array into rows of `size`. */
export const chunk = (arr, size) =>
  arr.reduce((rows, item, i) => {
    if (i % size === 0) rows.push([]);
    rows[rows.length - 1].push(item);
    return rows;
  }, []);

/** Today's local date as YYYY-MM-DD (for the date picker minimum). */
export const todayISO = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const formatDate = (iso) => {
  if (!iso) return 'Flexible';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  });
};

export const validators = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Add your name so we know who to expect.'),
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Add an email like name@example.com.',
  phone: (v) => {
    const digits = v.replace(/\D/g, '');
    return /^[+\d\s()-]+$/.test(v.trim()) && digits.length >= 7 && digits.length <= 15
      ? ''
      : 'Add a phone number with 7–15 digits.';
  },
};

/**
 * Where party hall booking enquiries are sent.
 * Paste a form endpoint here (Formspree, Getform, your own API…) to receive them.
 * While it is empty the form runs in preview mode and nothing leaves the browser.
 */
export const ENQUIRY_ENDPOINT = '';

export async function submitEnquiry(data) {
  if (!ENQUIRY_ENDPOINT) {
    await new Promise((r) => setTimeout(r, 900));
    return { ok: true, preview: true };
  }
  const res = await fetch(ENQUIRY_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  });
  return { ok: res.ok, preview: false };
}
