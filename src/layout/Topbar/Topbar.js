import { esc } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/** Sticky top bar with breadcrumbs (.topbar / .crumbs). crumbs: string[] — last is current. */
export const Topbar = ({ crumbs = ['Users', 'Ada Lovelace'], actions = '' } = {}) =>
  `<header class="topbar" style="position:relative"><nav class="crumbs" aria-label="Breadcrumb">${crumbs
    .map((c, i) => (i === crumbs.length - 1 ? `<span class="cur" aria-current="page">${esc(c)}</span>` : `<a href="#">${esc(c)}</a>${icon('chevron-right')}`))
    .join('')}</nav>${actions ? `<span style="flex:1"></span>${actions}` : ''}</header>`;
