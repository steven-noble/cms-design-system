import { EndpointCard, DeliveryStats, EventsChart, EventType, ResponseTime } from './Webhooks.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Badge } from '../../components/Badge/Badge.js';
import { Card } from '../../components/Card/Card.js';

const stats = [
  { label: 'Last 24 hours', value: '19', sub: 'events received' },
  { label: 'Delivered first time', value: '95.0%', sub: 'last 7 days' },
  { label: 'Average time', value: '262 ms', sub: 'Stripe gives up after 20s' },
  { label: 'Failing now', value: '6', bad: true, action: 'Retry all now' },
];
const days = [['Thu', 13, 0], ['Fri', 15, 2], ['Sat', 21, 0], ['Sun', 12, 0], ['Mon', 21, 0], ['Tue', 18, 4], ['Wed', 14, 0]].map(([label, total, failed]) => ({ label, total, failed }));

export default { title: 'Screens/Webhooks', tags: ['autodocs'] };

export const Overview = {
  render: () => `${PageHeader({ title: 'Webhook events', description: '121 events in the last 30 days' })}
    <div class="wh-top">${EndpointCard({})}${DeliveryStats({ stats })}${EventsChart({ days })}</div>
    ${Card({ padded: false, body: `<div class="table-wrap"><table><thead><tr><th>Event</th><th>Source</th><th>Status</th><th class="num">Attempts</th><th>Time</th><th>Received</th></tr></thead><tbody>${[
      ['account.updated', 'Finn Owens · Enabled', 'Connect', 'Processed', 'green', 1, 241],
      ['charge.refunded', 'Ola Brooks · £85.00', 'Account', 'Failing', 'red', 3, 4120],
      ['payout.paid', '£684.39 to Barclays', 'Account', 'Processed', 'green', 1, 188],
    ].map(([t, s, src, st, tone, att, ms]) => `<tr><td>${EventType({ type: t, sub: s })}</td><td>${Badge({ label: src, tone: 'grey', dot: false })}</td><td>${Badge({ label: st, tone })}</td><td class="num">${att}</td><td>${ResponseTime({ ms })}</td><td>30 Sept, 17:19</td></tr>`).join('')}</tbody></table></div>` })}`,
};
export const Endpoint = { render: EndpointCard, args: {}, argTypes: { health: { control: 'inline-radio', options: ['green', 'amber', 'red'] } }, decorators: [(s) => `<div style="max-width:420px">${s()}</div>`] };
export const Stats = { render: DeliveryStats, args: { stats } };
export const Chart = { render: EventsChart, args: { days }, decorators: [(s) => `<div style="max-width:360px">${s()}</div>`] };
