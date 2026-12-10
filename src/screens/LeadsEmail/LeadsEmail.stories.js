import { ComposeEmail, EmailView, EmailEvents, RecipientInput, MergeFields } from './LeadsEmail.js';
import { Card } from '../../components/Card/Card.js';
import { Stepper } from '../../patterns/Stepper/Stepper.js';
import { RecordHeader } from '../../patterns/RecordHeader/RecordHeader.js';
import { Timeline } from '../../patterns/Timeline/Timeline.js';
import { Button } from '../../components/Button/Button.js';

const body = 'Hi {first_name},\n\nI run a site that helps people find spaces to hire in {town}. {venue} looks like a great fit and listing is free for the first 3 months.\n\nWould you like me to set it up for you?\n\nSteven';
const preview = { subject: 'Listing The Old Chapel with us', body: body.replace('{first_name}', 'Finn').replace('{town}', 'Reading').replace('{venue}', 'The Old Chapel'), warnings: [{ text: 'Ada has no {venue} yet, so it would send blank.' }] };
const recipients = [{ email: 'finn@theoldchapel.co.uk' }, { email: 'ada@riversidehall' , bad: true }];

export default { title: 'Screens/Leads & Email', tags: ['autodocs'] };

export const LeadPage = {
  render: () => `${RecordHeader({ iconName: 'target', name: 'The Old Chapel', sub: 'Finn Lopez · Reading · from Google Maps', badges: [{ label: 'Contacted', tone: 'blue' }], actions: Button({ label: 'Email', iconLeft: 'mail', variant: 'primary' }) })}
    ${Stepper({ steps: [{ label: 'Found', sub: '12 Sep', state: 'done' }, { label: 'Contacted', sub: '14 Sep', state: 'now' }, { label: 'Interested', state: 'todo' }, { label: 'Listed', state: 'todo' }] })}
    <div class="ld-tl-actions">${Button({ size: 'sm', label: 'Add note', iconLeft: 'pencil' })}</div>
    ${Card({ title: 'Activity', padded: false, body: Timeline({ events: [{ actor: 'Steven Noble', action: 'sent “Venue intro”', when: '14 Sep' }, { actor: 'Steven Noble', action: 'added the lead', when: '12 Sep' }] }) })}`,
};
export const Compose = { render: ComposeEmail, args: { recipients, subject: 'Listing {venue} with us', body, preview } };
export const SentEmail = {
  render: (a) => EmailView(a) + Card({ title: 'Delivery', padded: false, body: EmailEvents({ events: [{ label: 'Sent', tone: 'grey', when: '14 Sep, 09:12' }, { label: 'Delivered', tone: 'green', when: '14 Sep, 09:12' }, { label: 'Opened', tone: 'blue', when: '14 Sep, 11:40', detail: 'iPhone · Mail' }] }) }),
  args: { ...preview, warnings: [] },
  decorators: [(s) => `<div style="max-width:640px">${s()}</div>`],
};
export const Recipients = { render: RecipientInput, args: { recipients, label: 'Recipients' }, decorators: [(s) => `<div style="max-width:480px">${s()}</div>`] };
export const Merge = { render: MergeFields, args: {} };
