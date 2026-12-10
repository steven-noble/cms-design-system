import { esc, cx, placeholderImg, uid } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Badge } from '../../components/Badge/Badge.js';

/** Queue sidebar list (.q-list). items: { title, sub } */
export const QueueList = ({ items = [], active = 0 } = {}) =>
  `<div class="card q-list"><ol>${items.map((i, n) => `<li><button class="${cx('q-li', n === active && 'on')}"><span class="strong">${esc(i.title)}</span><span class="sub">${esc(i.sub)}</span></button></li>`).join('')}</ol></div>`;

/** Linked record preview (.q-target). */
export const QueueTarget = ({ title, sub, badges = [] } = {}) =>
  `<a class="q-target" href="#"><img src="${placeholderImg(title)}" alt=""><div><div class="strong">${esc(title)}</div><div class="sub">${esc(sub)}</div>${badges.length ? `<div class="badges">${badges.map(Badge).join('')}</div>` : ''}</div></a>`;

/** One report under review (.q-item) with keyboard-driven actions (.q-actions). */
export const QueueItem = ({ id = uid('qn'), ref = 'Report #3020 · 2 mo ago', reason = 'Inaccurate', status = { label: 'Open', tone: 'blue' }, quote, reporter = 'Finn Owens', reportedOn = '31 Jul 2026', target, ownerNote } = {}) =>
  `<div class="card q-item">
    <div class="card-h"><div><div class="sub">${esc(ref)}</div><h2 class="q-title">${esc(reason)}</h2></div>${Badge(status)}</div>
    <div class="pad q-body">
      <div><div class="aside-h">What the reporter said</div><blockquote class="q-quote">${esc(quote)}</blockquote><div class="sub"><a href="#">${esc(reporter)}</a> · ${esc(reportedOn)}</div></div>
      <div><div class="aside-h">Reported listing</div>${QueueTarget(target)}${ownerNote ? `<p class="sub" style="margin:8px 0 0">${esc(ownerNote)}</p>` : ''}</div>
      <div class="field"><label for="${id}">Moderator note</label><textarea class="input" id="${id}" rows="2" placeholder="Optional. Saved with your decision."></textarea></div>
    </div>
    <div class="q-actions">
      <button class="btn">Skip<kbd>S</kbd></button>
      <button class="btn">${icon('eye')}Mark reviewing<kbd>V</kbd></button>
      <span class="spacer"></span>
      <button class="btn">${icon('check')}Keep listing<kbd>D</kbd></button>
      <button class="btn btn-danger-solid">${icon('trash')}Remove listing<kbd>R</kbd></button>
    </div>
  </div>`;

/** Two-column queue layout (.queue). */
export const ModerationQueue = ({ items = [], active = 0, item } = {}) => `<div class="queue">${QueueList({ items, active })}${QueueItem(item)}</div>`;
