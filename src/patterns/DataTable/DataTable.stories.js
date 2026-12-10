import { DataTable } from './DataTable.js';

const columns = [
  { key: 'name', label: 'Name', type: 'person', sortable: true },
  { key: 'status', label: 'Status', type: 'badge' },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'bookings', label: 'Bookings', type: 'num', sortable: true },
  { key: 'seen', label: 'Last seen' },
];
const rows = [
  { name: 'Ada Lovelace', email: 'ada@example.com', status: 'Active', tone: 'green', role: 'Host', bookings: 42, seen: '2h ago' },
  { name: 'Grace Hopper', email: 'grace@example.com', status: 'Invited', tone: 'blue', role: 'Guest', bookings: 0, seen: 'Never' },
  { name: 'Alan Turing', email: 'alan@example.com', status: 'Banned', tone: 'red', role: 'Guest', bookings: 3, seen: '3 mo ago' },
  { name: 'Katherine Johnson', email: 'kj@example.com', status: 'Active', tone: 'green', role: 'Host', bookings: 18, seen: '5d ago' },
];

export default { title: 'Patterns/Data Table', tags: ['autodocs'], render: DataTable, args: { columns, rows, sortKey: 'name' }, parameters: { layout: 'fullscreen' }, decorators: [(s) => `<div style="padding:24px">${s()}</div>`] };

export const Default = {};
export const WithSelection = { args: { selected: [0, 3] } };
export const Empty = { args: { rows: [], emptyTitle: 'No users match “zzz”' } };
export const Plain = { args: { selectable: false, toolbar: false, footer: false } };
