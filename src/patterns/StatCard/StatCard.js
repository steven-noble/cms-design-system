import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/** KPI tile (.stat). delta: { dir:'up'|'down', text } */
export const StatCard = ({ label = 'Revenue', value = '£12,480', delta, foot = 'vs last month' } = {}) =>
  `<div class="card stat"><div class="label">${esc(label)}</div><div class="value">${esc(value)}</div><div class="foot">${delta ? `<span class="${cx('delta', delta.dir)}">${icon(delta.dir === 'up' ? 'up-right' : 'down-right')}${esc(delta.text)}</span>` : ''}${esc(foot)}</div></div>`;

/** Grid of four stat cards (.stats). */
export const StatGrid = (items) => `<div class="stats">${items.map(StatCard).join('')}</div>`;

/** Compact detail stat (.dstat). */
export const DetailStat = ({ label = 'Bookings', value = '42' } = {}) => `<div class="card dstat"><div class="label">${esc(label)}</div><div class="v">${esc(value)}</div></div>`;
