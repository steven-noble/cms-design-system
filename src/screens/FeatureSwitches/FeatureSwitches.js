import { esc, uid } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.js';

/** Switch type picker: three radio cards (.ff-types / .ff-type). */
export const SwitchTypePicker = ({ value = 'Release', types = [
  { title: 'Release', desc: 'A new feature being rolled out. Delete the switch once it’s on for everyone.' },
  { title: 'Experiment', desc: 'Shown to some people so you can compare results.' },
  { title: 'Operational', desc: 'A safety switch for emergencies, like pausing sign-ups.' },
] } = {}) =>
  `<div class="ff-types">${types.map((t) => `<label class="radio ff-type"><input type="radio" name="ffType"${t.title === value ? ' checked' : ''}><span><b>${esc(t.title)}</b><small>${esc(t.desc)}</small></span></label>`).join('')}</div>`;

/** Off / Some people / Everyone state control (.ff-state). */
export const SwitchState = ({ value = 'Some people' } = {}) =>
  SegmentedControl({ ariaLabel: 'State', value, items: [{ label: 'Off' }, { label: 'Some people' }, { label: 'Everyone' }] }).replace('class="seg"', 'class="seg ff-state"');

/** Percentage rollout slider with tick labels (.ff-range / .ff-ticks). Updates its counter live. */
export const RolloutSlider = ({ value = 25, id = uid('ro') } = {}) =>
  `<div class="field"><div class="lbl-row"><label for="${id}">Rollout</label><span class="ctr" aria-hidden="true">${value}%</span></div><input type="range" id="${id}" aria-describedby="${id}-h" class="ff-range" min="0" max="100" step="5" value="${value}" oninput="this.previousElementSibling.lastElementChild.textContent=this.value+'%'"><div class="ff-ticks"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div><p class="help" id="${id}-h">The same people stay in as you increase it, so nobody flips back and forth.</p></div>`;

/** Reach summary with progress bar and per-role breakdown (.ff-bar / .ff-roles). */
export const ReachSummary = ({ count = 7, of = 40, sub = '25% of buyers + 2 named people', roles = [] } = {}) =>
  `<div class="card pad"><div class="aside-h">Who gets it</div><div><div class="aud-n">${count}<span class="ff-of"> of ${of}</span></div><div class="sub">${esc(sub)}</div><div class="ff-bar"><i style="width:${((count / of) * 100).toFixed(1)}%"></i></div><ul class="ff-roles">${roles.map(([r, v]) => `<li><span>${esc(r)}</span><span class="sub">${esc(v)}</span></li>`).join('')}</ul></div></div>`;

/** “Check a person” result (.ff-check / .ff-res). */
export const PersonCheck = ({ people = ['Amara Ibrahim · Admin', 'Finn Owens · Seller'], gets = true, reason = 'They’re listed by email.' } = {}) =>
  `<div class="card pad"><div class="aside-h">Check a person</div><select class="input select" aria-label="Person">${people.map((p) => `<option>${esc(p)}</option>`).join('')}</select><div class="ff-check"><span class="ff-res${gets ? ' on' : ''}">${icon(gets ? 'check' : 'x')}${gets ? 'Gets it' : 'Doesn’t get it'}</span><span class="sub">${esc(reason)}</span></div></div>`;

/** Code snippet card (.ff-code). */
export const CodeSnippet = ({ title = 'In your code', code = '' } = {}) =>
  `<div class="card"><div class="card-h"><h2>${esc(title)}</h2><button class="btn btn-ghost btn-sm">${icon('copy')}Copy</button></div><pre class="ff-code">${esc(code)}</pre></div>`;

/** Amber notice (.ff-callout). */
export const StaleCallout = ({ text = 'This switch has been on for everyone for 30 days. Remove it from the code, then delete it here.' } = {}) =>
  `<div class="ff-callout">${icon('alert')}<span>${esc(text)}</span></div>`;
