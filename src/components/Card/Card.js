import { esc } from '../../lib/html.js';

/** Surface card (.card) with optional header (.card-h). `body` is raw HTML. */
export const Card = ({ title, sub, action, body = '', padded = true } = {}) =>
  `<section class="card">${title ? `<div class="card-h"><div><h2>${esc(title)}</h2>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}</div>${action ?? ''}</div>` : ''}${padded ? `<div class="pad">${body}</div>` : body}</section>`;
