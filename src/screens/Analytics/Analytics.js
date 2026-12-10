import { esc, cx } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Sparkline } from '../../patterns/BarList/BarList.js';

/** Page subline with live count and tracking state (.an-sub / .an-live). */
export const AnalyticsSub = ({ online = 6, compare = 'Compared with the previous 30 days' } = {}) =>
  `<p class="an-sub"><a class="an-live" href="#" title="See who’s on the site now"><i></i>${online} online now</a><span>·</span><span>${esc(compare)}</span><span>·</span><button class="linkish an-trk">${icon('check')}Tracking on, cookie-free</button></p>`;

const fmtK = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n % 1000 ? 1 : 0)}k` : String(n));

/**
 * Area + line chart with crosshair tooltip (.an-chart). Up to two series (.an-s1, .an-s2).
 * series: { label, values[] }, labels: x labels.
 */
export const LineChart = ({ title = 'Visitors and views', series = [], labels = [] } = {}) => {
  const W = 732, H = 250, L = 44, R = 720, T = 14, B = 222, n = labels.length;
  const max = Math.max(1, ...series.flatMap((s) => s.values));
  const nice = Math.ceil(max / 500) * 500;
  const x = (i) => L + (i / (n - 1)) * (R - L), y = (v) => B - (v / nice) * (B - T);
  const path = (vals) => vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const ticks = [0, nice / 3, (nice * 2) / 3, nice];
  const id = `lc${Math.random().toString(36).slice(2, 7)}`;
  return `<section class="card an-chart-card"><div class="card-h"><h2>${esc(title)}</h2><div class="an-ch-r"><div class="legend"${series.length < 2 ? ' hidden' : ''}>${series.map((s, i) => `<span><i class="an-key an-s${i + 1}"></i>${esc(s.label)}</span>`).join('')}</div><button class="btn btn-sm btn-ghost" aria-pressed="false">${icon('list')}Table</button></div></div>
  <div class="chart-wrap an-cw" id="${id}"><svg class="chart an-chart" viewBox="0 0 ${W} ${H}">${ticks.map((t) => `<line class="grid" x1="${L}" x2="${R}" y1="${y(t)}" y2="${y(t)}"/><text class="axis" x="36" y="${y(t) + 4}" text-anchor="end">${fmtK(Math.round(t))}</text>`).join('')}${labels
    .map((l, i) => (i % Math.ceil(n / 5) === 0 || i === n - 1 ? `<text class="axis" x="${x(i)}" y="242" text-anchor="${i === n - 1 ? 'end' : 'middle'}">${esc(l)}</text>` : ''))
    .join('')}${series[0] ? `<path class="an-area" d="M${L},${B}${path(series[0].values).replace('M', 'L')}L${R},${B}Z"/>` : ''}${series.map((s, i) => `<path class="an-line an-s${i + 1}" d="${path(s.values)}"/>`).join('')}<line class="an-xh" y1="${T}" y2="${B}" visibility="hidden"/>${series.map((_, i) => `<circle class="an-dot an-s${i + 1}" r="4" visibility="hidden"/>`).join('')}${labels.map((_, i) => `<rect class="hit" data-i="${i}" x="${x(i) - (R - L) / (n - 1) / 2}" y="${T}" width="${(R - L) / (n - 1)}" height="${B - T}"/>`).join('')}</svg><div class="ctip" hidden></div></div></section>
  <script>(()=>{const w=document.getElementById('${id}');if(!w)return;const s=w.querySelector('svg'),t=w.querySelector('.ctip'),xh=s.querySelector('.an-xh'),dots=s.querySelectorAll('.an-dot'),S=${JSON.stringify(series)},Lb=${JSON.stringify(labels)};
    const X=i=>${L}+i/(${n}-1)*(${R - L}),Y=v=>${B}-v/${nice}*(${B - T});
    s.querySelectorAll('.hit').forEach(h=>{h.onmouseenter=()=>{const i=+h.dataset.i;xh.setAttribute('x1',X(i));xh.setAttribute('x2',X(i));xh.setAttribute('visibility','visible');dots.forEach((d,k)=>{d.setAttribute('cx',X(i));d.setAttribute('cy',Y(S[k].values[i]));d.setAttribute('visibility','visible')});
      t.hidden=false;t.innerHTML='<div class="sub">'+Lb[i]+'</div>'+S.map(x=>'<div><span class="strong">'+x.values[i].toLocaleString('en-GB')+'</span> <span class="sub">'+x.label+'</span></div>').join('');t.style.left=Math.min(w.clientWidth-140,X(i)/${W}*w.clientWidth+8)+'px'};});
    s.onmouseleave=()=>{xh.setAttribute('visibility','hidden');dots.forEach(d=>d.setAttribute('visibility','hidden'));t.hidden=true}})()</script>`;
};

/**
 * Breakdown panel (.an-panel): proportional bar rows with optional tabs, edit links and “show all”.
 * rows: { label, value, pct, mono?, flag?, edit?, goal? }
 */
export const BreakdownPanel = ({ title = 'Pages', tabs = [], tab, column = 'Path', rows = [], total } = {}) => {
  const top = Math.max(1, ...rows.map((r) => r.value));
  return `<section class="card an-panel"><div class="card-h"><h2>${esc(title)}</h2>${tabs.length > 1 ? `<div class="seg seg-sm" role="group">${tabs.map((t) => `<button aria-pressed="${t === tab}">${esc(t)}</button>`).join('')}</div>` : ''}</div>
    <div class="an-th"><span>${esc(column)}</span><span>Visitors</span></div><ul class="an-rows">${rows
      .map((r) => `<li class="an-row"><span class="an-bar" style="width:${((r.value / top) * 100).toFixed(1)}%"></span><button class="an-lbl">${r.flag ? `<span class="an-flag" aria-hidden="true">${r.flag}</span>` : ''}${r.mono ? `<span class="mono">${esc(r.label)}</span>` : esc(r.label)}${r.goal ? ' <span class="badge tone-green an-goal">Conversion</span>' : ''}</button>${r.edit ? `<a class="an-edit" href="#" aria-label="Edit ${esc(r.label)}">${icon('pencil')}</a>` : ''}<span class="an-v">${r.value.toLocaleString('en-GB')}<span class="sub">${esc(r.pct)}</span></span></li>`)
      .join('')}</ul>${total ? `<button class="an-more">Show all ${total}</button>` : ''}</section>`;
};

/** Privacy footnote (.an-foot). */
export const PrivacyFoot = ({ text = 'No cookies, no personal data. A visitor is counted with a hash that changes every day, so someone who comes back tomorrow counts again.' } = {}) =>
  `<p class="an-foot sub">${icon('shield')}${esc(text)}</p>`;

/** Funnel card (.fn-card): steps with bars and drop-off rows between them. */
export const FunnelCard = ({ name = 'Search to enquiry', rate = '2.4%', delta, steps = [], note } = {}) => {
  const first = steps[0]?.count || 1;
  return `<section class="card fn-card"><div class="card-h"><div><h2><a href="#">${esc(name)}</a></h2><div class="sub">${steps.length} steps · ${first.toLocaleString('en-GB')} started</div></div><div class="fn-sum"><div class="fn-big">${esc(rate)}</div><div class="sub">completed${delta ? ` · <span class="delta ${delta.dir}">${icon(delta.dir === 'up' ? 'up-right' : 'down-right')}${esc(delta.text)}</span>` : ''}</div></div></div>
  <div class="pad"><ol class="fn-steps">${steps
    .map((s, i) => {
      const pct = (s.count / first) * 100;
      const drop = i > 0 ? `<li class="fn-drop"><span>${Math.round((s.count / steps[i - 1].count) * 100)}% continued</span><button class="linkish">${(steps[i - 1].count - s.count).toLocaleString('en-GB')} dropped off</button></li>` : '';
      return `${drop}<li class="fn-step"><div class="fn-h"><span class="fn-n">${i + 1}</span><span class="fn-l mono">${icon(s.event ? 'bolt' : 'file')}${esc(s.label)}</span><span class="fn-v"><b>${s.count.toLocaleString('en-GB')}</b><span class="sub">${Math.round(pct)}%</span></span></div><div class="fn-track"><span class="fn-bar" style="width:${pct.toFixed(1)}%"></span></div></li>`;
    })
    .join('')}</ol>${note ? `<p class="fn-note">${icon('alert')}${esc(note)}</p>` : ''}</div></section>`;
};

/** Realtime activity feed (.rt-feed). items: { what (HTML), meta, when, kind: 'arrive'|'view'|'event' } */
export const RealtimeFeed = ({ items = [], count } = {}) =>
  `<section class="card rt-feed-card"><div class="card-h"><h2>Activity</h2><span class="sub">${count ?? items.length} events in 30 minutes</span></div><div role="log" aria-live="off" aria-label="Live activity"><ol class="rt-feed">${items
    .map((i) => `<li class="rt-item rt-${i.kind ?? 'arrive'}"><span class="rt-ic" aria-hidden="true">${icon(i.kind === 'event' ? 'bolt' : i.kind === 'view' ? 'eye' : 'arrow')}</span><div class="rt-body"><div class="rt-what">${i.what}</div><div class="sub">${esc(i.meta)}</div></div><span class="rt-t sub">${esc(i.when)}</span></li>`)
    .join('')}</ol></div></section>`;

/** Goal definition cell (.gl-def) and change (.gl-d). */
export const GoalCell = ({ name = 'Enquiry sent', event = 'Enquiry sent', kind = 'event' } = {}) =>
  `<div class="strong">${esc(name)}</div><div class="sub gl-def">${icon(kind === 'event' ? 'bolt' : 'file')}<span class="${kind === 'page' ? 'mono' : ''}">${esc(event)}</span></div>`;

export const GoalsTable = ({ goals = [] } = {}) =>
  `<section class="card"><div class="table-wrap"><table class="an-goal-tbl"><thead><tr><th>Goal</th><th class="num">Completions</th><th class="num">Change</th><th class="num">Rate</th><th>Trend</th></tr></thead><tbody>${goals
    .map((g) => `<tr><td>${GoalCell(g)}</td><td class="num">${g.count}</td><td class="num"><div class="delta ${g.delta.dir} gl-d">${icon(g.delta.dir === 'up' ? 'up-right' : 'down-right')}${esc(g.delta.text)}</div></td><td class="num${g.low ? ' gl-low' : ''}">${esc(g.rate)}</td><td>${Sparkline({ values: g.trend })}</td></tr>`)
    .join('')}</tbody></table></div></section>`;

/** Search opportunity card (.cp-opp). kind: 'near' | 'ctr' | 'cannibal' */
export const SearchOpportunity = ({ kind = 'near', title = 'Nearly on page one', tip = '', action = 'Improve the page' } = {}) =>
  `<div class="card cp-opp gsc-${kind}"><div class="cp-opp-h">${icon(kind === 'near' ? 'up-right' : kind === 'ctr' ? 'eye' : 'layers')}<b>${esc(title)}</b></div><p class="cp-tip">${esc(tip)}</p><div class="gsc-opp-a"><a class="btn btn-sm" href="#">${esc(action)}</a></div></div>`;

/** Core Web Vitals verdict (.hl-verdict). */
export const HealthVerdict = ({ text = 'Passes Core Web Vitals on desktop, fails on mobile.', bad = true } = {}) =>
  `<span class="hl-verdict${bad ? ' bad' : ''}">${icon(bad ? 'alert' : 'check')}${esc(text)}</span>`;

/** One vital (.hl-v) with p75 value, distribution bar and change. status: good | ni | poor */
export const VitalCard = ({ short = 'LCP', status = 'good', value = '2.1 s', what = 'How long the main content takes to show', good = 0.78, ni = 0.19, poor = 0.03, change, on = false } = {}) => {
  const tone = { good: 'green', ni: 'amber', poor: 'red' }[status];
  const label = { good: 'Good', ni: 'Needs work', poor: 'Poor' }[status];
  const pc = (v) => `${Math.round(v * 100)}%`;
  return `<button class="card hl-v${on ? ' on' : ''}" aria-pressed="${on}"><div class="hl-v-h"><span>${esc(short)}</span><span class="badge tone-${tone} hl-st">${icon(status === 'good' ? 'check' : 'alert')}${label}</span></div><div class="hl-v-n">${esc(value)}</div><div class="sub hl-v-w">${esc(what)}</div><div class="hl-dist" role="img" aria-label="${pc(good)} good, ${pc(ni)} needs work, ${pc(poor)} poor"><i class="g" style="flex:${good}"></i><i class="n" style="flex:${ni}"></i><i class="p" style="flex:${poor}"></i></div><div class="hl-dist-l sub"><span>${pc(good)} good</span><span>${pc(poor)} poor</span></div>${change ? `<div class="hl-ch sub"><span class="delta ${change < 0 ? 'up' : 'down'}">${icon(change < 0 ? 'down-right' : 'up-right')}${Math.abs(change)}%</span> ${change < 0 ? 'faster' : 'slower'} than before</div>` : ''}</button>`;
};

/** Fix suggestion (.hl-tip). */
export const HealthTip = ({ title = 'INP needs work', body = '' } = {}) => `<div class="hl-tip"><b>${esc(title)}</b><p class="sub">${esc(body)}</p></div>`;

/** Weekly retention cohort table (.ret-t). cohorts: { label, size, weeks: number[] (0–1), partialLast? } */
export const RetentionTable = ({ cohorts = [], weeks = 8 } = {}) =>
  `<section class="card"><div class="table-wrap"><table class="ret-t"><thead><tr><th>Joined</th><th class="num">Sign-ups</th>${Array.from({ length: weeks }, (_, i) => `<th class="num">${i ? `W${i}` : 'Week 0'}</th>`).join('')}</tr></thead><tbody>${cohorts
    .map((c) => `<tr><td>${esc(c.label)}</td><td class="num">${c.size}</td>${Array.from({ length: weeks }, (_, i) => {
      const v = c.weeks[i];
      if (v == null) return '<td class="ret-empty"></td>';
      const partial = c.partialLast && i === c.weeks.length - 1;
      // Heat is capped at 80% so normal text stays at 4.5:1 or better in both themes.
      return `<td class="${cx('num ret-c', partial && 'partial')}" style="background:color-mix(in srgb,var(--an-1) ${Math.round(8 + v * 72)}%,var(--surface))" title="${Math.round(v * 100)}% active${partial ? ' (so far)' : ''}">${Math.round(v * 100)}%</td>`;
    }).join('')}</tr>`)
    .join('')}</tbody></table></div></section>`;

/** Alert switches with recipients (.rp-alerts / .rp-alert-to). */
export const AlertSettings = ({ alerts = [], people = [] } = {}) =>
  `<section class="card"><div class="card-h"><h2>Alerts</h2><span class="sub">Sent straight away</span></div><ul class="rp-alerts">${alerts
    .map((a) => `<li><div><div class="strong">${esc(a.title)}</div><div class="sub">${esc(a.body)}</div></div><button type="button" class="sw" role="switch" aria-checked="${!!a.on}" aria-label="${esc(a.title)}" onclick="this.setAttribute('aria-checked',this.getAttribute('aria-checked')!=='true')"></button></li>`)
    .join('')}</ul><div class="rp-alert-to"><span class="sub">Send alerts to</span>${people.map((p) => `<label class="ct-check"><input type="checkbox"${p.on ? ' checked' : ''}><span>${esc(p.name)}</span></label>`).join('')}</div></section>`;

/**
 * The emailed summary (.dg). It uses fixed light colours on purpose, because email clients
 * don’t get the admin’s theme tokens.
 */
export const EmailDigest = ({ site = 'Site name', period = 'Weekly summary · 21–27 Sept', note, tiles = [], bars = [], insights = [] } = {}) =>
  `<div class="dg"><div class="dg-top"><div class="dg-brand">${esc(site)}</div><div class="dg-period">${esc(period)}</div></div><div class="dg-in">${note ? `<p class="dg-note">${esc(note)}</p>` : ''}<div class="dg-tiles">${tiles
    .map((t) => `<div><span>${esc(t.label)}</span><b>${esc(t.value)}</b><span class="dg-d ${t.up ? 'good' : 'bad'}">${esc(t.delta)}</span></div>`)
    .join('')}</div><div class="dg-bars">${bars.map((b) => `<div class="dg-bar"><i style="height:${b.pct}%"></i><span>${esc(b.label)}</span></div>`).join('')}</div><ul class="dg-ins">${insights
    .map((i) => `<li class="${i.up ? 'dg-up' : 'dg-down'}"><span class="dg-dot"></span><span>${esc(i.text)}</span></li>`)
    .join('')}</ul><div class="dg-cta"><a class="dg-btn" href="#">Open analytics</a></div></div><div class="dg-foot">You get this because you’re on the team. Change it in Email reports.</div></div>`;
