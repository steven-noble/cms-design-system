import { Kbd, ShortcutList } from './Kbd.js';

export default { title: 'Components/Kbd', tags: ['autodocs'] };

export const Default = { render: Kbd, args: { keys: ['⌘', 'K'] } };
export const Shortcuts = {
  render: ShortcutList,
  args: {
    groups: [
      { title: 'Everywhere', items: [['Search and jump to anything', ['⌘', 'K']], ['Search the current table', ['/']], ['Show this list', ['?']], ['Close menus and dialogs', ['Esc']]] },
      { title: 'Review queue', items: [['Keep listing', ['D']], ['Remove listing', ['R']], ['Mark reviewing', ['V']], ['Skip', ['S']]] },
    ],
  },
  decorators: [(s) => `<div class="card pad" style="max-width:360px">${s()}</div>`],
};
