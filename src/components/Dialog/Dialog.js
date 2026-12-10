import { esc } from '../../lib/html.js';
import { Button } from '../Button/Button.js';
import { icon } from '../../lib/icons.js';

/** Confirmation dialog (.dlg). Rendered with `open` so it shows inline in stories. */
export const ConfirmDialog = ({ title = 'Delete this page?', body = 'This can’t be undone.', confirm = 'Delete', danger = true } = {}) =>
  `<dialog open style="position:relative;inset:auto;margin:0"><form method="dialog" class="dlg"><h3>${esc(title)}</h3><p>${esc(body)}</p><div class="dlg-actions">${Button({ label: 'Cancel' })}${Button({ label: confirm, variant: danger ? 'danger-solid' : 'primary' })}</div></form></dialog>`;

/** Larger dialog with header / body / footer (.dlg-head / .dlg-foot). */
export const PanelDialog = ({ title = 'Invite people', body = '', primary = 'Send invite', width = 'invite-dlg' } = {}) =>
  `<dialog open class="${width}" style="position:relative;inset:auto;margin:0"><div class="dlg-head"><h3>${esc(title)}</h3>${Button({ variant: 'ghost', size: 'sm', iconOnly: true, iconLeft: 'x', label: 'Close' })}</div><div class="pad">${body}</div><div class="dlg-foot"><span class="spacer"></span>${Button({ label: 'Cancel' })}${Button({ label: primary, variant: 'primary' })}</div></dialog>`;

/** Command palette (.palette). */
export const CommandPalette = ({ query = '', groups = [] } = {}) =>
  `<dialog open class="palette" style="position:relative;inset:auto;margin:0"><div class="pal-input">${icon('search')}<input placeholder="Jump to a page or record…" aria-label="Jump to a page or record" value="${esc(query)}"><kbd>esc</kbd></div><ul class="pal-list">${groups
    .map((g) => `<li class="grp">${esc(g.title)}</li>${g.items.map((it, i) => `<li><button class="${it.on ? 'on' : ''}">${it.icon || ''}${esc(it.label)}${it.hint ? `<span class="hint">${esc(it.hint)}</span>` : ''}</button></li>`).join('')}`)
    .join('')}</ul></dialog>`;
