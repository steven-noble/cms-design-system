import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

export const Toast = ({ message = 'Saved', error = false, action } = {}) =>
  `<div class="${cx('toast', error && 'err')}" role="status">${icon(error ? 'alert' : 'check')}${esc(message)}${action ? `<button class="toast-btn">${esc(action)}</button>` : ''}</div>`;
