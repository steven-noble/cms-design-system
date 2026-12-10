import { esc, cx } from '../../lib/html.js';

/** KPI strip (.sub-kpis). Items: { label, value, sub, bad? } */
export const KpiStrip = ({ items = [] } = {}) =>
  `<div class="sub-kpis">${items.map((i) => `<div class="${cx('card', i.bad && 'bad')}"><span class="sub">${esc(i.label)}</span><b>${esc(i.value)}</b><small class="sub">${esc(i.sub ?? '')}</small></div>`).join('')}</div>`;

/**
 * Stacked daily bars (.sub-chart / .sub-bars). days: { label, title, parts: { pro?, feat?, bad? } (values) }
 * `promoted` uses the .cp-bars variant from the promoted-listings screen.
 */
export const DailyBars = ({ title = 'Spend per day, 30 days', meta = '', days = [], legend = [], promoted = false } = {}) => {
  const max = Math.max(1, ...days.map((d) => Object.values(d.parts).reduce((a, b) => a + b, 0)));
  return `<div class="card sub-chart"><div class="sub-chart-h"><span class="sub">${esc(title)}</span><span class="sub">${esc(meta)}</span></div><div class="${cx('sub-bars', promoted && 'cp-bars')}" role="img" aria-label="${esc(title)}">${days
    .map((d) => `<div class="sub-bar" title="${esc(d.title ?? d.label)}"><div class="sub-col">${Object.entries(d.parts).map(([k, v]) => `<i class="${k}" style="height:${(v / max) * 100}%"></i>`).join('')}</div><span>${esc(d.label ?? '')}</span></div>`)
    .join('')}</div>${legend.length ? `<div class="sub-legend">${legend.map(([k, l]) => `<span><i class="${k}"></i>${esc(l)}</span>`).join('')}</div>` : ''}</div>`;
};

/** Daily budget meter for a campaign row (.cp-day). Low credit uses .cp-low. */
export const BudgetMeter = ({ spent = '£6.50', budget = '£15.00', pct = 43, low = false } = {}) =>
  `<div class="${cx('cp-day', low && 'cp-low')}"><span>${esc(spent)} <span class="sub">of ${esc(budget)}</span></span><div class="ff-bar"><i style="width:${pct}%"></i></div></div>`;
