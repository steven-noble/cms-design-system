import { AudienceSummary, MailPreview, NotificationPreview } from './Announcements.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Card } from '../../components/Card/Card.js';
import { Field, Fields } from '../../components/Field/Field.js';
import { Input, Select } from '../../components/Input/Input.js';
import { RadioGroup } from '../../components/Choice/Choice.js';
import { RichTextEditor } from '../../patterns/RichTextEditor/RichTextEditor.js';
import { Button } from '../../components/Button/Button.js';

const people = ['Finn Owens', 'Ben Brooks', 'Olive Hart', 'Isla Silva', 'Grace Jensen', 'Uma Reid', 'Jonah Jensen', 'Maya Hart'];
const checks = (opts, on) => `<div class="radios">${opts.map((o) => `<label class="radio"><input type="checkbox"${on.includes(o) ? ' checked' : ''}>${o}</label>`).join('')}</div>`;

export default { title: 'Screens/Announcements', tags: ['autodocs'] };

export const Compose = {
  render: () => `${PageHeader({ title: 'New announcement', actions: Button({ label: 'Send test', iconLeft: 'mail' }) + Button({ label: 'Save draft' }) + Button({ label: 'Send now', iconLeft: 'send', variant: 'primary' }) }).replace('</h1>', '</h1><p class="pe-sub"><span class="badge dot tone-amber">Draft</span><span class="save-state">Not saved yet</span></p>')}
  <div class="edit"><div class="set-main">
    ${Card({ title: 'Message', body: Fields([Field({ label: 'Internal name', required: true, half: true, control: Input({ placeholder: 'Only your team sees this' }) }), Field({ label: 'Channel', half: true, control: RadioGroup({ name: 'ch', options: ['Email', 'In-app', 'Both'], value: 'Email' }) }), Field({ label: 'Subject', control: Input({ placeholder: 'Email subject, or the notification title' }) }), Field({ label: 'Message', control: RichTextEditor({}) })]) })}
    ${Card({ title: 'Audience', sub: 'Who receives it. Banned and deactivated users are always left out.', body: Fields([Field({ label: 'Roles', control: checks(['Buyer', 'Seller', 'Editor', 'Admin'], ['Buyer', 'Seller']), help: 'Leave all unticked to include every role.' }), Field({ label: 'Joined', half: true, control: Select({ options: ['Any time', 'Last 30 days'] }) }), Field({ label: 'Activity', half: true, control: Select({ options: ['Any', 'Active in last 30 days'] }) })]) })}
  </div><aside class="edit-aside">${AudienceSummary({ people, more: 11 })}${Card({ title: 'Preview', action: '<span class="sub">Email</span>', body: MailPreview({}) })}</aside></div>`,
};
export const Audience = { render: AudienceSummary, args: { count: 19, people, more: 11 }, decorators: [(s) => `<div style="width:300px">${s()}</div>`] };
export const Email = { render: MailPreview, args: { subject: 'Instant booking is here', body: '<p>Hi Ada,</p><p>Guests can now book selected spaces without waiting for you to accept.</p>' }, decorators: [(s) => `<div style="width:340px">${s()}</div>`] };
export const InApp = { render: NotificationPreview, args: {}, decorators: [(s) => `<div style="width:360px">${s()}</div>`] };
