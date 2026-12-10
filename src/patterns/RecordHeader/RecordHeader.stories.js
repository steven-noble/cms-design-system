import { RecordHeader, Facts, Meta } from './RecordHeader.js';
import { Button } from '../../components/Button/Button.js';

export default { title: 'Patterns/Record Detail', tags: ['autodocs'] };

export const Header = {
  render: RecordHeader,
  args: {
    badges: [{ label: 'Active', tone: 'green' }, { label: 'Host', tone: 'blue', dot: false }],
    actions: Button({ label: 'Email', iconLeft: 'mail' }) + Button({ label: 'Ban', iconLeft: 'ban', variant: 'danger' }) + Button({ iconOnly: true, iconLeft: 'more', label: 'More' }),
  },
};
export const WithIcon = { render: RecordHeader, args: { iconName: 'calendar', name: 'Riverside Hall · 3 hrs', sub: 'Grace Jensen · Sat 19 Oct, 10:00–13:00', badges: [{ label: 'Confirmed', tone: 'amber' }] } };
export const FactsGrid = {
  render: Facts,
  args: { items: [['Email', 'ada@example.com'], ['Phone', '+44 20 7946 0000'], ['Location', 'London'], ['Plan', 'Pro · monthly'], ['Joined', '4 Mar 2024'], ['Last seen', '2h ago']] },
  decorators: [(s) => `<div class="card pad">${s()}</div>`],
};
export const MetaList = {
  render: Meta,
  args: { items: [['Status', 'Published'], ['Created', '3 Sep 2026'], ['Updated', '2h ago'], ['Author', 'Steven Noble']] },
  decorators: [(s) => `<div class="card pad" style="max-width:300px">${s()}</div>`],
};
