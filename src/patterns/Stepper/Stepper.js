import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/** Workflow stepper (.wf-steps). steps: { label, sub?, state: 'done'|'now'|'todo'|'skipped' } */
export const Stepper = ({ steps = [] } = {}) =>
  `<div class="card wf-card"><ol class="wf-steps" style="grid-template-columns:repeat(${steps.length},minmax(0,1fr))">${steps
    .map((s, i) => `<li class="${cx('wf-step', s.state !== 'todo' && s.state)}"><span class="wf-dot">${s.state === 'done' ? icon('check') : i + 1}</span><span class="wf-l"><b>${esc(s.label)}</b>${s.sub ? `<small>${esc(s.sub)}</small>` : ''}</span></li>`)
    .join('')}</ol></div>`;
