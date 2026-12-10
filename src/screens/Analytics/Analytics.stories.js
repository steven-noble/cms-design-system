import { AnalyticsSub, LineChart, BreakdownPanel, PrivacyFoot, FunnelCard, RealtimeFeed, GoalsTable, SearchOpportunity, HealthVerdict, VitalCard, HealthTip, RetentionTable, AlertSettings, EmailDigest } from './Analytics.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { StatGrid } from '../../patterns/StatCard/StatCard.js';
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.js';

const days = Array.from({ length: 30 }, (_, i) => `${i + 1} Sept`);
const visitors = days.map((_, i) => Math.round(420 + Math.sin(i / 3) * 90 + i * 6 + (i === 9 ? 260 : 0)));
const views = visitors.map((v, i) => Math.round(v * 1.9 + (i % 4) * 30));
const series = [{ label: 'Visitors', values: visitors }, { label: 'Views', values: views }];
const pages = { title: 'Pages', tabs: ['Pages', 'Entry', 'Exit'], tab: 'Pages', column: 'Path', total: 139, rows: [
  { label: '/', value: 2022, pct: '13%', mono: true, edit: true },
  { label: '/search', value: 1666, pct: '11%', mono: true },
  { label: '/hire/meeting-rooms/berkshire', value: 904, pct: '6%', mono: true, edit: true },
  { label: '/enquiry/sent', value: 232, pct: '2%', mono: true, goal: true },
] };
const countries = { title: 'Countries', column: 'Country', rows: [{ label: 'United Kingdom', flag: '🇬🇧', value: 13400, pct: '88%' }, { label: 'Ireland', flag: '🇮🇪', value: 820, pct: '5%' }, { label: 'United States', flag: '🇺🇸', value: 410, pct: '3%' }] };
const funnel = { delta: { dir: 'up', text: '34%' }, steps: [{ label: '/search', count: 1666 }, { label: '/space/*', count: 849 }, { label: 'Enquiry sent', count: 40, event: true }], note: 'Biggest drop: from step 2 to 3, where 95% of people stop.' };
const feed = { count: 39, items: [
  { what: 'Arrived at <span class="mono">/</span> from <b>christmas-parties</b>', meta: '🇬🇧 London · Desktop · #2698', when: '48s ago' },
  { kind: 'view', what: 'Viewed <span class="mono">/space/riverside-hall</span>', meta: '🇬🇧 Reading · Mobile · #c97e', when: '1m ago' },
  { kind: 'event', what: '<b>Enquiry sent</b> on <span class="mono">/space/the-loft</span>', meta: '🇮🇪 Dublin · Desktop · #77a1', when: '2m ago' },
] };
const goals = [
  { name: 'Enquiry sent', event: 'Enquiry sent', count: 232, delta: { dir: 'up', text: '34%' }, rate: '4.3%', trend: [5, 7, 6, 9, 8, 11, 12] },
  { name: 'Host sign-up', event: '/host/welcome', kind: 'page', count: 18, delta: { dir: 'down', text: '12%' }, rate: '0.3%', low: true, trend: [4, 3, 3, 2, 3, 2, 2] },
];
const vitals = [
  { short: 'LCP', status: 'good', value: '2.1 s', what: 'How long the main content takes to show', good: 0.78, ni: 0.19, poor: 0.03, change: -8, on: true },
  { short: 'INP', status: 'ni', value: '240 ms', what: 'How quickly taps and clicks respond', good: 0.61, ni: 0.31, poor: 0.08, change: 12 },
  { short: 'CLS', status: 'good', value: '0.04', what: 'How much the page jumps around', good: 0.92, ni: 0.06, poor: 0.02 },
];
const cohorts = [
  { label: 'w/c 7 Sept', size: 41, weeks: [1, 0.56, 0.41, 0.34] },
  { label: 'w/c 14 Sept', size: 52, weeks: [1, 0.6, 0.38] },
  { label: 'w/c 21 Sept', size: 37, weeks: [1, 0.51], partialLast: true },
  { label: 'w/c 28 Sept', size: 17, weeks: [1], partialLast: true },
];
const header = (title, extra = '') => PageHeader({ title, actions: SegmentedControl({ ariaLabel: 'Period', value: '30 days', items: [{ label: 'Today' }, { label: '7 days' }, { label: '30 days' }, { label: '90 days' }] }) + extra }).replace('</h1>', `</h1>${AnalyticsSub({})}`);

export default { title: 'Screens/Analytics', tags: ['autodocs'] };

export const Overview = {
  render: () => `${header('Analytics')}${StatGrid([
    { label: 'Visitors', value: '15,240', delta: { dir: 'up', text: '18%' } },
    { label: 'Views', value: '29,880', delta: { dir: 'up', text: '21%' } },
    { label: 'Bounce rate', value: '47%', delta: { dir: 'down', text: '3%' } },
    { label: 'Visit length', value: '2m 14s', delta: { dir: 'up', text: '9%' } },
  ])}${LineChart({ series, labels: days })}<div class="an-grid">${BreakdownPanel(pages)}${BreakdownPanel(countries)}</div>${PrivacyFoot({})}`,
};
export const Realtime = { render: () => `${header('Realtime')}<div class="rt-top">${LineChart({ title: 'Views per minute', series: [{ label: 'Views', values: Array.from({ length: 30 }, (_, i) => 4 + ((i * 7) % 9)) }], labels: Array.from({ length: 30 }, (_, i) => `${30 - i}m`) })}${RealtimeFeed(feed)}</div>` };
export const Funnels = { render: () => `${header('Funnels')}<div class="fn-list">${FunnelCard(funnel)}${FunnelCard({ name: 'Host sign-up', rate: '11%', steps: [{ label: '/host', count: 620 }, { label: '/host/start', count: 210 }, { label: '/host/welcome', count: 68 }] })}</div>` };
export const Goals = { render: () => header('Goals') + GoalsTable({ goals }) };
export const GoogleSearch = {
  render: () => `${header('Google Search')}<div class="cp-opps">${SearchOpportunity({ tip: '“spaces to hire by the hour” is in position 9.1 with 3,786 impressions. A few places higher and it reaches the first page, where most clicks happen.' })}${SearchOpportunity({ kind: 'ctr', title: 'Seen but not clicked', tip: '“meeting room reading” shows 2,140 times but gets 0.4% of clicks. Rewrite the title so it answers the search.', action: 'Edit the title' })}${SearchOpportunity({ kind: 'cannibal', title: 'Two pages competing', tip: '/hire/meeting-rooms/berkshire and /hire/meeting-rooms/reading both rank for “meeting rooms berkshire”. Link one to the other.', action: 'Compare pages' })}</div>`,
};
export const SiteHealth = { render: () => `${header('Site health')}<p>${HealthVerdict({})}</p><div class="hl-grid">${vitals.map(VitalCard).join('')}</div><div class="hl-tips">${HealthTip({ body: 'Heavy scripts on tap. Search filters and maps are the usual cause; split up or delay the work.' })}</div>` };
export const Retention = { render: () => header('Retention') + RetentionTable({ cohorts, weeks: 6 }) };
export const EmailReports = {
  render: () => `${PageHeader({ title: 'Email reports' })}<div class="rp-grid">${AlertSettings({ alerts: [{ title: 'An event stops firing', body: 'An event that normally fires every day hasn’t fired for 24 hours.', on: true }, { title: 'A new error appears', body: 'A JavaScript error or broken link affects more than 10 visitors in a day.', on: true }, { title: 'Traffic drops sharply', body: 'Visitors are down by more than half compared with the same day last week.' }], people: [{ name: 'Steven', on: true }, { name: 'Ben' }, { name: 'Amara' }] })}<div style="max-width:560px">${EmailDigest({
    note: 'Visitors are up 18% on last week. Most of the rise came from the christmas-parties campaign.',
    tiles: [{ label: 'Visitors', value: '3,612', delta: '+18%', up: true }, { label: 'Enquiries', value: '58', delta: '+12%', up: true }, { label: 'Bounce', value: '46%', delta: '−2 pts', up: true }, { label: 'Errors', value: '3', delta: '+2', up: false }],
    bars: ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((label, i) => ({ label, pct: [62, 70, 66, 81, 92, 48, 40][i] })),
    insights: [{ up: true, text: 'christmas-parties brought 612 visitors, 4× its usual week.' }, { up: false, text: '“Checkout started” stopped firing on Thursday.' }],
  })}</div></div>`,
};

export const Chart = { render: LineChart, args: { series, labels: days } };
export const Panel = { render: BreakdownPanel, args: pages, decorators: [(s) => `<div style="max-width:480px">${s()}</div>`] };
export const Funnel = { render: FunnelCard, args: funnel, decorators: [(s) => `<div style="max-width:560px">${s()}</div>`] };
export const Feed = { render: RealtimeFeed, args: feed, decorators: [(s) => `<div style="max-width:420px">${s()}</div>`] };
export const Opportunity = { render: SearchOpportunity, args: { tip: '“spaces to hire by the hour” is in position 9.1. A few places higher and it reaches the first page.' }, argTypes: { kind: { control: 'inline-radio', options: ['near', 'ctr', 'cannibal'] } }, decorators: [(s) => `<div style="max-width:360px">${s()}</div>`] };
export const Vital = { render: VitalCard, args: vitals[1], argTypes: { status: { control: 'inline-radio', options: ['good', 'ni', 'poor'] } }, decorators: [(s) => `<div style="max-width:260px">${s()}</div>`] };
export const Digest = { render: () => EmailDigest({ tiles: [{ label: 'Visitors', value: '3,612', delta: '+18%', up: true }], bars: [], insights: [{ up: true, text: 'Visitors up on last week.' }] }), decorators: [(s) => `<div style="max-width:560px">${s()}</div>`] };
