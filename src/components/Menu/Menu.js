import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/**
 * Popover menu (.menu). Items:
 *   { label, icon?, danger?, kbd?, desc?, disabled? } | { sep: true } | { title: 'Section' } | { check: true, label, desc?, checked? }
 * The kit positions menus with position:fixed; stories render them inline.
 * A menu made of checkboxes is a labelled group, not role="menu" (which may only hold menu items).
 */
export const Menu = ({ items = [], width, label = 'Actions' } = {}) =>
  `<div class="${cx('menu', width)}" role="${items.some((i) => i.check) ? 'group' : 'menu'}" aria-label="${esc(label)}" style="position:relative;animation:none">${items
    .map((i) => {
      if (i.sep) return '<hr role="separator">';
      if (i.title) return `<div class="menu-title" role="presentation">${esc(i.title)}</div>`;
      if (i.check) return `<label class="menu-check"><input type="checkbox"${i.checked ? ' checked' : ''}><span class="mi"><b>${esc(i.label)}</b>${i.desc ? `<small>${esc(i.desc)}</small>` : ''}</span></label>`;
      const body = i.desc ? `<span class="mi"><b>${esc(i.label)}</b><small>${esc(i.desc)}</small></span>` : esc(i.label);
      return `<button role="menuitem" class="${cx(i.danger && 'danger', i.desc && 'opt')}"${i.disabled ? ' disabled' : ''}>${i.icon ? icon(i.icon) : ''}${body}${i.kbd ? `<kbd>${esc(i.kbd)}</kbd>` : ''}</button>`;
    })
    .join('')}</div>`;
