import { KpiStrip, DailyBars, BudgetMeter } from './Subscriptions.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Card } from '../../components/Card/Card.js';
import { Badge } from '../../components/Badge/Badge.js';
import { Money } from '../Payments/Payments.js';

const kpis = [
  { label: 'Spent today', value: '£52.30', sub: '158 clicks' },
  { label: 'Revenue, 30 days', value: '£1.7k', sub: '5,464 paid clicks' },
  { label: 'Average cost per click', value: '£0.31', sub: 'minimum bid £0.20' },
  { label: 'Invalid clicks filtered', value: '437', sub: '7.4% of clicks, not charged' },
  { label: 'Low on credit', value: '1', sub: 'under £5 left', bad: true },
];
const spend = Array.from({ length: 30 }, (_, i) => ({ label: (i + 1) % 5 === 0 ? String(i + 1) : '', title: `${i + 1} Sept`, parts: { pro: 40 + Math.round(Math.sin(i / 2) * 10 + (i % 7) * 3) } }));
const subs = Array.from({ length: 12 }, (_, i) => ({ label: ['O', 'N', 'D', 'J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S'][i], parts: { pro: 20 + i * 3, feat: 6 + (i % 4), bad: i % 5 === 0 ? 3 : 0 } }));

export default { title: 'Screens/Subscriptions & Promoted', tags: ['autodocs'] };

export const PromotedListings = {
  render: () => `${PageHeader({ title: 'Promoted listings', description: '15 campaigns running' })}<div class="sub-top">${KpiStrip({ items: kpis })}${DailyBars({ days: spend, meta: '15 campaigns', promoted: true })}</div>
    ${Card({ padded: false, body: `<div class="table-wrap"><table><thead><tr><th>Listing</th><th>Status</th><th>Bid</th><th>Today</th><th class="num">Clicks</th><th class="num">Spent</th></tr></thead><tbody>${[
      ['Rustic Workshop', 'Kira Chen', 'Running', 'green', '£0.50', BudgetMeter({}), 416, '£208.00'],
      ['Compact Gallery', 'Zara Novak', 'Low credit', 'amber', '£0.30', BudgetMeter({ spent: '£4.20', budget: '£5.00', pct: 84, low: true }), 122, '£36.60'],
    ].map(([l, h, s, t, b, m, c, sp]) => `<tr><td><div class="strong">${l}</div><div class="sub">${h}</div></td><td>${Badge({ label: s, tone: t })}</td><td>${b}</td><td>${m}</td><td class="num">${c}</td><td class="num">${Money({ amount: sp })}</td></tr>`).join('')}</tbody></table></div>` })}`,
};
export const SubscriptionChart = { render: DailyBars, args: { title: 'New subscriptions by month', meta: '61 active', days: subs, legend: [['pro', 'Pro'], ['feat', 'Featured'], ['bad', 'Cancelled']] } };
export const Kpis = { render: KpiStrip, args: { items: kpis } };
export const Budget = { render: BudgetMeter, args: {}, decorators: [(s) => `<div style="width:160px">${s()}</div>`] };
