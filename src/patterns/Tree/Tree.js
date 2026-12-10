import { esc } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Badge } from '../../components/Badge/Badge.js';

const node = (n, root = false) => `<li><div class="tn${root ? ' tn-root' : ''}" draggable="${!root}">${
  n.children?.length ? `<button class="tn-tog" aria-label="Toggle">${icon(n.open === false ? 'plus-box' : 'minus-box')}</button>` : '<span class="tn-tog-sp"></span>'
}<span class="tn-ic">${icon(root ? 'home' : n.children?.length ? 'folder' : 'file')}</span><a class="tn-title" href="#">${esc(n.title)}</a>${n.status ? Badge({ label: n.status, tone: n.tone ?? 'green' }) : ''}<span class="tn-path">${esc(n.path ?? '')}</span>${n.children?.length ? `<span class="tn-count">${n.children.length}</span>` : ''}<span class="tn-actions"><button class="btn btn-ghost btn-sm icon-btn" aria-label="Add">${icon('plus')}</button><button class="btn btn-ghost btn-sm icon-btn" aria-label="More">${icon('more')}</button></span></div>${
  n.children?.length && n.open !== false ? `<ul>${n.children.map((c) => node(c)).join('')}</ul>` : ''
}</li>`;

/** Sitemap tree (.tree / .tn). */
export const Tree = ({ root } = {}) => `<div class="card"><div class="tree"><ul class="tree-root">${node(root, true)}</ul></div></div>`;
