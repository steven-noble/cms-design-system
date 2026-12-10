import { icon } from '../../lib/icons.js';
import { esc, cx } from '../../lib/html.js';

/**
 * @param {{label?:string, variant?:'default'|'primary'|'ghost'|'danger'|'danger-solid',
 *   size?:'md'|'sm', iconLeft?:string, iconOnly?:boolean, kbd?:string, disabled?:boolean, full?:boolean}} p
 */
export const Button = ({ label = 'Button', variant = 'default', size = 'md', iconLeft, iconOnly = false, kbd, disabled = false, full = false } = {}) =>
  `<button class="${cx('btn', variant !== 'default' && `btn-${variant}`, size === 'sm' && 'btn-sm', iconOnly && 'icon-btn', full && 'w-full')}"${disabled ? ' disabled' : ''}${iconOnly ? ` aria-label="${esc(label)}"` : ''}>${iconLeft ? icon(iconLeft) : ''}${iconOnly ? '' : esc(label)}${kbd ? `<kbd>${esc(kbd)}</kbd>` : ''}</button>`;
