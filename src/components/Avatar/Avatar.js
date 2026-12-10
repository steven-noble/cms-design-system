import { esc, cx, initials } from '../../lib/html.js';

/** Initials avatar (.avatar). size: xs | sm | md | lg */
export const Avatar = ({ name = 'Steven Noble', size = 'md' } = {}) =>
  `<span class="${cx('avatar', size !== 'md' && size)}" title="${esc(name)}">${esc(initials(name))}</span>`;

/** Avatar + name + sub line (.cell-person). */
export const Person = ({ name = 'Steven Noble', sub = 'steven@example.com', size = 'sm' } = {}) =>
  `<div class="cell-person">${Avatar({ name, size })}<div class="user-meta"><div class="strong">${esc(name)}</div><div class="sub">${esc(sub)}</div></div></div>`;
