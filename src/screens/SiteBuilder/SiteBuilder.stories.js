import { SiteBlock, SiteHeader, SiteFooter, BrowserFrame, Repeater, SectionIndex, demoImage } from './SiteBuilder.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Card } from '../../components/Card/Card.js';
import { Field, Fields } from '../../components/Field/Field.js';
import { Input } from '../../components/Input/Input.js';
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.js';

const header = { siteName: 'Site name', nav: ['About', 'Pricing', 'How it works'], cta: 'List your space' };
const blocks = [
  { type: 'hero', eyebrow: 'Spaces by the hour', heading: 'Find a space that works for you', subheading: 'Meeting rooms, studios and halls from local venues. Book in minutes.', primaryLabel: 'Search spaces', secondaryLabel: 'List your space' },
  { type: 'stats', items: [{ value: '1,200+', label: 'spaces' }, { value: '4.8', label: 'average rating' }, { value: '£0', label: 'booking fee' }] },
  { type: 'features', heading: 'Why book here', intro: 'Everything you need, nothing you don’t.', columns: 3, items: [{ title: 'Instant booking', body: 'Most spaces confirm straight away.' }, { title: 'Real photos', body: 'Every space is checked by us.' }, { title: 'Fair prices', body: 'No hidden fees at checkout.' }] },
  { type: 'testimonial', quote: 'The easiest booking we’ve ever made.', name: 'Ada Lovelace', role: 'Event organiser' },
  { type: 'faq', heading: 'Questions', items: [{ q: 'Can I cancel?', a: 'Yes, free up to 48 hours before.' }, { q: 'Is there parking?', a: 'Each listing says.' }] },
  { type: 'cta', heading: 'Ready to list your space?', body: 'It’s free for the first 3 months.', buttonLabel: 'Get started', style: 'Inverted' },
];
const page = (b) => SiteHeader(header) + b.map(SiteBlock).join('') + SiteFooter({});

export default { title: 'Screens/Site Builder', tags: ['autodocs'] };

export const PagePreview = {
  render: (a) => `<div class="pv-bar">${SegmentedControl({ ariaLabel: 'Device', value: a.mobile ? 'Mobile' : 'Desktop', items: [{ label: 'Desktop', icon: 'monitor' }, { label: 'Mobile', icon: 'phone' }] })}<span class="sub">Unsaved changes show here straight away</span></div>${BrowserFrame({ url: 'example.com', mobile: a.mobile, body: page(blocks) })}`,
  args: { mobile: false },
};
export const MobilePreview = { ...PagePreview, args: { mobile: true } };
export const SiteSettings = {
  render: () => `${PageHeader({ title: 'Site settings' })}<div class="edit"><div class="set-main">
    <section class="card set-sec">${Card({ title: 'General', body: Fields([Field({ label: 'Site name', half: true, control: Input({ value: 'Site name' }) }), Field({ label: 'Contact email', half: true, control: Input({ value: 'hello@example.com' }) })]) }).replace(/^<section class="card">|<\/section>$/g, '')}</section>
    ${Card({ title: 'Navigation', sub: 'Links in the site header.', body: Repeater({ rows: [['About', '/about'], ['Pricing', '/pricing'], ['How it works', '/how-it-works']] }) })}
    ${Card({ title: 'Preview', padded: false, body: `<div id="setPreview" class="pad">${BrowserFrame({ body: SiteHeader({ ...header, banner: 'Free listings until December' }) + '<div class="s-mini-body">Page content</div>' + SiteFooter({}) })}</div>` })}
  </div><aside class="edit-aside">${SectionIndex({ sections: ['General', 'Navigation', 'Footer', 'SEO defaults', 'Announcement bar'] })}</aside></div>`,
};

export const Hero = { render: (a) => BrowserFrame({ body: SiteBlock(a) }), args: blocks[0] };
export const HeroLeft = { render: (a) => BrowserFrame({ body: SiteBlock(a) }), args: { ...blocks[0], align: 'Left', image: demoImage('hero') } };
export const Features = { render: (a) => BrowserFrame({ body: SiteBlock(a) }), args: blocks[2] };
export const Stats = { render: (a) => BrowserFrame({ body: SiteBlock(a) }), args: blocks[1] };
export const Image = { render: (a) => BrowserFrame({ body: SiteBlock(a) }), args: { type: 'image', src: demoImage('studio'), caption: 'The main studio' } };
export const ImagePlaceholder = { render: (a) => BrowserFrame({ body: SiteBlock(a) }), args: { type: 'image', caption: 'No image chosen yet' } };
export const Testimonial = { render: (a) => BrowserFrame({ body: SiteBlock(a) }), args: blocks[3] };
export const Faq = { render: (a) => BrowserFrame({ body: SiteBlock(a) }), args: blocks[4] };
export const CallToAction = { render: (a) => BrowserFrame({ body: SiteBlock(a) }), args: blocks[5], argTypes: { style: { control: 'inline-radio', options: ['Default', 'Inverted'] } } };
export const NavRepeater = { render: Repeater, args: { rows: [['About', '/about'], ['Pricing', '/pricing']] }, decorators: [(s) => `<div style="max-width:620px">${s()}</div>`] };
