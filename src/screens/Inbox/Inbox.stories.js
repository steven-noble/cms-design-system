import { Inbox, InboxItem, InboxThread, InboxCompose } from './Inbox.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Select } from '../../components/Input/Input.js';

const list = {
  activeTab: 'Inbox',
  tabs: [{ label: 'Inbox', count: 16 }, { label: 'Mine', count: 6 }, { label: 'Replied', count: 6 }, { label: 'Archived', count: 4 }, { label: 'All', count: 26 }],
  items: [
    { name: 'Kira Evans', when: '12h ago', form: 'Contact', snippet: 'Do you have a list of accessible venues? I use a wheelchair and need step-free access.', on: true },
    { name: 'Vik Patel', when: '4h ago', form: 'Contact', snippet: 'Is there a discount for charities booking regularly?', unread: true },
    { name: 'Hugo Novak', when: '10h ago', form: 'Interest registration', snippet: 'I organise monthly craft meetups and would love more options here.', unread: true },
  ],
};
const view = {
  fields: [['Topic', 'Other']],
  message: 'Do you have a list of accessible venues? I use a wheelchair and need step-free access.',
  thread: [
    { from: 'Ben Hart', when: '2h ago', body: 'Checking with the venues team, will reply today.', note: true },
    { from: 'Steven Noble', when: '1h ago', body: 'Hi Kira, yes. Use the “Step-free access” filter on search and every result is checked by us.' },
  ],
};

export default { title: 'Screens/Inbox', tags: ['autodocs'] };

export const Screen = {
  render: (a) => PageHeader({ title: 'Inbox', description: '4 new · 12 open', actions: Select({ options: ['All forms', 'Contact', 'Interest registration'], label: 'Form' }) }) + Inbox(a),
  args: { list, view },
};
export const Item = { render: (a) => `<ul style="list-style:none;margin:0;padding:6px">${InboxItem(a)}</ul>`, args: list.items[1], decorators: [(s) => `<div class="card" style="width:340px">${s()}</div>`] };
export const Thread = { render: InboxThread, args: { entries: view.thread }, decorators: [(s) => `<div style="max-width:600px">${s()}</div>`] };
export const Compose = { render: InboxCompose, args: { to: 'Kira', mode: 'Reply' }, argTypes: { mode: { control: 'inline-radio', options: ['Reply', 'Internal note'] } }, decorators: [(s) => `<div class="card" style="max-width:600px;overflow:hidden">${s()}</div>`] };
