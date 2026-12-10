import { ListPanel } from './ListPanel.js';

export default { title: 'Patterns/List Panel', tags: ['autodocs'], render: ListPanel, decorators: [(s) => `<div style="max-width:380px">${s()}</div>`] };

export const Default = { args: { items: [{ name: 'Ada Lovelace', sub: '6 spaces', n: 42 }, { name: 'Grace Hopper', sub: '3 spaces', n: 31 }, { name: 'Alan Turing', sub: '1 space', n: 12 }] } };
