import { esc, dlRows } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Badge } from '../../components/Badge/Badge.js';

/** Hub card (.ub-card). `list` rows: { label, badge?, sub } */
export const HubCard = ({ title, action, sub, plan, list, note, empty } = {}) =>
  `<section class="card ub-card"><div class="card-h"><h2>${esc(title)}</h2>${action ? `<a class="btn btn-sm" href="#">${esc(action)}</a>` : sub ? `<span class="sub">${esc(sub)}</span>` : ''}</div>${
    plan ? `<div class="pad"><div class="ub-plan"><b>${esc(plan.name)}</b>${Badge(plan.status)}<span class="ub-price">${esc(plan.price)}</span></div>${plan.facts ? `<dl class="sec-dl">${dlRows(plan.facts.map(([k, v]) => [k, esc(v)]))}</dl>` : ''}${note ? `<p class="ub-note">${icon('alert')}${esc(note)}</p>` : ''}</div>` : ''
  }${list ? `<ul class="ub-list">${list.map((l) => `<li><a href="#">${esc(l.label)}</a>${l.badge ? Badge(l.badge) : ''}<span class="sub">${esc(l.sub)}</span></li>`).join('')}</ul>` : ''}${empty ? `<p class="sub pad-s">${esc(empty)}</p>` : ''}</section>`;

export const HubGrid = ({ cards = [] } = {}) => `<div class="ub-grid">${cards.map(HubCard).join('')}</div>`;
