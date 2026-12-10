import { Button } from './Button.js';
import { ICONS } from '../../lib/icons.js';

export default {
  title: 'Components/Button',
  tags: ['autodocs'],
  render: Button,
  argTypes: {
    variant: { control: 'select', options: ['default', 'primary', 'ghost', 'danger', 'danger-solid'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    iconLeft: { control: 'select', options: [undefined, ...Object.keys(ICONS)] },
  },
  args: { label: 'Save changes', variant: 'default', size: 'md', disabled: false, iconOnly: false, full: false },
};

export const Default = {};
export const Primary = { args: { variant: 'primary', label: 'Publish' } };
export const Ghost = { args: { variant: 'ghost', label: 'Cancel' } };
export const Danger = { args: { variant: 'danger', label: 'Delete', iconLeft: 'trash' } };
export const DangerSolid = { args: { variant: 'danger-solid', label: 'Delete page' } };
export const WithIcon = { args: { iconLeft: 'plus', label: 'New page', variant: 'primary' } };
export const WithShortcut = { args: { label: 'Approve', variant: 'primary', kbd: 'A' } };
export const IconOnly = { args: { iconOnly: true, iconLeft: 'more', label: 'More actions', variant: 'ghost' } };
export const Small = { args: { size: 'sm', label: 'Filter', iconLeft: 'settings' } };
export const Disabled = { args: { disabled: true, variant: 'primary' } };

export const AllVariants = {
  render: () => `<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
    ${['default', 'primary', 'ghost', 'danger', 'danger-solid'].map((v) => Button({ variant: v, label: v })).join('')}
    ${Button({ size: 'sm', label: 'small' })}
    ${Button({ iconOnly: true, iconLeft: 'pencil', label: 'Edit' })}
  </div>`,
};
