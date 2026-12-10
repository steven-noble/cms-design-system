import { esc } from '../../lib/html.js';

/** Boxed radio options (.radios / .radio). */
export const RadioGroup = ({ name = 'opt', options = [], value } = {}) =>
  `<div class="radios">${options.map((o) => `<label class="radio"><input type="radio" name="${esc(name)}" value="${esc(o)}"${o === value ? ' checked' : ''}>${esc(o)}</label>`).join('')}</div>`;

/** Radio cards with title + description (.role-pick / .role-opt). */
export const RadioCards = ({ name = 'role', options = [], value } = {}) =>
  `<div class="role-pick">${options.map((o) => `<label class="radio role-opt"><input type="radio" name="${esc(name)}"${o.title === value ? ' checked' : ''}><span><b>${esc(o.title)}</b><small>${esc(o.desc)}</small></span></label>`).join('')}</div>`;

export const Checkbox = ({ label = 'Checkbox', checked = false } = {}) =>
  `<label style="display:inline-flex;align-items:center;gap:8px"><input type="checkbox"${checked ? ' checked' : ''}>${esc(label)}</label>`;
