import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/** Filter chip (.chip). */
export const Chip = ({ label = 'All', on = false, count } = {}) =>
  `<button class="${cx('chip', on && 'on')}" aria-pressed="${on}">${esc(label)}${count != null ? `<span class="seg-n">${count}</span>` : ''}</button>`;

export const ChipGroup = ({ items = [], active } = {}) =>
  `<div class="presets">${items.map((i) => Chip({ label: i.label, count: i.count, on: i.label === active })).join('')}</div>`;

/** Tag chip (.tagchip) — removable or “new”. */
export const TagChip = ({ label = 'Tag', count, removable = false, isNew = false } = {}) =>
  `<span class="${cx('tagchip', isNew && 'new')}">${esc(label)}${count != null ? `<i>${count}</i>` : ''}${removable ? `<button aria-label="Remove ${esc(label)}">${icon('x')}</button>` : ''}</span>`;
