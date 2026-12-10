import { esc } from '../../lib/html.js';
import { Avatar } from '../../components/Avatar/Avatar.js';
import { Card } from '../../components/Card/Card.js';

/** Card with a clickable list (.list) — e.g. “Top hosts”, “Recent sign-ups”. */
export const ListPanel = ({ title = 'Top hosts', link = 'View all', items = [] } = {}) =>
  Card({
    title,
    action: link ? `<a href="#">${esc(link)}</a>` : '',
    padded: false,
    body: `<ul class="list">${items.map((i) => `<li><a href="#">${Avatar({ name: i.name, size: 'sm' })}<div class="grow"><div class="strong">${esc(i.name)}</div><div class="sub">${esc(i.sub)}</div></div><span class="n">${esc(i.n)}</span></a></li>`).join('')}</ul>`,
  });
