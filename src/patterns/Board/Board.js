import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/** Kanban card (.bcard). */
export const BoardCard = ({ title = 'Booking', amount, badge, next, flag = false } = {}) =>
  `<a class="${cx('bcard', flag && 'flag')}" href="#" draggable="true"><div class="bc-top"><b>${esc(title)}</b>${amount ? `<span class="pence">${esc(amount)}</span>` : ''}</div>${badge ? `<span class="badge tone-${badge.tone}">${esc(badge.label)}</span>` : ''}${next ? `<span class="bc-next">${icon('clock')}${esc(next)}</span>` : ''}</a>`;

/** Kanban column (.bcol). */
export const BoardColumn = ({ label = 'Column', tone = 'blue', sub = '', cards = [], collapsed = false } = {}) =>
  collapsed
    ? `<section class="bcol collapsed"><button class="bcol-toggle"><span class="badge dot tone-${tone}"></span><span class="bcol-vl">${esc(label)}</span><span class="sub">${cards.length}</span></button></section>`
    : `<section class="bcol"><header class="bcol-h"><span class="badge dot tone-${tone}">${esc(label)}</span><span class="sub">${esc(sub)}</span></header><div class="bcol-b">${cards.length ? cards.map(BoardCard).join('') : '<p class="bcol-empty">Nothing here</p>'}</div></section>`;

export const Board = ({ columns = [] } = {}) =>
  `<div class="board" style="grid-template-columns:${columns.map((c) => (c.collapsed ? '44px' : 'minmax(240px,1fr)')).join(' ')}">${columns.map(BoardColumn).join('')}</div>`;
