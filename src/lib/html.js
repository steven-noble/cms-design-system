// Small helpers shared by component renderers. Mirrors the kit's own helpers.
export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const initials = (n) =>
  String(n || '?').split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();

/** Join class names, skipping falsy values. */
export const cx = (...c) => c.filter(Boolean).join(' ');

/** Wrap story markup in a padded frame so position:fixed/full-width pieces render sensibly. */
export const frame = (html, style = '') => `<div style="padding:24px;${style}">${html}</div>`;

/** Inline SVG placeholder image (no network). Hue is derived from the seed. */
export const placeholderImg = (seed = 'x', w = 400, h = 300) => {
  const hue = [...String(seed)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}'><defs><linearGradient id='g' x2='1' y2='1'><stop offset='0' stop-color='hsl(${hue} 45% 72%)'/><stop offset='1' stop-color='hsl(${(hue + 40) % 360} 40% 48%)'/></linearGradient></defs><rect width='${w}' height='${h}' fill='url(#g)'/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

/** Render a list of [term, value] pairs as <div><dt/><dd/></div> rows. */
export const dlRows = (items) => items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('');

let uidSeq = 0;
/** Unique id for wiring labels to controls in hand-written markup. */
export const uid = (prefix = 'u') => `${prefix}${++uidSeq}`;
