import { esc, cx } from '../../lib/html.js';

/** Toggle switch (.sw). `partial` renders the blue “on for some” state. */
export const Switch = ({ checked = false, partial = false, disabled = false, label = 'Toggle' } = {}) =>
  `<button class="${cx('sw', partial && 'part')}" role="switch" aria-checked="${checked}" aria-label="${esc(label)}"${disabled ? ' disabled' : ''} onclick="this.setAttribute('aria-checked', this.getAttribute('aria-checked')!=='true')"></button>`;
