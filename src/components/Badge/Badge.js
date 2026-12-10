import { esc, cx } from '../../lib/html.js';

export const TONES = ['green', 'amber', 'red', 'blue', 'grey'];

/** Status pill (.badge.tone-*). */
export const Badge = ({ label = 'Active', tone = 'green', dot = true } = {}) =>
  `<span class="${cx('badge', dot && 'dot', `tone-${tone}`)}">${esc(label)}</span>`;

/** Permission level pill (.lvl-*). */
export const Level = ({ level = 'View' } = {}) => `<span class="lvl lvl-${level}">${esc(level)}</span>`;

/** Count bubble used in nav (.count.hot). */
export const Count = ({ n = 3 } = {}) => `<span class="count hot">${n}</span>`;
