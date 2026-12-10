import { esc, cx, dlRows } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/** Red (or amber) alert banner with an action (.sec-alert). */
export const SecurityAlert = ({ title, body, action, actionIcon = 'ban', amber = false } = {}) =>
  `<div class="${cx('sec-alert', amber && 'amber')}">${icon('alert')}<div><b>${esc(title)}</b><span>${esc(body)}</span></div>${action ? `<button class="btn ${amber ? '' : 'btn-danger-solid'} btn-sm">${icon(actionIcon)}${esc(action)}</button>` : ''}</div>`;

/** Five-up security numbers (.sec-stats). Set `warn` to tint the number amber. */
export const SecurityStats = ({ stats = [] } = {}) =>
  `<div class="sec-stats">${stats.map((s) => `<div class="${cx('card', s.warn && 'warn')}"><span class="sub">${esc(s.label)}</span><b>${esc(s.value)}</b><small class="sub">${s.sub ?? ''}</small></div>`).join('')}</div>`;

/** Active sessions list (.sec-sessions). Risky sessions get a red row and reason. */
export const SessionList = ({ sessions = [] } = {}) =>
  `<ul class="sec-sessions">${sessions.map((s) => `<li class="${s.risk ? 'risky' : ''}">${icon(s.device === 'phone' ? 'phone' : 'monitor')}<div class="sec-s-main"><b>${esc(s.browser)}${s.current ? ' <span class="badge tone-green" style="height:18px">This device</span>' : ''}</b><span class="sub">${esc(s.where)} · ${esc(s.when)}</span>${s.risk ? `<span class="sec-s-risk">${icon('alert')}${esc(s.risk)}</span>` : ''}</div>${s.current ? '' : '<button class="btn btn-sm">Sign out</button>'}</li>`).join('')}</ul>`;

/** Neutral explanatory note (.sec-note). */
export const SecurityNote = ({ text } = {}) => `<div class="sec-note">${icon('shield')}<span>${esc(text)}</span></div>`;

/**
 * Account status card used on a user page (.acct-*): current state, facts, actions,
 * and a separated danger zone.
 */
export const AccountStatusCard = ({ status = { label: 'Active', tone: 'green' }, help, facts = [], actions = [], danger } = {}) =>
  `<div class="card pad"><div class="aside-h">Account</div><div class="acct-now"><span class="badge dot tone-${status.tone}">${esc(status.label)}</span></div>${help ? `<p class="sub acct-help">${esc(help)}</p>` : ''}${facts.length ? `<dl class="sec-dl acct-dl">${dlRows(facts.map(([k, v]) => [k, esc(v)]))}</dl>` : ''}<div class="acct-btns">${actions.map((a) => `<button class="btn btn-sm">${icon(a.icon)}${esc(a.label)}</button>`).join('')}</div>${danger ? `<div class="acct-danger"><button class="btn btn-danger btn-sm">${icon('ban')}${esc(danger)}</button></div>` : ''}</div>`;

/** Bulleted consequences list (.acct-list), e.g. inside a ban dialog. */
export const ConsequenceList = ({ items = [] } = {}) =>
  `<ul class="acct-list">${items.map((i) => `<li>${icon(i.icon)}<span><b>${esc(i.title)}</b> ${esc(i.body)}</span></li>`).join('')}</ul>`;
