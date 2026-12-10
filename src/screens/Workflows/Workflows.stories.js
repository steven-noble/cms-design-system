import { WorkflowCard, StageMove, RefundDialog } from './Workflows.js';
import { Board } from '../../patterns/Board/Board.js';
import { RecordHeader } from '../../patterns/RecordHeader/RecordHeader.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Card } from '../../components/Card/Card.js';
import { Button } from '../../components/Button/Button.js';
import { SearchInput } from '../../components/Input/Input.js';
import { Avatar } from '../../components/Avatar/Avatar.js';

const steps = [{ label: 'Requested', when: '30 Sept, 16:00', state: 'done' }, { label: 'Confirmed', when: '1 Oct, 02:00', state: 'now' }, { label: 'Completed', state: 'todo' }];

export default { title: 'Screens/Workflows', tags: ['autodocs'] };

export const BookingsBoard = {
  render: () => `${PageHeader({ title: 'Bookings', description: '72 bookings · £18,240', actions: SearchInput({ placeholder: 'Find a booking…' }).replace('class="search"', 'class="search board-search"') + Button({ label: 'Table', iconLeft: 'list' }) })}${Board({ columns: [
    { label: 'Requested', tone: 'blue', sub: '2 · £840', cards: [{ title: 'Studio 4 · Ada L.', amount: '£420', next: 'Reply within 4h', flag: true }, { title: 'Loft · Grace H.', amount: '£420', next: 'Reply within 22h' }] },
    { label: 'Confirmed', tone: 'amber', sub: '1 · £1,200', cards: [{ title: 'Hall · Alan T.', amount: '£1,200', next: 'Starts in 19 days' }] },
    { label: 'Completed', tone: 'green', sub: '0', cards: [] },
    { label: 'Closed', tone: 'grey', collapsed: true, cards: [{}, {}, {}] },
  ] })}`,
};
export const BookingDetail = {
  render: () => `${RecordHeader({ name: 'Riverside Hall · 3 hrs', sub: 'Grace Jensen · Sat 19 Oct, 10:00–13:00', badges: [{ label: 'Confirmed', tone: 'amber' }], iconName: 'calendar', actions: Button({ label: 'Mark completed', variant: 'primary' }) + Button({ label: 'Cancel', variant: 'danger' }) })}
    ${WorkflowCard({ steps, desc: 'Paid. The money is held until the booking is over.', next: 'Starts in 19 days' })}
    ${Card({ title: 'History', padded: false, body: `<ol class="timeline wf-tl"><li>${Avatar({ name: 'Finn Owens', size: 'xs' })}<div class="ev"><div class="ev-line"><b>Finn Owens</b> confirmed <span class="sub">· 1 Oct</span></div>${StageMove({ from: 'Requested', to: 'Confirmed', toTone: 'amber', note: 'Confirmed by the host from the app.' })}</div></li></ol>` })}`,
};
export const StageCard = { render: WorkflowCard, args: { steps, desc: 'Paid. The money is held until the booking is over.', next: 'Starts in 19 days' } };
export const Overdue = { render: WorkflowCard, args: { steps: [{ label: 'Requested', when: '30 Sept', state: 'now' }, { label: 'Confirmed', state: 'todo' }, { label: 'Completed', state: 'todo' }], next: 'Host hasn’t replied for 26 hours', nextTone: 'red', branch: { tone: 'amber', title: 'Auto-cancels in 22 hours', body: 'if the host doesn’t reply. The guest is refunded in full.' } } };
export const Refund = { render: RefundDialog, args: {} };
