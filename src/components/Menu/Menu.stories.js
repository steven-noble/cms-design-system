import { Menu } from './Menu.js';
import { icon } from '../../lib/icons.js';

export default { title: 'Components/Menu', tags: ['autodocs'], render: Menu, decorators: [(s) => `<div style="width:240px">${s()}</div>`] };

export const RowActions = {
  args: {
    items: [
      { label: 'Edit', icon: 'pencil' },
      { label: 'Duplicate', icon: 'copy' },
      { label: 'View on site', icon: 'external' },
      { sep: true },
      { label: 'Delete', icon: 'trash', danger: true },
    ],
  },
};
export const WithSections = {
  args: {
    items: [
      { title: 'Theme' },
      { label: 'Light', icon: 'sun' },
      { label: 'Dark', icon: 'moon' },
      { label: 'System', icon: 'monitor' },
      { sep: true },
      { label: 'Keyboard shortcuts', icon: 'keyboard', kbd: '?' },
      { label: 'Sign out', icon: 'log-out' },
    ],
  },
};
export const Columns = {
  decorators: [(s) => `<div style="width:300px">${s()}</div>`],
  args: {
    width: 'mid',
    label: 'Columns',
    items: [
      { title: 'Columns' },
      { check: true, label: 'Email', checked: true },
      { check: true, label: 'Last seen', desc: 'When they last signed in', checked: true },
      { check: true, label: 'Plan' },
    ],
  },
};
export const BlockPicker = {
  decorators: [(s) => `<div style="width:460px">${s()}</div>`],
  render: () => `<div class="menu wide" role="menu" aria-label="Add a block" style="position:relative;animation:none"><div class="picker" role="group">${[
    ['layout', 'Hero', 'Big heading with buttons'], ['text', 'Text', 'Rich text paragraph'], ['grid', 'Features', 'Cards in columns'], ['chart', 'Stats', 'Key numbers'],
    ['image', 'Image', 'Single image with caption'], ['quote', 'Testimonial', 'Customer quote'], ['help', 'FAQ', 'Questions and answers'], ['megaphone', 'Call to action', 'Banner with a button'],
  ].map(([ic, b, s]) => `<button role="menuitem" class="opt">${icon(ic)}<span class="mi"><b>${b}</b><small>${s}</small></span></button>`).join('')}</div></div>`,
};
