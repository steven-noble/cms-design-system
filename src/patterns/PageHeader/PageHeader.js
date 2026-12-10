import { esc } from '../../lib/html.js';

export const PageHeader = ({ title = 'Pages', description, actions = '' } = {}) =>
  `<div class="ph"><div><h1>${esc(title)}</h1>${description ? `<p>${esc(description)}</p>` : ''}</div>${actions ? `<div class="ph-actions">${actions}</div>` : ''}</div>`;
