import { esc } from '../../lib/html.js';
import { TagChip } from '../Chip/Chip.js';

/** Multi-select tag input (.tagpick) with optional open suggestion list. */
export const TagPicker = ({ tags = [], placeholder = 'Add a tag…', suggestions = [], label = 'Add a tag' } = {}) =>
  `<div class="tagpick">${tags.map((t) => TagChip({ label: t, removable: true })).join('')}<input class="tagpick-in" placeholder="${esc(placeholder)}" aria-label="${esc(label)}">${
    suggestions.length ? `<div class="tagpick-sug">${suggestions.map((s, i) => `<button class="${i === 0 ? 'on' : ''}">${esc(s.label)}<span class="sub">${esc(s.sub ?? '')}</span></button>`).join('')}</div>` : ''
  }</div>`;
