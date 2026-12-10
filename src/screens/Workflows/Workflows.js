import { esc } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Badge } from '../../components/Badge/Badge.js';

/** Stage card with stepper, description and what happens next (.wf-card). */
export const WorkflowCard = ({ steps = [], desc, next, nextTone, branch } = {}) =>
  `<div class="card wf-card"><ol class="wf-steps" style="grid-template-columns:repeat(${steps.length},minmax(0,1fr))">${steps
    .map((s, i) => `<li class="wf-step ${s.state === 'todo' ? '' : s.state}"><span class="wf-dot">${s.state === 'done' ? icon('check') : i + 1}</span><span class="wf-l"><b>${esc(s.label)}</b><small>${esc(s.when ?? '')}</small></span></li>`)
    .join('')}</ol>${desc ? `<p class="wf-desc">${esc(desc)}</p>` : ''}${branch ? `<div class="wf-branch tone-${branch.tone}">${icon('alert')}<span><b>${esc(branch.title)}</b> ${esc(branch.body)}</span></div>` : ''}${next ? `<div class="wf-next ${nextTone ? `t-${nextTone}` : ''}">${icon('clock')}<span>${esc(next)}</span></div>` : ''}</div>`;

/** Stage change line used in the history timeline (.wf-move). */
export const StageMove = ({ from, to, fromTone = 'blue', toTone = 'green', note } = {}) =>
  `<div class="wf-move">${Badge({ label: from, tone: fromTone })}${icon('arrow')}${Badge({ label: to, tone: toTone })}</div>${note ? `<p class="wf-note">${esc(note)}</p>` : ''}`;

/** Action dialog summary (.wf-dlg-sum) and refund options (.refund-opts). */
export const RefundDialog = ({ title = 'Cancel and refund', booking = 'Riverside Hall · 3 hrs', guest = 'Grace Jensen', amount = '£885.00', from = 'Confirmed', to = 'Cancelled' } = {}) =>
  `<dialog open style="position:relative;inset:auto;margin:0;width:min(480px,100%)"><div class="dlg"><h3>${esc(title)}</h3><div class="wf-dlg-sum"><b>${esc(booking)}</b><span class="sub">${esc(guest)} · ${esc(amount)}</span><div class="wf-dlg-move">${Badge({ label: from, tone: 'blue' })}${icon('arrow')}${Badge({ label: to, tone: 'grey' })}</div></div>
    <div class="field" style="margin-top:16px"><span class="strong" id="rf-l">Refund</span><div class="refund-opts" role="radiogroup" aria-labelledby="rf-l"><label class="radio"><input type="radio" name="rf" checked>Full refund<span class="sub" style="margin-left:auto">${esc(amount)}</span></label><label class="radio"><input type="radio" name="rf">Part refund<span class="wf-amt"><span class="input-affix"><span>£</span><input class="input" value="400.00" aria-label="Refund amount"></span></span></label><label class="radio"><input type="radio" name="rf">No refund</label></div></div>
    <label class="radio wf-notify" style="margin:12px 0 20px"><input type="checkbox" checked>Email ${esc(guest.split(' ')[0])} and the host</label>
    <div class="dlg-actions"><button class="btn">Back</button><button class="btn btn-danger-solid">Cancel booking</button></div></div></dialog>`;
