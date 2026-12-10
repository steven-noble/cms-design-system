import { icon } from '../../lib/icons.js';
import { esc, cx } from '../../lib/html.js';

/**
 * `label` sets aria-label. Use it only when there’s no visible <label>, such as toolbar filters
 * or standalone search. Inside Field, leave it out and the field label is linked instead.
 */
const aria = (label) => (label ? ` aria-label="${esc(label)}"` : '');

export const Input = ({ placeholder = '', value = '', size, type = 'text', label } = {}) =>
  `<input class="${cx('input', size === 'lg' && 'input-lg')}" type="${type}" placeholder="${esc(placeholder)}" value="${esc(value)}"${aria(label)}>`;

export const Textarea = ({ placeholder = '', value = '', rows = 4, label } = {}) =>
  `<textarea class="input" rows="${rows}" placeholder="${esc(placeholder)}"${aria(label)}>${esc(value)}</textarea>`;

export const Select = ({ options = [], value, small = false, label } = {}) =>
  `<select class="${cx('input select', small && 'sm')}"${aria(label)}>${options.map((o) => `<option${o === value ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;

export const InputAffix = ({ prefix = '£', placeholder = '', label } = {}) =>
  `<div class="input-affix"><span aria-hidden="true">${esc(prefix)}</span><input class="input" placeholder="${esc(placeholder)}"${aria(label)}></div>`;

/** Search box. Its accessible name defaults to the placeholder without the ellipsis, as in the kit. */
export const SearchInput = ({ placeholder = 'Search…', label } = {}) =>
  `<div class="search">${icon('search')}<input class="input" type="search" placeholder="${esc(placeholder)}"${aria(label ?? placeholder.replace(/…$/, ''))}></div>`;
