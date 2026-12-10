import { esc } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

export const EmptyState = ({ title = 'Nothing here yet', body = 'Create your first item to get started.', action = '' } = {}) =>
  `<div class="empty-state"><strong>${esc(title)}</strong><span>${esc(body)}</span>${action}</div>`;

export const ErrorState = ({ title = 'Couldn’t load this page', body = 'Check your connection and try again.', code, action = '' } = {}) =>
  `<div class="empty-state err-state"><span class="err-ic">${icon('alert')}</span><strong>${esc(title)}</strong><p class="help">${esc(body)}</p>${action}${code ? `<code class="mono sub">${esc(code)}</code>` : ''}</div>`;
