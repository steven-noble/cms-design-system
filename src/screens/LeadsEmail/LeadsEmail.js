import { esc, cx, uid } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Badge } from '../../components/Badge/Badge.js';

/** Recipient chips input (.em-to / .em-chip). Invalid addresses get `bad`. */
export const RecipientInput = ({ recipients = [], id = uid('to'), label } = {}) =>
  `<div class="em-to">${recipients.map((r) => `<span class="${cx('em-chip', r.bad && 'bad')}">${esc(r.email)}<button aria-label="Remove ${esc(r.email)}">${icon('x')}</button></span>`).join('')}<input id="${id}" placeholder="Add an email…"${label ? ` aria-label="${esc(label)}"` : ''}></div>`;

/** Merge-field chips (.em-mf). */
export const MergeFields = ({ fields = ['first_name', 'venue', 'town', 'link'] } = {}) =>
  `<div class="em-mf">${fields.map((f) => `<button class="chip">{${esc(f)}}</button>`).join('')}</div>`;

/** Rendered email (.em-h / .em-subj / .em-b). `mini` renders the compact preview frame. */
export const EmailView = ({ from = 'Steven Noble <steven@example.com>', to = 'Finn Lopez <finn@theoldchapel.co.uk>', subject = '', body = '', mini = false, warnings = [] } = {}) =>
  `<div class="${mini ? 'em-mini' : 'card em-view'}"><div class="em-h"><div><span class="sub">From</span>${esc(from)}</div><div><span class="sub">To</span>${esc(to)}</div><div class="em-subj">${esc(subject)}</div></div><div class="em-b">${esc(body)}</div></div>${warnings.map((w) => `<p class="${cx('em-w', w.muted && 'muted')}">${icon(w.muted ? 'help' : 'alert')}${esc(w.text)}</p>`).join('')}`;

/** Delivery events list (.em-ev). */
export const EmailEvents = ({ events = [] } = {}) =>
  `<ol class="em-ev">${events.map((e) => `<li>${Badge({ label: e.label, tone: e.tone })}<span class="sub">${esc(e.when)}</span>${e.detail ? `<span>${esc(e.detail)}</span>` : ''}</li>`).join('')}</ol>`;

/** Compose dialog body: form on the left, live preview on the right (.em-body / .em-pv). */
export const ComposeEmail = ({ recipients = [], subject = '', body = '', preview, id = uid('em') } = {}) =>
  `<dialog open class="em-dlg" style="position:relative;inset:auto;margin:0"><div class="dlg-head"><h3>Email ${recipients.length} lead${recipients.length === 1 ? '' : 's'}</h3><button class="btn btn-ghost btn-sm icon-btn" aria-label="Close">${icon('x')}</button></div>
    <div class="em-body"><div class="pad"><div class="fields">
      <div class="field"><label for="${id}-to">To</label>${RecipientInput({ recipients, id: `${id}-to` })}</div>
      <div class="field"><label for="${id}-t">Template</label><select class="input select em-at" id="${id}-t"><option>Venue intro</option><option>Follow-up</option></select></div>
      <div class="field"><label for="${id}-s">Subject</label><input class="input" id="${id}-s" value="${esc(subject)}"></div>
      <div class="field"><div class="lbl-row"><label for="${id}-m">Message</label>${MergeFields({})}</div><textarea class="input" id="${id}-m" rows="9">${esc(body)}</textarea></div>
    </div></div>
    <div class="em-pv"><div class="aside-h">Preview for <button class="linkbtn on">Finn</button><button class="linkbtn">Ada</button></div>${EmailView({ ...preview, mini: true })}</div></div>
    <div class="dlg-foot"><span class="sub">Sends from steven@example.com</span><span class="spacer"></span><button class="btn">Cancel</button><button class="btn btn-primary">${icon('send')}Send</button></div></dialog>`;

/** Lead source pill (.ld-src). */
export const LeadSource = ({ source = 'Google Maps' } = {}) => `<span class="sub ld-src">${esc(source)}</span>`;
