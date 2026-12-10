import { RoleCard, PermissionMatrix } from './Team.js';
import { PageHeader } from '../../patterns/PageHeader/PageHeader.js';
import { Tabs } from '../../components/Tabs/Tabs.js';
import { DataTable } from '../../patterns/DataTable/DataTable.js';
import { Button } from '../../components/Button/Button.js';

const roles = [
  { name: 'Owner', members: 1, desc: 'Everything, including billing and the team.' },
  { name: 'Admin', members: 1, desc: 'Everything except billing and the team.' },
  { name: 'Editor', members: 2, desc: 'Content and moderation. No money or settings.' },
  { name: 'Viewer', members: 0, desc: 'Can look around but not change anything.' },
];
const matrix = {
  roles: ['Owner', 'Admin', 'Editor', 'Viewer'],
  areas: [
    { area: 'Pages', levels: ['Full', 'Full', 'Edit', 'View'] },
    { area: 'Users', levels: ['Full', 'Edit', 'View', 'View'] },
    { area: 'Payments', levels: ['Full', 'View', 'None', 'None'] },
    { area: 'Settings', levels: ['Full', 'Edit', 'None', 'None'] },
  ],
};
const header = (tab) => PageHeader({ title: 'Team', description: '3 members · 1 pending invite', actions: Button({ label: 'Invite member', iconLeft: 'user-plus', variant: 'primary' }) }) + Tabs({ value: tab, items: [{ label: 'Members', count: 4 }, { label: 'Roles & permissions' }, { label: 'History' }] });

export default { title: 'Screens/Team & Roles', tags: ['autodocs'] };

export const Members = {
  render: () => header('Members') + DataTable({
    selectable: false, toolbar: false, footer: false,
    columns: [{ key: 'name', label: 'Member', type: 'person' }, { key: 'role', label: 'Role' }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'seen', label: 'Last active' }],
    rows: [
      { name: 'Steven Noble', email: 'steven@example.com', role: 'Owner', status: 'Active', tone: 'green', seen: '14h ago' },
      { name: 'Ben Hart', email: 'ben@example.com', role: 'Admin', status: 'Active', tone: 'green', seen: '2d ago' },
      { name: 'Ola Reid', email: 'ola@example.com', role: 'Editor', status: 'Invited', tone: 'amber', seen: 'Never' },
    ],
  }),
};
export const RolesAndPermissions = { render: () => `${header('Roles & permissions')}<div class="roles">${roles.map(RoleCard).join('')}</div>${PermissionMatrix(matrix)}` };
export const Role = { render: RoleCard, args: roles[2], decorators: [(s) => `<div style="width:260px">${s()}</div>`] };
export const Matrix = { render: PermissionMatrix, args: matrix };
export const ReadOnlyMatrix = { render: PermissionMatrix, args: { ...matrix, editable: false } };
