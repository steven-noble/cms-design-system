import { esc } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Avatar } from '../../components/Avatar/Avatar.js';

/** Activity/history timeline (.timeline) with optional field diffs. */
export const Timeline = ({ events = [] } = {}) =>
  `<ol class="timeline">${events
    .map((e) => `<li>${Avatar({ name: e.actor, size: 'xs' })}<div class="ev"><div class="ev-line"><b>${esc(e.actor)}</b> ${esc(e.action)} <span class="sub">· ${esc(e.when)}</span></div>${
      e.changes?.length ? `<ul class="diff">${e.changes.map((c) => `<li><span>${esc(c.field)}</span><del>${esc(c.from)}</del>${icon('arrow')}<ins>${esc(c.to)}</ins></li>`).join('')}</ul>` : ''
    }</div></li>`)
    .join('')}</ol>`;

/** Saved versions list (.versions). */
export const Versions = ({ versions = [] } = {}) =>
  `<ul class="versions">${versions.map((v) => `<li><div><b>${esc(v.label)}</b>${v.current ? '<span class="badge tone-green">Live</span>' : ''}<div class="sub">${esc(v.meta)}</div></div><button class="btn btn-sm">Restore</button></li>`).join('')}</ul>`;
