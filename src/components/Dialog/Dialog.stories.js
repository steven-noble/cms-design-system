import { ConfirmDialog, PanelDialog, CommandPalette } from './Dialog.js';
import { Field, Fields } from '../Field/Field.js';
import { RadioCards } from '../Choice/Choice.js';
import { icon } from '../../lib/icons.js';

export default { title: 'Components/Dialog', tags: ['autodocs'] };

export const Confirm = { render: ConfirmDialog, args: { title: 'Delete “About us”?', body: 'The page and its 3 versions will be removed. This can’t be undone.', confirm: 'Delete', danger: true } };
export const Panel = {
  render: PanelDialog,
  args: {
    title: 'Invite people',
    body: Fields([
      Field({ label: 'Email addresses', help: 'Separate several with commas.' }),
      Field({ label: 'Role', control: RadioCards({ value: 'Editor', options: [{ title: 'Admin', desc: 'Everything except billing.' }, { title: 'Editor', desc: 'Create and publish content.' }] }) }),
    ]),
  },
};
export const Palette = {
  render: CommandPalette,
  args: {
    query: 'set',
    groups: [
      { title: 'Pages', items: [{ label: 'Settings', icon: icon('settings'), hint: 'Go to', on: true }, { label: 'Feature switches', icon: icon('toggle'), hint: 'Go to' }] },
      { title: 'Users', items: [{ label: 'Seth Turner', icon: icon('users') }] },
    ],
  },
};
