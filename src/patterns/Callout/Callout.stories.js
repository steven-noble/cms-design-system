import { Callout } from './Callout.js';
import { Button } from '../../components/Button/Button.js';

export default { title: 'Patterns/Callout', tags: ['autodocs'], render: Callout, argTypes: { kind: { control: 'inline-radio', options: ['warning', 'info', 'view-only', 'callout'] } } };

export const Warning = { args: { kind: 'warning', text: 'Changing the URL will break 14 links. We’ll add a redirect for you.' } };
export const Scheduled = { args: { kind: 'info', text: '<b>Scheduled</b> to publish on 2 Oct at 09:00.', action: Button({ size: 'sm', label: 'Change' }) } };
export const ViewOnly = { args: { kind: 'view-only', text: 'You’re viewing as an Editor. Some actions are hidden.' } };
export const FeatureCallout = { args: { kind: 'callout', text: 'This switch hasn’t changed in 90 days. Consider removing it from the code.' } };
