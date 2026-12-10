import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Avatar } from '../../components/Avatar/Avatar.js';

const count = (c) => (c == null ? '' : typeof c === 'object' ? `<span class="count hot">${c.hot}</span>` : `<span class="count">${c}</span>`);

const item = (i, active) =>
  `<a class="${cx('nav-item', i.sub && 'sub', i.label === active && 'active')}" href="#"${i.label === active ? ' aria-current="page"' : ''}>${icon(i.icon)}<span>${esc(i.label)}</span>${count(i.count)}</a>`;

const parent = (p, active) => {
  const childActive = p.children.some((c) => c.label === active);
  return `<div class="${cx('nav-parent', p.open && 'open')}"><button class="${cx('nav-item nav-toggle', childActive && !p.open && 'active', childActive && 'has-active')}" aria-expanded="${!!p.open}" onclick="this.parentNode.classList.toggle('open');this.nextElementSibling.hidden=!this.nextElementSibling.hidden">${icon(p.icon)}<span>${esc(p.label)}</span><svg class="i nav-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button><div class="nav-sub"${p.open ? '' : ' hidden'}>${p.children.map((c) => item({ ...c, sub: true }, active)).join('')}</div></div>`;
};

/**
 * App sidebar (.sidebar). groups: { label?, items: (item | { label, icon, children: item[], open? })[] }
 * item: { label, icon, count?: number | { hot: number } }
 */
export const Sidebar = ({ brand = 'Admin', groups = [], active, user = { name: 'Steven Noble', role: 'Owner' } } = {}) =>
  `<aside class="sidebar" style="position:relative;height:100%">
    <div class="sb-head"><span class="mark" aria-hidden="true"></span><span>${esc(brand)}</span></div>
    <button class="sb-search">${icon('search')}<span>Search</span><kbd>⌘K</kbd></button>
    <nav class="sb-nav" aria-label="Main">${groups.map((g) => `${g.label ? `<div class="nav-group-label">${esc(g.label)}</div>` : ''}${g.items.map((i) => (i.children ? parent(i, active) : item(i, active))).join('')}`).join('')}</nav>
    <div class="sb-foot"><button class="user">${Avatar({ name: user.name })}<div class="user-meta"><div class="strong">${esc(user.name)}</div><div class="sub">${esc(user.role)}</div></div>${icon('chevrons')}</button></div>
  </aside>`;

export const DEFAULT_NAV = [
  { items: [{ label: 'Dashboard', icon: 'dashboard' }, { label: 'Inbox', icon: 'inbox', count: { hot: 4 } }] },
  { label: 'Content', items: [{ label: 'Pages', icon: 'file', count: 24 }, { label: 'Sitemap', icon: 'sitemap' }, { label: 'Media', icon: 'image', count: 112 }] },
  {
    label: 'People',
    items: [
      { label: 'Users', icon: 'users', open: true, children: [{ label: 'All users', icon: 'users', count: 1284 }, { label: 'Hosts', icon: 'home', count: 212 }, { label: 'Reports', icon: 'flag', count: { hot: 3 } }] },
      { label: 'Team', icon: 'shield' },
    ],
  },
  { label: 'Money', items: [{ label: 'Payments', icon: 'card' }, { label: 'Offers', icon: 'gift' }] },
  { label: 'System', items: [{ label: 'Feature switches', icon: 'toggle' }, { label: 'Settings', icon: 'settings' }] },
];
