import { esc, cx } from '../../lib/html.js';
import { Input } from '../Input/Input.js';

let seq = 0;
const GROUP = /class="(?:[^"]*\s)?(radios|role-pick|ff-types|lp-idx|refund-opts|pf-opts)[\s"]/;
const CONTROL = /<(input|textarea|select)\b(?![^>]*type="hidden")|<[a-z]+\b(?=[^>]*contenteditable="true")/i;

/** Add attributes to the first tag matched by `re` in `html`, keeping an existing id. */
const inject = (html, re, attrs) => {
  const m = html.match(re);
  if (!m) return { html, id: null };
  const start = m.index;
  const end = html.indexOf('>', start);
  let tag = html.slice(start, end);
  const existing = tag.match(/\sid="([^"]+)"/);
  const id = existing ? existing[1] : attrs.id;
  const add = Object.entries({ ...attrs, id: existing ? undefined : attrs.id })
    .filter(([, v]) => v != null && v !== false)
    .map(([k, v]) => ` ${k}="${v}"`)
    .join('');
  tag = tag.replace(/\s*\/$/, '') + add + (tag.endsWith('/') ? ' /' : '');
  return { html: html.slice(0, start) + tag + html.slice(end), id };
};

/**
 * Labelled form field (.field). Pass `control` as raw HTML to use any input.
 * The label, help and error are wired to the control for assistive tech:
 * `for`/`id`, `aria-describedby` (help, then error), `aria-invalid` and `aria-required`.
 * Radio and checkbox sets become a labelled `role="group"`.
 */
export const Field = ({ label = 'Label', required = false, help, error, half = false, control, counter } = {}) => {
  const n = ++seq;
  const ids = { ctl: `fld${n}`, lbl: `fld${n}-l`, help: `fld${n}-h`, err: `fld${n}-e` };
  const raw = control ?? Input({ placeholder: '' });
  const describedby = [help && ids.help, error && ids.err].filter(Boolean).join(' ') || undefined;
  const group = GROUP.test(raw) || (raw.match(/type="(radio|checkbox)"/g) || []).length > 1;

  let html, forId;
  if (group) {
    ({ html } = inject(raw, /<[a-z]+\b/i, { role: 'group', 'aria-labelledby': ids.lbl, 'aria-describedby': describedby }));
  } else {
    const native = /^<(input|textarea|select)\b/i.test(raw.match(CONTROL)?.[0] ?? '');
    const r = inject(raw, CONTROL, { id: ids.ctl, 'aria-labelledby': native ? undefined : ids.lbl, 'aria-describedby': describedby, 'aria-invalid': error ? 'true' : undefined, 'aria-required': required ? 'true' : undefined });
    html = r.html;
    forId = native ? r.id : null;
  }

  const req = required ? '<span class="req" aria-hidden="true">*</span>' : '';
  const labelTag = `<label id="${ids.lbl}"${forId ? ` for="${forId}"` : ''}>${esc(label)}${req}</label>`;
  return `<div class="${cx('field', half && 'half', error && 'invalid')}">
    ${counter ? `<div class="lbl-row">${labelTag}<span class="${cx('ctr', counter.over && 'over')}">${esc(counter.text)}</span></div>` : labelTag}
    ${html}
    ${help ? `<p class="help" id="${ids.help}">${esc(help)}</p>` : ''}
    <p class="err" id="${ids.err}">${esc(error || '')}</p>
  </div>`;
};

/** Two-column grid of fields (.fields). */
export const Fields = (children) => `<div class="fields">${children.join('')}</div>`;
