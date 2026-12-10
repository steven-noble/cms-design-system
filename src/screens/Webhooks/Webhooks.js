import { esc, cx } from '../../lib/html.js';
import { Badge } from '../../components/Badge/Badge.js';

/** Endpoint health card (.wh-ep). health: 'green' | 'amber' | 'red' */
export const EndpointCard = ({ health = 'amber', title = 'Some events failing', url = 'https://example.com/api/stripe/webhook', lastEvent = '41m ago', secret = 'whsec_••••••••3f9a', live = true } = {}) =>
  `<div class="card wh-ep"><div class="wh-ep-h"><span class="${cx('wh-dot', health !== 'green' && health)}"></span><b>${esc(title)}</b><span class="spacer"></span>${Badge({ label: live ? 'Live' : 'Test', tone: live ? 'green' : 'grey', dot: false })}</div><div class="wh-url mono">${esc(url)}</div><dl class="wh-ep-dl"><div><dt>Last event</dt><dd>${esc(lastEvent)}</dd></div><div><dt>Signing secret</dt><dd><span class="mono">${esc(secret)}</span> <button class="linkbtn">Rotate</button></dd></div></dl></div>`;

/** Delivery stats (.wh-stats). Mark a stat `bad` to tint it red, with an optional action. */
export const DeliveryStats = ({ stats = [] } = {}) =>
  `<div class="card wh-stats">${stats.map((s) => `<div class="${s.bad ? 'bad' : ''}"><span class="sub">${esc(s.label)}</span><b>${esc(s.value)}</b>${s.action ? `<button class="linkbtn">${esc(s.action)}</button>` : `<small class="sub">${esc(s.sub ?? '')}</small>`}</div>`).join('')}</div>`;

/** Stacked daily bars, failures on top (.wh-chart). days: { label, total, failed } */
export const EventsChart = ({ days = [] } = {}) => {
  const max = Math.max(1, ...days.map((d) => d.total));
  return `<div class="card wh-chart" role="img" aria-label="Events per day for the last ${days.length} days"><div class="sub">Events per day</div><div class="wh-bars">${days
    .map((d) => `<div class="wh-bar" title="${esc(d.label)}: ${d.total} events${d.failed ? `, ${d.failed} failing` : ''}"><div class="wh-col"><i class="bad" style="height:${(d.failed / max) * 100}%"></i><i style="height:${((d.total - d.failed) / max) * 100}%"></i></div><span>${esc(d.label)}</span></div>`)
    .join('')}</div></div>`;
};

/** Event type cell (.wh-type) and slow-response time (.wh-slow). */
export const EventType = ({ type = 'account.updated', sub = 'Finn Owens · Enabled' } = {}) => `<div class="strong mono wh-type">${esc(type)}</div><div class="sub">${esc(sub)}</div>`;
export const ResponseTime = ({ ms = 241, slowAt = 1000 } = {}) => `<span class="${ms >= slowAt ? 'wh-slow' : ''}">${ms.toLocaleString('en-GB')} ms</span>`;
