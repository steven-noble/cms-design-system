import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Badge } from '../../components/Badge/Badge.js';

const node = (n, level, sel) => `<li role="treeitem" aria-level="${level}"${n.children ? ` aria-expanded="${n.open !== false}"` : ''} aria-selected="${n.name === sel}"><div class="${cx('tn', n.name === sel && 'sel', n.hidden && 'dim')}" draggable="true">${
  n.children ? `<button class="tn-tog" aria-label="${n.open === false ? 'Expand' : 'Collapse'} ${esc(n.name)}">${icon(n.open === false ? 'plus-box' : 'minus-box')}</button>` : '<span class="tn-tog-sp"></span>'
}<button class="tn-title tn-pick">${esc(n.name)}</button>${n.flag ? `<span class="tn-flag" title="${esc(n.flag)}">${icon('alert')}</span>` : ''}<span class="${cx('tn-use', !n.uses && 'zero')}" title="${n.uses ?? 0} uses">${n.uses ?? 0}</span><span class="tn-actions"><button class="btn btn-ghost btn-sm icon-btn" aria-label="Add inside ${esc(n.name)}">${icon('plus')}</button><button class="btn btn-ghost btn-sm icon-btn" aria-label="Actions for ${esc(n.name)}">${icon('more')}</button></span></div>${
  n.children && n.open !== false ? `<ul role="group">${n.children.map((c) => node(c, level + 1, sel)).join('')}</ul>` : ''
}</li>`;

/** Searchable, draggable taxonomy tree (.tax-tree). nodes: { name, uses, children?, open?, flag?, hidden? } */
export const TaxonomyTree = ({ label = 'Space categories', placeholder = 'Find a category…', nodes = [], selected, hint = 'Drag to reorder or nest. Changes save straight away.' } = {}) =>
  `<div class="card tax-tree"><div class="toolbar"><div class="search">${icon('search')}<input class="input" type="search" placeholder="${esc(placeholder)}" aria-label="${esc(placeholder.replace(/…$/, ''))}"></div><button class="btn btn-ghost icon-btn" aria-label="Expand all">${icon('plus-box')}</button><button class="btn btn-ghost icon-btn" aria-label="Collapse all">${icon('minus-box')}</button></div><div id="ttree"><div class="tree tax-t" role="tree" aria-label="${esc(label)}"><ul role="group" class="tree-root">${nodes.map((n) => node(n, 1, selected)).join('')}</ul></div></div><p class="tax-hint">${icon('help')}${esc(hint)}</p></div>`;

/** Editor header for a term (.tax-eh) with breadcrumb, badges and save state. */
export const TermHeader = ({ name = 'Meeting rooms', parents = ['Workspace'], badges = [], saved = 'Saved 28d ago' } = {}) =>
  `<div class="card-h tax-eh"><div><div class="sub tax-crumbs">${parents.map((p) => `<button class="linkish">${esc(p)}</button>`).join(' › ')}</div><h2>${esc(name)}</h2><div class="badges">${badges.map(Badge).join('')}</div></div><span class="save-state">${esc(saved)}</span></div>`;

/** Public URL row (.tax-url) and inline analytics (.ae-inline). */
export const TermUrl = ({ path = '/hire/workspace/meeting-rooms' } = {}) => `<div class="tax-url"><span class="sub">Public page</span><span class="mono">${esc(path)}</span></div>`;
export const InlineAnalytics = ({ visitors = 28, delta = '−28%', down = true, conversions = 3 } = {}) =>
  `<div class="ae-inline">${icon('chart')}<span><b>${visitors} visitors</b> in the last 30 days <span class="delta ${down ? 'down' : 'up'}">${esc(delta)}</span> · ${conversions} conversions</span><button class="linkish">Analytics</button></div>`;

/** Amber warning inside the editor (.tax-warn). */
export const TermWarning = ({ text } = {}) => `<p class="tax-warn">${icon('alert')}<span>${esc(text)}</span></p>`;
