import { esc } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';

/** Stripe sync line under the page title (.pay-sub / .stripe-mark). */
export const StripeSub = ({ mode = 'Live mode', synced = 'Synced 4m ago' } = {}) =>
  `<p class="pay-sub"><span class="stripe-mark">S</span>Stripe · ${esc(mode)} · <span>${esc(synced)}</span></p>`;

/** Money in pence-style display (.pence / .cur). */
export const Money = ({ amount = '£885.00', cur = 'GBP' } = {}) => `<span class="pence">${esc(amount)}<span class="cur">${esc(cur)}</span></span>`;

/** Card/bank method (.method). */
export const Method = ({ icon: ic = 'card', label = 'Visa ••7940' } = {}) => `<span class="method">${icon(ic)}${esc(label)}</span>`;

/** Yes/no indicator (.yn). */
export const YesNo = ({ yes = true, label } = {}) => `<span class="yn ${yes ? 'y' : 'n'}">${icon(yes ? 'check' : 'minus')}${esc(label ?? (yes ? 'Yes' : 'No'))}</span>`;

/**
 * Single-series bar chart with hover tooltip (.pay-chart / .ctip) and an accessible table fallback (.data-table).
 * Hovering a bar dims the rest, exactly like the kit.
 */
export const VolumeChart = ({ points = [] } = {}) => {
  const W = 640, H = 200, pad = 24, max = Math.max(1, ...points.map((p) => p.value)), bw = (W - pad) / points.length;
  const y = (v) => H - pad - (v / max) * (H - pad * 2);
  const bars = points.map((p, i) => {
    const x = pad + i * bw;
    return `<rect class="bar-a" x="${x + bw * 0.15}" y="${y(p.value)}" width="${bw * 0.7}" height="${H - pad - y(p.value)}" rx="2"/><rect class="hit" x="${x}" y="0" width="${bw}" height="${H}" data-i="${i}"/>`;
  }).join('');
  const id = `vc${Math.random().toString(36).slice(2, 7)}`;
  return `<div class="chart-wrap pay-chart" id="${id}"><svg class="chart" viewBox="0 0 ${W} ${H}">${[0, 0.5, 1].map((t) => `<line class="grid" x1="${pad}" x2="${W}" y1="${y(max * t)}" y2="${y(max * t)}"/>`).join('')}${bars}${points
    .map((p, i) => (i % Math.ceil(points.length / 6) === 0 ? `<text class="axis" x="${pad + i * bw + bw / 2}" y="${H - 6}" text-anchor="middle">${esc(p.label)}</text>` : ''))
    .join('')}</svg><div class="ctip" hidden></div></div>
  <details class="data-table"><summary>Show as a table</summary><div class="table-wrap"><table><thead><tr><th>Day</th><th class="num">Payments</th><th class="num">Gross volume</th></tr></thead><tbody>${points.map((p) => `<tr><td>${esc(p.label)}</td><td class="num">${p.count ?? '—'}</td><td class="num">£${p.value.toLocaleString('en-GB')}</td></tr>`).join('')}</tbody></table></div></details>
  <script>(()=>{const w=document.getElementById('${id}'),t=w.querySelector('.ctip'),bars=w.querySelectorAll('.bar-a'),pts=${JSON.stringify(points)};
    w.querySelectorAll('.hit').forEach(h=>{h.onmouseenter=()=>{const i=+h.dataset.i;w.classList.add('hovering');bars.forEach((b,j)=>b.classList.toggle('on',j===i));t.hidden=false;t.innerHTML='<div class="sub">'+pts[i].label+'</div><div class="strong">£'+pts[i].value.toLocaleString('en-GB')+'</div>';const r=h.getBoundingClientRect(),wr=w.getBoundingClientRect();t.style.left=Math.min(wr.width-130,r.left-wr.left)+'px'};h.onmouseleave=()=>{w.classList.remove('hovering');t.hidden=true}})})()</script>`;
};

/** Balance panel (.bal). */
export const Balance = ({ available = '£233.09', pending = '£451.30', next = 'Next payout 6 Oct 2026', to = '£684.39 to Barclays ••4821' } = {}) =>
  `<div class="pad bal"><div><div class="sub">Available</div><div class="bal-v">${esc(available)}</div></div><div><div class="sub">On its way to Stripe</div><div class="bal-v sm">${esc(pending)}</div></div><div class="bal-next">${icon('bank')}<div><div class="strong">${esc(next)}</div><div class="sub">${esc(to)}</div></div></div></div>`;

/** “Needs attention” list items with a red dot. */
export const AttentionList = ({ items = [] } = {}) =>
  `<ul class="list">${items.map((i) => `<li><a href="#"><span class="badge dot tone-red" style="padding:0;background:none"></span><div class="grow"><div class="strong">${esc(i.title)}</div><div class="sub">${esc(i.sub)}</div></div>${icon('chevron-right')}</a></li>`).join('')}</ul>`;
