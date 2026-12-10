import { ScopeChips, OfferPreview, OfferStats, CodeCell, UsedMeter } from './Offers.js';
import { Card } from '../../components/Card/Card.js';
import { Field, Fields } from '../../components/Field/Field.js';
import { Input } from '../../components/Input/Input.js';
import { Badge } from '../../components/Badge/Badge.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Button } from '../../components/Button/Button.js';

const stats = [{ label: 'Used', value: '71', of: '100' }, { label: 'In free period', value: '49' }, { label: 'Went on to pay', value: '64%', sub: '14 paying now' }, { label: 'Fees waived', value: '£2.1k', sub: '£210/month back' }];
const preview = { note: 'Shown when they create their first listing. Only for listings in Berkshire.' };

export default { title: 'Screens/Offers', tags: ['autodocs'] };

export const Editor = {
  render: () => `${PageHeader({ title: 'Berkshire launch', actions: Button({ label: 'Pause' }) + Button({ label: 'Save', variant: 'primary' }) })}
  <div class="edit"><div class="set-main">
    ${Card({ title: 'Offer', body: Fields([
      Field({ label: 'Free for', half: true, control: '<div class="input-affix of-affix"><input class="input" value="3"><span>months</span></div>' }),
      Field({ label: 'Code', half: true, control: '<input class="input mono of-code" value="berks3">', help: 'Optional. Leave empty to apply automatically.' }),
    ]) })}
    ${Card({ title: 'Who can use it', body: Fields([Field({ label: 'Areas', control: ScopeChips({ items: [{ label: 'Berkshire' }, { label: 'Reading' }] }) + Input({ placeholder: 'Add an area…' }) })]) })}
    ${Card({ title: 'Hosts using it', sub: '71 hosts · 6 free periods ending in the next 2 weeks', padded: false, body: `<div class="table-wrap"><table class="table of-red"><thead><tr><th>Host</th><th>Listing</th><th>Started</th><th>Free until</th><th>Now</th></tr></thead><tbody>${[['Ben Chen', 'Rustic Kitchen', '27 Sept 2026', '27 Dec 2026', '88 days left'], ['Vik Lopez', 'Spacious Meeting Room', '26 Sept 2026', '26 Dec 2026', '87 days left']].map(([h, l, s, u, d]) => `<tr><td>${h}</td><td><a href="#" class="sub">${l}</a></td><td class="sub">${s}</td><td>${u}<span class="sub" style="display:block">${d}</span></td><td>${Badge({ label: 'Free now', tone: 'blue' })}</td></tr>`).join('')}</tbody></table></div>` })}
  </div><aside class="edit-aside">${Card({ title: 'What hosts see', body: OfferPreview(preview) })}${Card({ title: 'So far', body: OfferStats({ stats }) })}</aside></div>`,
};
export const Preview = { render: OfferPreview, args: { ...preview, code: 'BERKS3' }, decorators: [(s) => `<div style="width:300px">${s()}</div>`] };
export const Stats = { render: OfferStats, args: { stats }, decorators: [(s) => `<div class="card pad" style="width:300px">${s()}</div>`] };
export const Chips = { render: ScopeChips, args: { items: [{ label: 'Berkshire' }, { icon: 'tag', label: 'Meeting rooms' }] } };
export const TableCells = { render: () => `<div style="display:flex;gap:24px;align-items:center">${CodeCell({})}${UsedMeter({})}</div>` };
