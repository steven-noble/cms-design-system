import { ContentGrid, ContentCard, TermBanner, Gallery } from './ContentTypes.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Card } from '../../components/Card/Card.js';
import { Button } from '../../components/Button/Button.js';

const items = [
  { title: 'Harbourside Café', sub: 'Website · 2026', featured: true },
  { title: 'Northfield Library', sub: 'Branding · 2025', status: { label: 'Draft', tone: 'amber' } },
  { title: 'Kiln & Co', sub: 'Website · 2025' },
  { title: 'Riverside Hall', sub: 'Photography · 2024', image: false },
];

export default { title: 'Screens/Content Types', tags: ['autodocs'] };

export const GridView = { render: () => PageHeader({ title: 'Projects', description: '7 projects', actions: Button({ label: 'New project', iconLeft: 'plus', variant: 'primary' }) }) + `<div class="card">${TermBanner({})}<div class="ct-grid">${items.map(ContentCard).join('')}</div></div>` };
export const Item = { render: ContentCard, args: items[0], decorators: [(s) => `<div style="width:260px">${s()}</div>`] };
export const GalleryEditor = { render: (a) => Card({ title: 'Gallery', action: '<span class="sub">5 images</span>', body: Gallery(a) }), args: { items: ['a', 'b', 'c', 'd', 'e'] }, decorators: [(s) => `<div style="max-width:720px">${s()}</div>`] };
