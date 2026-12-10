import { StatCard, StatGrid, DetailStat } from './StatCard.js';

export default { title: 'Patterns/Stat Card', tags: ['autodocs'] };

export const Default = { render: StatCard, args: { label: 'Revenue', value: '£12,480', delta: { dir: 'up', text: '12%' } }, decorators: [(s) => `<div style="max-width:260px">${s()}</div>`] };
export const Down = { render: StatCard, args: { label: 'Refunds', value: '£640', delta: { dir: 'down', text: '4%' } }, decorators: [(s) => `<div style="max-width:260px">${s()}</div>`] };
export const Grid = {
  render: () => StatGrid([
    { label: 'Active users', value: '1,284', delta: { dir: 'up', text: '8%' } },
    { label: 'Bookings', value: '312', delta: { dir: 'up', text: '3%' } },
    { label: 'Revenue', value: '£12,480', delta: { dir: 'up', text: '12%' } },
    { label: 'Open reports', value: '9', delta: { dir: 'down', text: '2' }, foot: 'since yesterday' },
  ]),
};
export const Detail = { render: () => `<div class="dstats">${[['Bookings', '42'], ['Spent', '£3,120'], ['Reviews', '18'], ['Member for', '2 yr']].map(([label, value]) => DetailStat({ label, value })).join('')}</div>` };
