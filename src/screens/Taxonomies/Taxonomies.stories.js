import { TaxonomyTree, TermHeader, TermUrl, InlineAnalytics, TermWarning } from './Taxonomies.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Field, Fields } from '../../components/Field/Field.js';
import { Input, Textarea } from '../../components/Input/Input.js';
import { MediaField } from '../../patterns/MediaTile/MediaTile.js';
import { SearchSnippet } from '../LandingPages/LandingPages.js';
import { Button } from '../../components/Button/Button.js';

const nodes = [
  { name: 'Workspace', uses: 7, children: [{ name: 'Meeting rooms', uses: 3 }, { name: 'Hot desks', uses: 4 }, { name: 'Private offices', uses: 0 }] },
  { name: 'Creative', uses: 17, children: [{ name: 'Photo studios', uses: 9 }, { name: 'Rehearsal rooms', uses: 8, flag: 'No image' }] },
  { name: 'Events', uses: 12, open: false, children: [{ name: 'Halls' }] },
  { name: 'Wellness', uses: 0, hidden: true },
];

export default { title: 'Screens/Taxonomies', tags: ['autodocs'] };

export const Screen = {
  render: () => `${PageHeader({ title: 'Space categories', description: '20 categories · 36 spaces use them', actions: Button({ label: 'Add category', iconLeft: 'plus', variant: 'primary' }) })}
  <div class="tax">${TaxonomyTree({ nodes, selected: 'Meeting rooms' })}<div class="tax-edit"><div class="card">${TermHeader({ badges: [{ label: 'Subcategory', tone: 'grey', dot: false }, { label: '3 spaces', tone: 'blue', dot: false }] })}<div class="pad">${Fields([
    Field({ label: 'Name', required: true, half: true, control: Input({ value: 'Meeting rooms' }) }),
    Field({ label: 'URL slug', required: true, half: true, control: Input({ value: 'meeting-rooms' }) }),
    Field({ label: 'Image', control: MediaField({}), help: 'Used on category cards and the category page.' }),
    Field({ label: 'Description', control: Textarea({ rows: 3 }) }),
  ])}${TermUrl({})}${InlineAnalytics({})}${SearchSnippet({ url: 'example.com › hire › workspace › meeting-rooms', title: 'Meeting rooms to hire | Site name', empty: true })}${TermWarning({ text: 'Changing the slug moves 3 space pages. We’ll redirect the old addresses.' })}</div></div></div></div>`,
};
export const Tree = { render: TaxonomyTree, args: { nodes, selected: 'Meeting rooms' }, decorators: [(s) => `<div style="width:360px">${s()}</div>`] };
export const Header = { render: (a) => `<div class="card">${TermHeader(a)}</div>`, args: { badges: [{ label: 'Subcategory', tone: 'grey', dot: false }] }, decorators: [(s) => `<div style="max-width:560px">${s()}</div>`] };
export const Inline = { render: InlineAnalytics, args: {} };
export const Warning = { render: TermWarning, args: { text: 'This category has 3 spaces. Move them before you delete it.' } };
