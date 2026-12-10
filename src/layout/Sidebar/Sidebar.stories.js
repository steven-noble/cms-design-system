import { Sidebar, DEFAULT_NAV } from './Sidebar.js';

export default {
  title: 'Layout/Sidebar',
  tags: ['autodocs'],
  render: Sidebar,
  parameters: { layout: 'fullscreen' },
  decorators: [(s) => `<div style="width:252px;height:720px;background:var(--bg)">${s()}</div>`],
  args: { groups: DEFAULT_NAV, active: 'Hosts' },
};

export const Default = {};
export const DashboardActive = { args: { active: 'Dashboard' } };
