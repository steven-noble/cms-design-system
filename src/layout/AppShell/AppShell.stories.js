import { Sidebar, DEFAULT_NAV } from '../Sidebar/Sidebar.js';
import { Topbar } from '../Topbar/Topbar.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { StatGrid } from '../../patterns/StatCard/StatCard.js';
import { DataTable } from '../../patterns/DataTable/DataTable.js';
import { ListPanel } from '../../patterns/ListPanel/ListPanel.js';
import { BarChart } from '../../patterns/BarList/BarList.js';
import { Card } from '../../components/Card/Card.js';
import { Button } from '../../components/Button/Button.js';
import { RecordHeader, Facts } from '../../patterns/RecordHeader/RecordHeader.js';
import { Tabs } from '../../components/Tabs/Tabs.js';
import { DetailStat } from '../../patterns/StatCard/StatCard.js';

const shell = ({ active, crumbs, content }) => `
<a class="skip-link" href="#content" onclick="event.preventDefault();document.getElementById('content').focus()">Skip to content</a>
<div class="app" style="min-height:100vh">
  ${Sidebar({ groups: DEFAULT_NAV, active }).replace('position:relative;height:100%', 'position:sticky')}
  <div class="main">${Topbar({ crumbs })}<main class="content" id="content" tabindex="-1">${content}</main></div>
</div>`;

export default {
  title: 'Layout/App Shell',
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Press Tab once to reveal the “Skip to content” link.' } } },
};

export const Dashboard = {
  render: () => shell({
    active: 'Dashboard',
    crumbs: ['Dashboard'],
    content: `${PageHeader({ title: 'Dashboard', description: 'Last 30 days', actions: Button({ label: 'Export', iconLeft: 'download' }) })}
      ${StatGrid([
        { label: 'Active users', value: '1,284', delta: { dir: 'up', text: '8%' } },
        { label: 'Bookings', value: '312', delta: { dir: 'up', text: '3%' } },
        { label: 'Revenue', value: '£12,480', delta: { dir: 'up', text: '12%' } },
        { label: 'Open reports', value: '9', delta: { dir: 'down', text: '2' } },
      ])}
      <div class="dash-grid">
        ${Card({ title: 'Bookings', padded: false, body: BarChart({ labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'], a: [42, 51, 48, 66, 72, 80], b: [30, 38, 41, 45, 50, 58] }) })}
        ${ListPanel({ items: [{ name: 'Ada Lovelace', sub: '6 spaces', n: 42 }, { name: 'Grace Hopper', sub: '3 spaces', n: 31 }, { name: 'Alan Turing', sub: '1 space', n: 12 }] })}
      </div>`,
  }),
};

export const ListPage = {
  render: () => shell({
    active: 'All users',
    crumbs: ['Users'],
    content: `${PageHeader({ title: 'Users', description: '1,284 people have an account.', actions: Button({ label: 'Invite user', iconLeft: 'user-plus', variant: 'primary' }) })}
      ${DataTable({
        sortKey: 'name',
        columns: [{ key: 'name', label: 'Name', type: 'person', sortable: true }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'role', label: 'Role' }, { key: 'bookings', label: 'Bookings', type: 'num' }],
        rows: [
          { name: 'Ada Lovelace', email: 'ada@example.com', status: 'Active', tone: 'green', role: 'Host', bookings: 42 },
          { name: 'Grace Hopper', email: 'grace@example.com', status: 'Invited', tone: 'blue', role: 'Guest', bookings: 0 },
          { name: 'Alan Turing', email: 'alan@example.com', status: 'Banned', tone: 'red', role: 'Guest', bookings: 3 },
        ],
      })}`,
  }),
};

export const DetailPage = {
  render: () => shell({
    active: 'All users',
    crumbs: ['Users', 'Ada Lovelace'],
    content: `${RecordHeader({ badges: [{ label: 'Active', tone: 'green' }], actions: Button({ label: 'Email', iconLeft: 'mail' }) + Button({ label: 'Ban', iconLeft: 'ban', variant: 'danger' }) })}
      <div class="dstats">${[['Bookings', '42'], ['Spent', '£3,120'], ['Reviews', '18'], ['Member for', '2 yr']].map(([label, value]) => DetailStat({ label, value })).join('')}</div>
      ${Tabs({ value: 'Overview', items: [{ label: 'Overview' }, { label: 'Bookings', count: 42 }, { label: 'Security' }, { label: 'History' }] })}
      ${Card({ body: Facts({ items: [['Email', 'ada@example.com'], ['Phone', '+44 20 7946 0000'], ['Location', 'London'], ['Plan', 'Pro · monthly'], ['Joined', '4 Mar 2024'], ['Last seen', '2h ago']] }) })}`,
  }),
};
