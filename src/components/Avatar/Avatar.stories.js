import { Avatar, Person } from './Avatar.js';

export default { title: 'Components/Avatar', tags: ['autodocs'] };

export const Default = { render: Avatar, args: { name: 'Ada Lovelace', size: 'md' }, argTypes: { size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg'] } } };
export const Sizes = { render: () => `<div style="display:flex;gap:10px;align-items:center">${['xs', 'sm', 'md', 'lg'].map((size) => Avatar({ name: 'Ada Lovelace', size })).join('')}</div>` };
export const PersonCell = { render: Person, args: { name: 'Grace Hopper', sub: 'grace@example.com' } };
