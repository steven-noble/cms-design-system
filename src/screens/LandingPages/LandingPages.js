import { esc, cx, dlRows } from '../../lib/html.js';
import { icon } from '../../lib/icons.js';
import { Switch } from '../../components/Switch/Switch.js';
import { Sparkline } from '../../patterns/BarList/BarList.js';

/** Summary strip (.lp-sum). Items: { value, label, warn? } */
export const LandingSummary = ({ items = [], note } = {}) =>
  `<div class="lp-sum">${items.map((i) => `<div class="${i.warn ? 'warn' : ''}"><b>${esc(i.value)}</b><span class="sub">${esc(i.label)}</span></div>`).join('')}${note ? `<p class="sub lp-sum-note">${icon('help')} ${esc(note)}</p>` : ''}</div>`;

/** Page template card (.lp-tpl). */
export const TemplateCard = ({ name, url, indexed, thin, min, on = true, possible } = {}) =>
  `<div class="${cx('card lp-tpl', !on && 'off')}"><div class="lp-tpl-h"><b>${esc(name)}</b>${Switch({ checked: on, label: `${on ? 'Turn off' : 'Turn on'} ${name}` })}</div><div class="mono lp-tpl-url">${esc(url)}</div><div class="lp-tpl-n">${on ? `<span><b>${indexed}</b> indexed</span><span><b>${thin}</b> thin</span>` : `<span class="sub">Off · ${possible} possible pages</span>`}<span class="sub">min ${min}</span></div><div class="lp-tpl-f"><button class="btn btn-sm">${icon('pencil')}Edit template</button><button class="btn btn-ghost btn-sm">Show pages</button></div></div>`;

export const TemplateGrid = ({ templates = [] } = {}) => `<div class="lp-tpls">${templates.map(TemplateCard).join('')}</div>`;

/** Google result preview (.serp). Also used for page SEO as .snip. */
export const SerpPreview = ({ url = 'sitename.co.uk › hire › workspace › berkshire', title = 'Workspace spaces to hire in Berkshire | Site name', desc = 'Compare workspace spaces to hire in Berkshire. Book by the hour with instant confirmation.' } = {}) =>
  `<div class="serp"><div class="serp-url">${esc(url)}</div><div class="serp-t">${esc(title)}</div><div class="serp-d">${esc(desc)}</div></div>`;

/** Compact search snippet used in the page editor (.snip). `empty` shows the placeholder description. */
export const SearchSnippet = ({ url = 'example.com', title = 'Home | Site name', desc = '', empty = false } = {}) =>
  `<div class="snip"><div class="snip-url">${esc(url)}</div><div class="snip-t">${esc(title)}</div><div class="snip-d${empty ? ' ph' : ''}">${esc(empty ? 'Add a description so Google shows something useful here.' : desc)}</div></div>`;

/** Indexing choice (.lp-idx). */
export const IndexingOptions = ({ value = 'auto', count = 1, min = 3 } = {}) => {
  const opts = [
    ['auto', 'Automatic', `Indexed with ${min}+ spaces. This page has ${count}, so it’s ${count >= min ? 'indexed' : 'kept out'}.`],
    ['always', 'Always index', 'Even if it’s thin. Use when you’ve written enough to make it useful.'],
    ['never', 'Never index', 'Visitors can see it, Google won’t index it.'],
    ['hidden', 'Hidden', 'Returns “not found” and is left out of internal links.'],
  ];
  return `<div class="lp-idx">${opts.map(([v, b, s]) => `<label class="radio lp-idx-o"><input type="radio" name="lpIdx" value="${v}"${v === value ? ' checked' : ''}><span><b>${b}</b><small>${esc(s)}</small></span></label>`).join('')}</div>`;
};

/** Mini rendering of the generated page (.lp-pv). */
export const LandingPreview = ({ crumb = 'Home › workspace › berkshire', h1 = 'Workspace spaces in Berkshire', intro = '', cards = [] } = {}) =>
  `<div class="lp-pv"><div class="lp-pv-crumb">${esc(crumb)}</div><div class="lp-pv-h1">${esc(h1)}</div><p>${esc(intro)}</p><div class="lp-pv-grid">${cards.map((c) => `<div class="lp-pv-card"><div class="lp-pv-img"></div><b>${esc(c.title)}</b><span>${esc(c.sub)}</span></div>`).join('')}</div></div>`;

/** Search performance numbers (.lp-perf). Mark `bad` to tint red. */
export const SearchPerformance = ({ items = [], spark, need } = {}) =>
  `<div class="lp-perf">${items.map((i) => `<div><span class="sub">${esc(i.label)}</span><b class="${i.bad ? 'lp-bad' : ''}">${esc(i.value)}</b></div>`).join('')}</div>${spark ? Sparkline({ values: spark, className: 'lp-spark' }) : ''}${need ? `<p class="lp-need">${icon('alert')}${esc(need)}</p>` : ''}`;

/**
 * “Analytics in context” card (.ae-card): visitors for the page being edited,
 * with trend, key numbers, top sources and Google summary.
 */
export const AnalyticsInContext = ({ visitors, delta, spark = [], facts = [], sources = [], google } = {}) =>
  `<div class="card pad ae-card"><div class="aside-h ae-h"><span>Visitors, last 30 days</span><button class="linkish">Analytics ${icon('arrow')}</button></div>${
    visitors == null
      ? '<p class="sub ae-none">No visits in the last 30 days.</p>'
      : `<div class="ae-top"><div><div class="ae-big">${esc(visitors)}</div>${delta ? `<div class="ae-d"><span class="delta ${delta.dir}">${icon(delta.dir === 'up' ? 'up-right' : 'down-right')}${esc(delta.text)}</span><span class="sub">vs prior 30 days</span></div>` : ''}</div>${Sparkline({ values: spark, className: 'ae-spark' })}</div>${facts.length ? `<dl class="ae-dl">${dlRows(facts.map(([k, v]) => [k, esc(v)]))}</dl>` : ''}${sources.length ? `<div class="ae-src"><span class="sub">Came from</span>${sources.map(([s, n]) => `<span class="ae-chip">${esc(s)} <b>${esc(n)}</b></span>`).join('')}</div>` : ''}`
  }${google ? `<div class="ae-gsc">${icon('search')}<span><b>Google:</b> ${esc(google)}</span><a class="linkish" href="#">Search</a></div>` : ''}</div>`;
