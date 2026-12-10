import { esc } from '../../lib/html.js';
import { Avatar } from '../../components/Avatar/Avatar.js';
import { Badge } from '../../components/Badge/Badge.js';
import { icon } from '../../lib/icons.js';

/** Record detail header (.dhead) with avatar (people) or icon tile (things), badges and actions. */
export const RecordHeader = ({ name = 'Ada Lovelace', sub = 'ada@example.com · Joined Mar 2024', badges = [], actions = '', iconName } = {}) =>
  `<div class="dhead"><div class="dhead-main">${iconName ? `<span class="block-ic lg">${icon(iconName)}</span>` : Avatar({ name, size: 'lg' })}<div><h1>${esc(name)}</h1><p class="sub">${esc(sub)}</p>${badges.length ? `<div class="badges">${badges.map(Badge).join('')}</div>` : ''}</div></div>${actions ? `<div class="ph-actions">${actions}</div>` : ''}</div>`;

/** Definition grid (.facts). */
export const Facts = ({ items = [] } = {}) => `<dl class="facts">${items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

/** Sidebar key/value list (.meta). */
export const Meta = ({ items = [] } = {}) => `<dl class="meta">${items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
