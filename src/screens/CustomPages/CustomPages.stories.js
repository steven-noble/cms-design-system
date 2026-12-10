import { ChecklistBuilder, ChecklistSection, ChecklistQuestion, VersionSwitcher, InfoNote, ToolActions, JobError, PatternCard } from './CustomPages.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Card } from '../../components/Card/Card.js';
import { Badge } from '../../components/Badge/Badge.js';

const sections = [
  { name: 'Access', questions: [{ question: 'Step-free entrance', type: 'yesno', required: true }, { question: 'Accessible toilet', type: 'yesno', required: true }, { question: 'Notes on access', type: 'long' }] },
  { name: 'Rooms', repeat: true, questions: [{ question: 'Room name', required: true }, { question: 'Layouts', type: 'choice', options: ['Theatre', 'Boardroom', 'Classroom', 'Cabaret'] }, { question: 'Capacity', type: 'number' }] },
  { name: 'Photos', open: false, questions: [{ question: 'Entrance', type: 'photo' }, { question: 'Main room', type: 'photo' }] },
];
const versions = [{ label: 'Version 2', active: true, uses: 182 }, { label: 'Version 1', uses: 96 }];
const tools = [
  { icon: 'refresh', title: 'Clear the page cache', body: 'Visitors get fresh pages straight away. The site may be a little slower for a minute.', button: 'Clear' },
  { icon: 'search', title: 'Rebuild search', body: 'Re-indexes every listing and page for site search. Takes a few minutes.', button: 'Rebuild' },
  { icon: 'download', title: 'Export all data', body: 'A zip of every table as CSV, emailed to you when it’s ready.', button: 'Export' },
];

export default { title: 'Screens/Custom Pages', tags: ['autodocs'] };

export const ChecklistEditor = {
  render: () => `${PageHeader({ title: 'Venue checklist' })}${InfoNote({ title: 'Used 182 times', body: 'Saving changes this version for new submissions only. Past ones keep the questions they were answered with.' })}<div class="edit">${ChecklistBuilder({ sections })}<aside class="edit-aside">${Card({ title: 'Versions', padded: false, body: VersionSwitcher({ versions }) })}</aside></div>`,
};
export const Section = { render: ChecklistSection, args: sections[1], decorators: [(s) => `<div class="card cu-card" style="max-width:760px"><div class="cu-out">${s()}</div></div>`] };
export const Question = { render: (a) => `<ol class="cu-fields">${ChecklistQuestion(a)}</ol>`, args: { question: 'Step-free entrance', type: 'yesno', required: true }, decorators: [(s) => `<div style="max-width:760px">${s()}</div>`] };
export const Versions = { render: VersionSwitcher, args: { versions }, decorators: [(s) => `<div class="card" style="width:300px">${s()}</div>`] };
export const AdminTools = {
  render: () => `${PageHeader({ title: 'Admin tools' })}<div class="tl-grid">${Card({ title: 'Background jobs', padded: false, body: `<div class="table-wrap"><table><tbody><tr><td><div class="strong">Daily analytics rollup</div><div class="sub">Every night at 02:00</div></td><td class="sub">${Badge({ label: 'OK', tone: 'green' })} 16h ago</td><td class="act"><button class="btn btn-sm">Run now</button></td></tr><tr><td><div class="strong">Delete old sign-in records</div><div class="sub">Every Sunday at 03:00</div>${JobError({})}</td><td class="sub">${Badge({ label: 'Failed', tone: 'red' })} 2d ago</td><td class="act"><button class="btn btn-sm">Run now</button></td></tr></tbody></table></div>` })}${Card({ title: 'One-off actions', padded: false, body: ToolActions({ actions: tools }) })}</div>`,
};
export const Patterns = {
  render: () => `<div class="pt-grid">${PatternCard({ n: 1, title: 'Content type', body: 'Things editors write and publish at a public address.', forWhat: 'Posts, projects, case studies, guides', code: "defineContentType({ label: 'Projects', index: { slug: 'work' } })" })}${PatternCard({ n: 2, title: 'Resource', body: 'Records you manage in a table, with an edit form.', forWhat: 'Users, bookings, leads', code: "defineResource({ label: 'Leads', columns: [...] })" })}${PatternCard({ n: 3, title: 'Custom page', body: 'Anything else, built from the kit’s parts.', forWhat: 'Checklists, admin tools', code: "definePage({ label: 'Admin tools', render })" })}</div>`,
};
