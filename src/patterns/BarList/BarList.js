import { esc } from '../../lib/html.js';

/** Horizontal bar breakdown (.hbars). */
export const BarList = ({ items = [] } = {}) => {
  const max = Math.max(1, ...items.map((i) => i.value));
  return `<ul class="hbars">${items.map((i) => `<li><span class="hb-l">${esc(i.label)}</span><span class="hb-t"><span class="hb-f" style="width:${((i.value / max) * 100).toFixed(1)}%"></span></span><span class="hb-v">${esc(i.display ?? i.value)}</span></li>`).join('')}</ul>`;
};

/** Simple two-series bar chart (.chart) drawn as SVG. */
export const BarChart = ({ labels = [], a = [], b = [] } = {}) => {
  const W = 640, H = 220, pad = 28, max = Math.max(1, ...a, ...b), bw = (W - pad) / labels.length;
  const y = (v) => H - pad - (v / max) * (H - pad * 2);
  return `<div class="chart-wrap"><svg class="chart" viewBox="0 0 ${W} ${H}">${[0, 0.5, 1].map((t) => `<line class="grid" x1="${pad}" x2="${W}" y1="${y(max * t)}" y2="${y(max * t)}"/>`).join('')}${labels
    .map((l, i) => { const x = pad + i * bw + bw * 0.2; return `<rect class="bar-b" x="${x}" y="${y(b[i] ?? 0)}" width="${bw * 0.28}" height="${H - pad - y(b[i] ?? 0)}" rx="2"/><rect class="bar-a" x="${x + bw * 0.3}" y="${y(a[i])}" width="${bw * 0.28}" height="${H - pad - y(a[i])}" rx="2"/><text class="axis" x="${x + bw * 0.29}" y="${H - 8}" text-anchor="middle">${esc(l)}</text>`; })
    .join('')}</svg></div>`;
};

/** Tiny trend line (.an-spark). Pass extra classes, e.g. 'ae-spark', to size it. */
export const Sparkline = ({ values = [], className = '' } = {}) => {
  const W = 88, H = 26, max = Math.max(1, ...values), n = values.length;
  if (n < 2) return '';
  const pts = values.map((v, i) => `${((i / (n - 1)) * (W - 2) + 1).toFixed(1)},${(H - 2 - (v / max) * (H - 4)).toFixed(1)}`).join(' ');
  return `<svg class="an-spark ${className}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${pts}"/></svg>`;
};
