import { Conversations, Message, ConversationSide } from './Conversations.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Select } from '../../components/Input/Input.js';
import { Button } from '../../components/Button/Button.js';

const messages = [
  { from: 'Ben Silva', role: 'Guest', time: '13:00', side: 'g', body: 'Hi, could I come and see the space before booking?' },
  { from: 'Finn Owens', role: 'Host', time: '14:40', side: 'h', body: 'Of course. Easiest thing is to give me a ring on 07723 418 562 and we can sort a time.', hit: '07723 418 562' },
  { from: 'Ben Silva', role: 'Guest', time: '15:53', side: 'g', body: 'Great, I’ll call you tomorrow morning.' },
];
const side = {
  why: [{ icon: 'phone', label: 'Phone number', detail: '1 message from Finn' }],
  people: [{ name: 'Ben Silva', role: 'Guest', meta: 'Joined 11 Jun 2026 · Read just now' }, { name: 'Finn Owens', role: 'Host', meta: 'Joined 22 Apr 2026 · Read 3h ago' }],
  history: [{ actor: 'Steven Noble', action: 'opened', when: 'just now' }],
};
const list = {
  activeTab: 'Needs review',
  tabs: [{ label: 'Needs review', count: 9 }, { label: 'Reported', count: 3 }, { label: 'Locked', count: 1 }, { label: 'All', count: 40 }],
  items: [
    { a: 'Ben Silva', b: 'Finn Owens', when: '2h ago', listing: 'Sunny Rehearsal Space · Enquiry', snippet: 'Ben: Great, I’ll call you tomorrow morning.', flags: [{ icon: 'phone', label: 'Phone' }], on: true, unread: true },
    { a: 'Zara Novak', b: 'Grace Jensen', when: '3h ago', listing: 'Compact Gallery · Enquiry', snippet: 'Zara: Fair enough. My number is 07911 204 377 if you change your mind.', flags: [{ icon: 'reply', label: 'Other app' }, { icon: 'phone', label: 'Phone' }], unread: true },
  ],
};

export default { title: 'Screens/Conversations', tags: ['autodocs'] };

export const Screen = {
  render: (a) => PageHeader({ title: 'Conversations', description: '9 need review · 40 conversations', actions: Select({ options: ['All flags', 'Phone number', 'Email address'], label: 'Flag type' }) + Button({ label: 'Detection rules', iconLeft: 'settings' }) }).replace('class="ph"', 'class="ph cv-ph"') + Conversations(a),
  args: { list, view: { messages, side } },
};
export const FlaggedMessage = { render: (a) => `<ol class="cv-thread">${Message(a)}</ol>`, args: messages[1], decorators: [(s) => `<div class="cv" style="max-width:640px">${s()}</div>`] };
export const SidePanel = { render: ConversationSide, args: side, decorators: [(s) => `<div class="card cv" style="max-width:320px">${s()}</div>`] };
