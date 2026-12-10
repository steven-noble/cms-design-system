import { esc, initials } from '../../lib/html.js';

/** Recipient count with avatar strip (.aud-n / .aud-av). */
export const AudienceSummary = ({ count = 19, sub = 'people match · Buyers, Sellers · active', people = [], more = 0 } = {}) =>
  `<div class="card pad"><div class="aside-h">Recipients</div><div><div class="aud-n">${count}</div><div class="sub">${esc(sub)}</div><div class="aud-av">${people.map((p) => `<span class="avatar xs" title="${esc(p)}">${esc(initials(p))}</span>`).join('')}${more ? `<span class="sub">+${more}</span>` : ''}</div></div></div>`;

/** Email preview (.mail). */
export const MailPreview = ({ from = 'Site name', address = 'hello@example.com', subject = 'Subject line', body = '<p class="sub">Your message appears here.</p>' } = {}) =>
  `<div class="mail"><div class="mail-h"><div><b>${esc(from)}</b> <span class="sub">&lt;${esc(address)}&gt;</span></div><div class="mail-s">${esc(subject)}</div></div><div class="mail-b prose">${body}</div></div>`;

/** In-app notification preview (.notif). */
export const NotificationPreview = ({ title = 'New: instant booking', body = 'Guests can now book selected spaces without waiting.', when = 'now' } = {}) =>
  `<div class="notif"><span class="mark" aria-hidden="true"></span><div><b>${esc(title)}</b><div class="sub">${esc(body)}</div></div><span class="sub" style="margin-left:auto">${esc(when)}</span></div>`;
