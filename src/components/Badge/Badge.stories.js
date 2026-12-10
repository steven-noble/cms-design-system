import { Badge, Level, Count, TONES } from './Badge.js';

export default {
  title: 'Components/Badge',
  tags: ['autodocs'],
  render: Badge,
  argTypes: { tone: { control: 'inline-radio', options: TONES } },
  args: { label: 'Published', tone: 'green', dot: true },
};

export const Default = {};
export const NoDot = { args: { dot: false, label: 'Beta', tone: 'blue' } };
export const AllTones = {
  render: () => `<div style="display:flex;gap:8px;flex-wrap:wrap">${[
    ['Published', 'green'], ['Scheduled', 'amber'], ['Failed', 'red'], ['Draft', 'blue'], ['Archived', 'grey'],
  ].map(([label, tone]) => Badge({ label, tone })).join('')}</div>`,
};
export const PermissionLevels = { render: () => `<div style="display:flex;gap:8px">${['None', 'View', 'Edit', 'Full'].map((level) => Level({ level })).join('')}</div>` };
export const NavCount = { render: Count, args: { n: 12 } };
