import { SwitchTypePicker, SwitchState, RolloutSlider, ReachSummary, PersonCheck, CodeSnippet, StaleCallout } from './FeatureSwitches.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Card } from '../../components/Card/Card.js';
import { Field, Fields } from '../../components/Field/Field.js';
import { Input, Textarea } from '../../components/Input/Input.js';
import { Switch } from '../../components/Switch/Switch.js';
import { Badge } from '../../components/Badge/Badge.js';
import { Button } from '../../components/Button/Button.js';

const code = `import { isOn } from '@/lib/switches'

if (await isOn('instant-booking', user)) {
  // new behaviour
}`;
const roles = [['Buyers', '5 of 13'], ['Sellers', '0 of 10'], ['Editors', '0 of 10']];
const checks = (opts, on) => `<div class="radios">${opts.map((o) => `<label class="radio"><input type="checkbox"${on.includes(o) ? ' checked' : ''}>${o}</label>`).join('')}</div>`;

export default { title: 'Screens/Feature Switches', tags: ['autodocs'] };

export const Editor = {
  render: () => `${PageHeader({ title: 'Instant booking', actions: Button({ label: 'Delete', iconLeft: 'trash', variant: 'danger' }) + Button({ label: 'Save', variant: 'primary' }) })}
  <div class="edit"><div class="set-main">
    ${Card({ title: 'Details', body: Fields([
      Field({ label: 'Name', required: true, half: true, control: Input({ value: 'Instant booking' }) }),
      Field({ label: 'Key', required: true, half: true, control: '<input class="input mono" value="instant-booking" readonly>', help: 'Used in your code, so it can’t be changed.' }),
      Field({ label: 'What it does', control: Textarea({ rows: 3, value: 'Guests can book without waiting for the host to accept.' }) }),
      Field({ label: 'Type', control: SwitchTypePicker({}) }),
    ]) })}
    ${Card({ title: 'Who gets it', sub: 'Changes apply as soon as you save. No deploy needed.', body: `<div class="fields"><div class="field">${SwitchState({})}<p class="help">People listed by email always get it. Then a share of the roles you pick.</p></div><div class="ff-some">${Field({ label: 'Roles', control: checks(['Buyer', 'Seller', 'Editor', 'Admin'], ['Buyer']), help: 'Leave all unticked to include every role.' })}${RolloutSlider({ value: 25 })}${Field({ label: 'Always include these people', control: '<textarea class="input mono" rows="3">amara.ibrahim@example.com\nmaya.silva@example.com</textarea>', help: '2 of 2 match an account.' })}</div></div>` })}
  </div><aside class="edit-aside">${ReachSummary({ roles })}${PersonCheck({})}${CodeSnippet({ code })}</aside></div>`,
};
export const TypePicker = { render: SwitchTypePicker, args: { value: 'Experiment' } };
export const State = { render: SwitchState, args: { value: 'Some people' }, argTypes: { value: { control: 'inline-radio', options: ['Off', 'Some people', 'Everyone'] } } };
export const Rollout = { render: RolloutSlider, args: { value: 25 }, decorators: [(s) => `<div style="max-width:480px">${s()}</div>`] };
export const Reach = { render: ReachSummary, args: { roles }, decorators: [(s) => `<div style="width:300px">${s()}</div>`] };
export const Check = { render: PersonCheck, args: { gets: true }, decorators: [(s) => `<div style="width:300px">${s()}</div>`] };
export const Code = { render: CodeSnippet, args: { code }, decorators: [(s) => `<div style="width:340px">${s()}</div>`] };
export const Callout = { render: StaleCallout, args: {} };
export const ListRow = {
  render: () => `<div class="card"><div class="table-wrap"><table><thead><tr><th></th><th>Switch</th><th>Type</th><th>Who gets it</th><th class="num">People</th></tr></thead><tbody>${[
    [true, true, 'AI listing descriptions', 'ai-descriptions', 'Experiment', 'amber', '50% of sellers', 6, false],
    [true, false, 'Guest reviews', 'guest-reviews', 'Release', 'blue', 'Everyone', 42, true],
    [false, false, 'Pause sign-ups', 'pause-signups', 'Operational', 'red', 'Nobody', 0, false],
  ].map(([on, part, n, k, t, tone, who, ppl, stale]) => `<tr><td>${Switch({ checked: on, partial: part, label: n })}</td><td><div class="strong">${n}${stale ? '<span class="badge tone-amber ff-stale">Ready to remove</span>' : ''}</div><div class="sub mono">${k}</div></td><td>${Badge({ label: t, tone })}</td><td>${who}</td><td class="num">${ppl}</td></tr>`).join('')}</tbody></table></div></div>`,
};
