import { Chip, ChipGroup, TagChip } from './Chip.js';

export default { title: 'Components/Chip', tags: ['autodocs'] };

export const Default = { render: Chip, args: { label: 'Published', on: false } };
export const Active = { render: Chip, args: { label: 'Published', on: true, count: 12 } };
export const FilterPresets = {
  render: ChipGroup,
  args: { active: 'Open', items: [{ label: 'All', count: 48 }, { label: 'Open', count: 9 }, { label: 'Snoozed', count: 3 }, { label: 'Closed', count: 36 }] },
};
export const Tags = {
  render: () => `${TagChip({ label: 'Meeting rooms', count: 14 })}${TagChip({ label: 'Hot desks', removable: true })}${TagChip({ label: '+ New tag', isNew: true })}`,
};
