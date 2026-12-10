import { StripeSub, Money, Method, YesNo, VolumeChart, Balance, AttentionList } from './Payments.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { StatGrid } from '../../patterns/StatCard/StatCard.js';
import { BarList } from '../../patterns/BarList/BarList.js';
import { Card } from '../../components/Card/Card.js';
import { Badge } from '../../components/Badge/Badge.js';
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.js';
import { Button } from '../../components/Button/Button.js';
import { icon } from '../../lib/icons.js';

const points = Array.from({ length: 30 }, (_, i) => ({ label: `${i + 1} Sep`, value: Math.round(2200 + Math.sin(i / 3) * 900 + (i % 5) * 300), count: 6 + (i % 5) }));
const attention = [{ title: '£540.00 · Not received dispute', sub: 'Hugo Brooks · evidence due in 7 days' }, { title: '£405.00 · Fraudulent dispute', sub: 'Uma Reid · evidence due in 9 days' }];

export default { title: 'Screens/Payments', tags: ['autodocs'] };

export const Overview = {
  render: () => `${PageHeader({ title: 'Payments', actions: SegmentedControl({ ariaLabel: 'Period', value: '30 days', items: [{ label: '7 days' }, { label: '30 days' }, { label: '90 days' }] }) + Button({ label: 'Sync now', iconLeft: 'refresh' }) + Button({ label: 'Stripe dashboard', iconLeft: 'external' }) }).replace('</h1>', `</h1>${StripeSub({})}`)}
    ${StatGrid([
      { label: 'Gross volume', value: '£118,060.00', delta: { dir: 'up', text: '19%' }, foot: '293 payments' },
      { label: 'Platform fees', value: '£8,961.12', delta: { dir: 'up', text: '16%' }, foot: '£7,071.86 after Stripe fees' },
      { label: 'Refunds', value: '£1,240.00', delta: { dir: 'down', text: '3%' }, foot: '6 refunds' },
      { label: 'Disputes', value: '2', foot: 'open' },
    ])}
    <div class="dash-grid">${Card({ title: 'Gross volume', action: '<span class="sub">Per day · last 30 days</span>', padded: false, body: VolumeChart({ points }) })}${Card({ title: 'Balance', action: `<a href="#">Payouts ${icon('arrow')}</a>`, padded: false, body: Balance({}) })}</div>
    <div class="dash-grid">${Card({ title: 'Needs attention', padded: false, body: AttentionList({ items: attention }) })}${Card({ title: 'Payment methods', action: '<span class="sub">Share of gross volume</span>', padded: false, body: BarList({ items: [{ label: 'Visa', value: 60, display: '60%' }, { label: 'Mastercard', value: 22, display: '22%' }, { label: 'Amex', value: 11, display: '11%' }, { label: 'Apple Pay', value: 7, display: '7%' }] }) })}</div>
    ${Card({ title: 'Latest payments', padded: false, body: `<div class="table-wrap"><table><thead><tr><th class="num">Amount</th><th>Status</th><th>Customer</th><th>Method</th><th>Date</th></tr></thead><tbody>${[
      ['£885.00', 'Succeeded', 'green', 'Grace Jensen', 'Booking · Spacious Kitchen, 3 hrs', 'Visa ••7940', '30 Sept, 16:58'],
      ['£85.00', 'Refunded', 'grey', 'Yusuf Reid', 'Booking · Riverside Hall, 1 hr', 'Mastercard ••6571', '30 Sept, 12:38'],
      ['£240.00', 'Failed', 'red', 'Ola Brooks', 'Booking · Loft, 2 hrs', 'Visa ••1203', '29 Sept, 09:14'],
    ].map(([a, s, t, n, d, m, w]) => `<tr><td class="num">${Money({ amount: a })}</td><td>${Badge({ label: s, tone: t })}</td><td><div class="strong">${n}</div><div class="sub">${d}</div></td><td>${Method({ label: m })}</td><td>${w}</td></tr>`).join('')}</tbody></table></div>` })}`,
};
export const Chart = { render: (a) => Card({ title: 'Gross volume', padded: false, body: VolumeChart(a) }), args: { points } };
export const BalancePanel = { render: (a) => Card({ title: 'Balance', padded: false, body: Balance(a) }), args: {}, decorators: [(s) => `<div style="max-width:360px">${s()}</div>`] };
export const NeedsAttention = { render: (a) => Card({ title: 'Needs attention', padded: false, body: AttentionList(a) }), args: { items: attention }, decorators: [(s) => `<div style="max-width:420px">${s()}</div>`] };
export const Cells = { render: () => `<div style="display:flex;gap:24px;align-items:center">${Money({})}${Method({})}${Method({ icon: 'bank', label: 'Bacs ••4821' })}${YesNo({ yes: true })}${YesNo({ yes: false })}</div>` };
