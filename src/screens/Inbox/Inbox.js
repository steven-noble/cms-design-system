import { esc, cx, dlRows } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Avatar } from '../../components/Avatar/Avatar.js';
import { Badge } from '../../components/Badge/Badge.js';
import { Chip } from '../../components/Chip/Chip.js';
import { SearchInput } from '../../components/Input/Input.js';
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.js';

/** One message in the list (.ib-item). */
export const InboxItem = ({ name, when, form, snippet, unread = false, on = false, extra = '' } = {}) =>
  `<li><button class="${cx('ib-item', unread && 'unread', on && 'on')}"><span class="ib-top"><b>${name}</b><span class="sub">${esc(when)}</span></span><span class="ib-form">${esc(form)}</span><span class="ib-snip">${esc(snippet)}</span>${extra}</button></li>`;

/** Left column: tabs, search and messages (.ib-list). */
export const InboxList = ({ tabs = [], activeTab, placeholder = 'Search messages…', items = [], renderItem = InboxItem } = {}) =>
  `<div class="ib-list"><div class="ib-tabs">${tabs.map((t) => Chip({ ...t, on: t.label === activeTab })).join('')}</div><div class="ib-search">${SearchInput({ placeholder })}</div><ul id="ibItems">${items.map(renderItem).join('')}</ul></div>`;

/** Thread entries (.ib-thread). Notes are internal and tinted amber. */
export const InboxThread = ({ entries = [] } = {}) =>
  `<ol class="ib-thread">${entries.map((e) => `<li class="${e.note ? 'note' : ''}"><div class="ib-t-h">${Avatar({ name: e.from, size: 'xs' })}<b>${esc(e.from)}</b><span class="sub">${e.note ? 'Internal note · ' : ''}${esc(e.when)}</span></div><div class="ib-t-b">${esc(e.body)}</div></li>`).join('')}</ol>`;

/** Reply / note composer (.ib-compose). */
export const InboxCompose = ({ to = 'Kira', mode = 'Reply', from = 'hello@example.com' } = {}) =>
  `<div class="ib-compose">${SegmentedControl({ ariaLabel: 'Compose', value: mode, items: [{ label: 'Reply', icon: 'reply' }, { label: 'Internal note', icon: 'pencil' }] })}<textarea class="input" rows="3" aria-label="${mode === 'Reply' ? `Reply to ${esc(to)}` : 'Internal note'}" placeholder="${mode === 'Reply' ? `Write a reply to ${esc(to)}…` : 'Only your team sees this'}"></textarea><div class="ib-send"><span class="sub">${mode === 'Reply' ? `Sends from ${esc(from)}` : 'Not sent to the customer'}</span><button class="btn btn-primary">${icon(mode === 'Reply' ? 'send' : 'check')}${mode === 'Reply' ? 'Send reply' : 'Add note'}</button></div></div>`;

/** Right column: the selected submission (.ib-view). */
export const InboxView = ({ name = 'Kira Evans', email = 'kira.evans@example.com', form = 'Contact', status = { label: 'Open', tone: 'blue' }, when = '30 Sept, 06:00 · 12h ago', fields = [], message = '', thread = [] } = {}) =>
  `<div class="ib-view"><div class="ib-head"><div class="dhead-main">${Avatar({ name })}<div><h2>${esc(name)}</h2><div class="sub"><a href="mailto:${esc(email)}">${esc(email)}</a></div></div></div><div class="ib-actions"><button class="btn btn-sm">${icon('user-plus')}Assign</button><button class="btn btn-sm">${icon('archive')}Archive<kbd>E</kbd></button><button class="btn btn-sm icon-btn" aria-label="More">${icon('more')}</button></div></div>
    <div class="ib-body"><div class="ib-meta">${Badge({ label: form, tone: 'grey', dot: false })}${Badge(status)}<span class="sub">${esc(when)}</span></div>${fields.length ? `<dl class="facts ib-fields">${dlRows(fields.map(([k, v]) => [k, esc(v)]))}</dl>` : ''}<div class="ib-msg">${esc(message)}</div>${thread.length ? InboxThread({ entries: thread }) : ''}</div>
    ${InboxCompose({ to: name.split(' ')[0] })}</div>`;

/** Split-pane inbox (.inbox). */
export const Inbox = ({ list, view } = {}) => `<div class="card inbox has-sel">${InboxList(list)}${InboxView(view)}</div>`;
