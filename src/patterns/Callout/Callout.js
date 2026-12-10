import { esc } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/**
 * Inline notices used across the kit.
 * kind: 'warning' (.tax-warn) | 'info' (.sched-banner) | 'view-only' (.vo-note) | 'callout' (.ff-callout)
 */
export const Callout = ({ kind = 'warning', text = 'Heads up', action = '' } = {}) => {
  if (kind === 'info') return `<div class="sched-banner">${icon('calendar')}<span>${text}</span>${action}</div>`;
  if (kind === 'view-only') return `<div class="vo-note">${icon('eye')}${esc(text)}</div>`;
  if (kind === 'callout') return `<div class="ff-callout">${icon('alert')}<span>${esc(text)}</span></div>`;
  return `<p class="tax-warn">${icon('alert')}<span>${esc(text)}</span></p>`;
};
