import { ContentBlock, AddBlockButton, BlocksEmpty } from './ContentBlock.js';
import { Field, Fields } from '../../components/Field/Field.js';
import { RadioGroup } from '../../components/Choice/Choice.js';

export default { title: 'Patterns/Content Block', tags: ['autodocs'], decorators: [(s) => `<div style="max-width:720px">${s()}</div>`] };

export const Collapsed = { render: ContentBlock, args: { type: 'Hero', iconName: 'layout', summary: 'Find a space that works for you' } };
export const Open = {
  render: ContentBlock,
  args: { type: 'Hero', iconName: 'layout', summary: 'Find a space that works for you', open: true, body: Fields([Field({ label: 'Heading' }), Field({ label: 'Alignment', control: RadioGroup({ options: ['Centred', 'Left'], value: 'Centred' }) })]) },
};
export const Stack = {
  render: () => [
    ContentBlock({ type: 'Hero', iconName: 'layout', summary: 'Find a space that works for you' }),
    ContentBlock({ type: 'Features', iconName: 'grid', summary: '3 items' }),
    ContentBlock({ type: 'FAQ', iconName: 'help', summary: '5 questions' }),
    AddBlockButton(),
  ].join(''),
};
export const Empty = { render: () => BlocksEmpty() + AddBlockButton() };
