import { esc } from '../../lib/html.js';

export const Kbd = ({ keys = ['⌘', 'K'] } = {}) => keys.map((k) => `<kbd>${esc(k)}</kbd>`).join(' ');

/** Keyboard shortcut reference list (.kb). */
export const ShortcutList = ({ groups = [] } = {}) =>
  `<div class="kb">${groups.map((g) => `<section><div class="aside-h">${esc(g.title)}</div><dl>${g.items.map(([what, keys]) => `<div><dt>${esc(what)}</dt><dd>${Kbd({ keys })}</dd></div>`).join('')}</dl></section>`).join('')}</div>`;
