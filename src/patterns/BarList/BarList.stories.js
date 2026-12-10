import { BarList, BarChart } from './BarList.js';
import { Card } from '../../components/Card/Card.js';

export default { title: 'Patterns/Charts', tags: ['autodocs'] };

export const HorizontalBars = {
  render: (a) => Card({ title: 'Payment methods', padded: false, body: BarList(a) }),
  args: { items: [{ label: 'Card', value: 72, display: '72%' }, { label: 'Apple Pay', value: 18, display: '18%' }, { label: 'Bank', value: 10, display: '10%' }] },
  decorators: [(s) => `<div style="max-width:420px">${s()}</div>`],
};
export const Bars = {
  render: (a) => Card({ title: 'Bookings', action: '<div class="legend"><span><i style="background:var(--text)"></i>This year</span><span><i style="background:var(--border-strong)"></i>Last year</span></div>', padded: false, body: BarChart(a) }),
  args: { labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'], a: [42, 51, 48, 66, 72, 80], b: [30, 38, 41, 45, 50, 58] },
};
import { Sparkline } from './BarList.js';
export const Spark = { render: Sparkline, args: { values: [3, 5, 4, 8, 6, 9, 12, 10, 14] } };
