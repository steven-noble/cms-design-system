import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/** Segmented button group (.seg). Items: { label, icon?, count? } */
export const SegmentedControl = ({ items = [], value, small = false, ariaLabel = 'View' } = {}) =>
  `<div class="${cx('seg', small && 'seg-sm')}" role="group" aria-label="${esc(ariaLabel)}">${items
    .map((i) => `<button aria-pressed="${i.label === value}" onclick="[...this.parentNode.children].forEach(b=>b.setAttribute('aria-pressed',b===this))">${i.icon ? icon(i.icon) : ''}${esc(i.label)}${i.count != null ? `<span class="seg-n">${i.count}</span>` : ''}</button>`)
    .join('')}</div>`;
