import { RadioGroup, RadioCards, Checkbox } from './Choice.js';

export default { title: 'Components/Radio & Checkbox', tags: ['autodocs'] };

export const Radios = { render: RadioGroup, args: { options: ['Centred', 'Left'], value: 'Centred' } };
export const Cards = {
  render: RadioCards,
  args: {
    value: 'Editor',
    options: [
      { title: 'Admin', desc: 'Everything except billing and team.' },
      { title: 'Editor', desc: 'Create and publish content.' },
      { title: 'Viewer', desc: 'Read-only access.' },
    ],
  },
  decorators: [(s) => `<div style="max-width:420px">${s()}</div>`],
};
export const CheckboxStory = { name: 'Checkbox', render: Checkbox, args: { label: 'Notify subscribers', checked: true } };
