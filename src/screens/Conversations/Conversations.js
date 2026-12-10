import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Avatar } from '../../components/Avatar/Avatar.js';
import { InboxList, InboxItem } from '../Inbox/Inbox.js';

/** Flag pill (.badge.tone-amber with icon). */
const flag = (f) => `<span class="badge tone-amber">${icon(f.icon)}${esc(f.label)}</span>`;

/** Conversation row: two people, the listing and any flags. */
export const ConversationItem = ({ a, b, when, listing, snippet, flags = [], unread, on } = {}) =>
  InboxItem({ name: `${esc(a)} <span class="cv-amp">&amp;</span> ${esc(b)}`, when, form: listing, snippet, unread, on, extra: flags.length ? `<span class="cv-tags">${flags.map(flag).join('')}</span>` : '' }).replace('class="ib-item', 'class="ib-item cv-item');

/**
 * One message (.cv-msg). side: 'g' guest (left) | 'h' host (right).
 * `hit` highlights flagged text inside the body, e.g. a phone number.
 */
export const Message = ({ from, role, time, side = 'g', body, hit, hitLabel = 'Phone number', flagIcon = 'phone' } = {}) => {
  const html = hit ? esc(body).replace(esc(hit), `<mark class="cv-hit" title="${esc(hitLabel)}">${esc(hit)}</mark>`) : esc(body);
  return `<li class="${cx('cv-msg', side, hit && 'flagged')}"><div class="cv-meta"><b>${esc(from)}</b><span class="sub">${esc(role)} · ${esc(time)}</span><button class="btn btn-ghost btn-sm icon-btn cv-mbtn" aria-label="Message options">${icon('more')}</button></div><div class="cv-bubble">${html}</div>${hit ? `<div class="cv-flags">${flag({ icon: flagIcon, label: hitLabel })}<button class="linkbtn">Not a problem</button></div>` : ''}</li>`;
};

export const ConversationThread = ({ day = 'Today', messages = [] } = {}) =>
  `<ol class="cv-thread"><li class="cv-day"><span>${esc(day)}</span></li>${messages.map(Message).join('')}</ol>`;

/** Side panel: why it was flagged, the people and history (.cv-side). */
export const ConversationSide = ({ why = [], people = [], history = [] } = {}) =>
  `<aside class="cv-side">
    <section><h4>Why it’s here</h4>${why.length ? `<ul class="cv-why">${why.map((w) => `<li>${icon(w.icon)}<span><b>${esc(w.label)}</b> · ${esc(w.detail)}</span></li>`).join('')}</ul>` : '<p class="sub">Nothing flagged.</p>'}</section>
    <section><h4>People</h4>${people.map((p) => `<div class="cv-person">${Avatar({ name: p.name })}<div class="cv-p-main"><div class="cv-p-name"><a href="#">${esc(p.name)}</a><span class="sub">${esc(p.role)}</span></div><div class="sub">${esc(p.meta)}</div></div></div>`).join('')}</section>
    <section><h4>History</h4><ol class="cv-hist">${history.map((h) => `<li>${Avatar({ name: h.actor, size: 'xs' })}<span><span><b>${esc(h.actor.split(' ')[0])}</b> ${esc(h.action)}</span><small>${esc(h.when)}</small></span></li>`).join('')}</ol></section>
  </aside>`;

/** Read-only conversation view (.ib-view inside .cv). */
export const ConversationView = ({ a = 'Ben Silva', b = 'Finn Owens', listing = 'Sunny Rehearsal Space', state = 'Enquiry, not booked', messages = [], side = {} } = {}) =>
  `<div class="ib-view"><div class="ib-head"><div class="dhead-main"><span class="cv-pair">${Avatar({ name: a })}${Avatar({ name: b })}</span><div><h2>${esc(a)} and ${esc(b)}</h2><div class="sub"><a href="#">${esc(listing)}</a> · ${esc(state)} · ${messages.length} messages</div></div></div><div class="ib-actions"><button class="btn btn-primary btn-sm">${icon('check')}Mark reviewed</button><button class="btn btn-sm">${icon('alert')}Warn</button><button class="btn btn-sm">${icon('ban')}Lock</button><button class="btn btn-sm icon-btn" aria-label="More">${icon('more')}</button></div></div>
    <div class="cv-main"><div class="cv-col">${ConversationThread({ messages })}<div class="cv-foot">${icon('eye')}<span>Private between ${esc(a.split(' ')[0])} and ${esc(b.split(' ')[0])}. Opening it is recorded in the activity log. You can’t post here, so use Warn to message one of them.</span></div></div>${ConversationSide(side)}</div></div>`;

export const Conversations = ({ list, view } = {}) =>
  `<div class="card inbox cv has-sel">${InboxList({ ...list, placeholder: 'Search names, listings, messages…', renderItem: ConversationItem })}${ConversationView(view)}</div>`;
