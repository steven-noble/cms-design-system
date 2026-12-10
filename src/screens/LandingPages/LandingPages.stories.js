import { LandingSummary, TemplateGrid, TemplateCard, SerpPreview, SearchSnippet, IndexingOptions, LandingPreview, SearchPerformance, AnalyticsInContext } from './LandingPages.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Card } from '../../components/Card/Card.js';

const summary = { items: [{ value: '12', label: 'pages in Google' }, { value: '62', label: 'thin, kept out' }, { value: '360', label: 'clicks, 28 days' }, { value: '4', label: 'on page 2 of Google', warn: true }], note: 'Pages need at least a template’s minimum number of published spaces before they’re indexed. Thin pages still work for visitors.' };
const templates = [
  { name: 'Category in county', url: '/hire/{category}/{county}', indexed: 6, thin: 14, min: 3 },
  { name: 'Category in town', url: '/hire/{category}/{county}/{town}', indexed: 0, thin: 31, min: 3 },
  { name: 'Subcategory in county', url: '/hire/{subcategory}/{county}', indexed: 6, thin: 17, min: 2 },
  { name: 'Facility in town', url: '/spaces/{county}/{town}/with-{facility}', on: false, possible: 86, min: 4 },
];
const perf = { items: [{ label: 'Clicks', value: '1' }, { label: 'Impressions', value: '116' }, { label: 'CTR', value: '0.9%' }, { label: 'Position', value: '24.4', bad: true }], spark: [2, 4, 3, 6, 5, 8, 7, 9], need: 'Needs 2 more published spaces before it’s indexed.' };
const ae = { visitors: '2,022', delta: { dir: 'up', text: '28%' }, spark: [40, 52, 48, 60, 71, 66, 80, 92], facts: [['Views', '2,399'], ['Entered here', '1,528'], ['Bounce', '47%']], sources: [['Direct', '777'], ['Organic', '565'], ['christmas-parties', '192']], google: '561 clicks from 12,717 impressions, average position 19.4' };

export default { title: 'Screens/Landing Pages & SEO', tags: ['autodocs'] };

export const Overview = { render: () => PageHeader({ title: 'Landing pages', description: '160 pages from 4 templates' }) + LandingSummary(summary) + TemplateGrid({ templates }) };
export const PageEditor = {
  render: () => `<div class="lp-url"><span class="mono">/hire/workspace/berkshire</span><button class="btn btn-ghost btn-sm">Copy URL</button><span class="sub">From the <b>Category in county</b> template · <button class="linkbtn">edit template</button></span></div>
  <div class="edit"><div class="set-main">${Card({ title: 'In Google', body: SerpPreview({}) })}${Card({ title: 'Indexing', body: IndexingOptions({ value: 'always' }) })}${Card({ title: 'Page preview', action: '<span class="sub">1 space right now</span>', body: LandingPreview({ intro: 'Looking for a workspace in Berkshire? Browse spaces from local venues, compare prices and book by the hour.', cards: [{ title: 'Spacious Kitchen', sub: 'Reading · £25/hr' }, { title: 'Riverside Hall', sub: 'Newbury · £40/hr' }] }) })}</div>
  <aside class="edit-aside">${Card({ title: 'Google, 28 days', body: SearchPerformance(perf) })}${AnalyticsInContext({ google: '1 click from 123 impressions, average position 24.4' })}</aside></div>`,
};
export const Summary = { render: LandingSummary, args: summary };
export const Template = { render: TemplateCard, args: templates[0], decorators: [(s) => `<div style="width:280px">${s()}</div>`] };
export const TemplateOff = { render: TemplateCard, args: templates[3], decorators: [(s) => `<div style="width:280px">${s()}</div>`] };
export const Serp = { render: SerpPreview, args: {}, decorators: [(s) => `<div style="max-width:600px">${s()}</div>`] };
export const Snippet = { render: SearchSnippet, args: { desc: 'Book meeting rooms, studios and event spaces by the hour, direct from local venues.' }, decorators: [(s) => `<div style="max-width:300px">${s()}</div>`] };
export const SnippetEmpty = { render: SearchSnippet, args: { empty: true }, decorators: [(s) => `<div style="max-width:300px">${s()}</div>`] };
export const Indexing = { render: IndexingOptions, args: { value: 'auto', count: 1, min: 3 }, decorators: [(s) => `<div style="max-width:560px">${s()}</div>`] };
export const Performance = { render: (a) => Card({ title: 'Google, 28 days', body: SearchPerformance(a) }), args: perf, decorators: [(s) => `<div style="width:300px">${s()}</div>`] };
export const InContext = { render: AnalyticsInContext, args: ae, decorators: [(s) => `<div style="width:300px">${s()}</div>`] };
export const InContextEmpty = { render: AnalyticsInContext, args: { google: '1 click from 123 impressions, average position 24.4' }, decorators: [(s) => `<div style="width:300px">${s()}</div>`] };
