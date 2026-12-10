import { ModerationQueue, QueueItem, QueueList, QueueTarget } from './ModerationQueue.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.js';

const item = {
  quote: 'It says there’s parking but there isn’t any nearby.',
  target: { title: 'Quiet Kitchen', sub: 'Wellness · £125 · by Grace Silva', badges: [{ label: 'Draft', tone: 'amber' }, { label: '1 other report', tone: 'amber', dot: false }] },
  ownerNote: 'Owner has 2 listings and 0 past removals.',
};
const items = [
  { title: 'Quiet Kitchen', sub: 'Inaccurate · 2 mo ago' },
  { title: 'Spacious Studio', sub: 'Suspected scam · 2 mo ago' },
  { title: 'Riverside Hall', sub: 'Offensive · 3 mo ago' },
  { title: 'Compact Gallery', sub: 'Inaccurate · 3 mo ago' },
];

export default { title: 'Screens/Moderation Queue', tags: ['autodocs'], parameters: { layout: 'padded' } };

export const Screen = {
  render: (a) => PageHeader({ title: 'Review queue', description: '1 of 11 · oldest first', actions: SegmentedControl({ ariaLabel: 'Show', value: 'Open', items: [{ label: 'Open', count: 11 }, { label: 'Reviewing', count: 3 }, { label: 'All unresolved', count: 14 }] }) }) + ModerationQueue(a),
  args: { items, active: 0, item },
};
export const Report = { render: QueueItem, args: item, decorators: [(s) => `<div style="max-width:900px">${s()}</div>`] };
export const List = { render: QueueList, args: { items, active: 1 }, decorators: [(s) => `<div style="width:280px">${s()}</div>`] };
export const Target = { render: QueueTarget, args: item.target, decorators: [(s) => `<div style="max-width:420px">${s()}</div>`] };
