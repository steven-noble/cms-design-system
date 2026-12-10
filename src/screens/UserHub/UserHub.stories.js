import { HubGrid, HubCard } from './UserHub.js';
import { RecordHeader } from '../../patterns/RecordHeader/RecordHeader.js';
import { Tabs } from '../../components/Tabs/Tabs.js';

const cards = [
  { title: 'Plan', action: 'Open subscription', plan: { name: 'Pro', status: { label: 'Active', tone: 'green' }, price: '£15 a month', facts: [['Renews', '14 Oct 2026'], ['Card', 'Visa ••7940']] } },
  { title: 'Promoted listings', sub: '£42.00 credit', list: [{ label: 'Riverside Hall', badge: { label: 'Running', tone: 'green' }, sub: '£0.40/click · £18.20 in 30 days' }, { label: 'The Loft', badge: { label: 'Paused', tone: 'grey' }, sub: '£0.30/click · £0.00 in 30 days' }] },
  { title: 'Payouts', action: 'Open account', plan: { name: 'Connected', status: { label: 'Restricted', tone: 'amber' }, price: 'acct_1Q2w3E', facts: [['Volume, 30 days', '£2,140.00'], ['Balance', '£233.09']] }, note: 'Stripe needs a photo ID before the next payout.' },
  { title: 'Offers used', list: [{ label: 'Berkshire launch', badge: { label: 'Free now', tone: 'blue' }, sub: 'List free for 3 months · until 27 Dec 2026' }] },
];

export default { title: 'Screens/User Hub', tags: ['autodocs'] };

export const Overview = {
  render: () => RecordHeader({ name: 'Finn Owens', sub: 'finn@example.com · Host since Apr 2026', badges: [{ label: 'Active', tone: 'green' }, { label: 'Pro', tone: 'blue', dot: false }] }) + Tabs({ value: 'Overview', items: [{ label: 'Overview' }, { label: 'Listings', count: 3 }, { label: 'Bookings', count: 18 }, { label: 'Security' }, { label: 'History' }] }) + HubGrid({ cards }),
};
export const PlanCard = { render: HubCard, args: cards[0], decorators: [(s) => `<div style="max-width:420px">${s()}</div>`] };
export const ListCard = { render: HubCard, args: cards[1], decorators: [(s) => `<div style="max-width:420px">${s()}</div>`] };
export const WithWarning = { render: HubCard, args: cards[2], decorators: [(s) => `<div style="max-width:420px">${s()}</div>`] };
export const Empty = { render: HubCard, args: { title: 'Payouts', empty: 'Hasn’t connected a bank account. They can’t be paid for bookings yet.' }, decorators: [(s) => `<div style="max-width:420px">${s()}</div>`] };
